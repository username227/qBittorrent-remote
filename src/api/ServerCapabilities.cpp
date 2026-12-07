// SPDX-License-Identifier: GPL-3.0-or-later
#include "api/ServerCapabilities.h"
#include "KnownServerReleases.h"

#include <QCoreApplication>
#include <QRegularExpression>
#include <QStringList>
#include <cmath>
#include <limits>

namespace Remote
{

ServerCapabilities ServerCapabilities::fromVersions(const QString &daemon, const QString &api)
{
    ServerCapabilities result;
    result.m_daemonText = daemon.trimmed();
    result.m_apiText = api.trimmed();
    QString numeric = result.m_daemonText;
    if (numeric.startsWith(QLatin1Char('v')))
        numeric.remove(0, 1);

    // Only exact identities from the stable release lock are recognized.
    // Do not silently interpret a prerelease or a suffix as a stable tag.
    for (const auto *release : KnownServerReleases)
    {
        if (numeric == QLatin1String(release))
        {
            result.m_daemon = QVersionNumber::fromString(numeric);
            result.m_knownRelease = true;
            break;
        }
    }

    // 4.1.0 reports "2.0". Normalize numeric components, retain wire text.
    static const QRegularExpression apiPattern(
        QStringLiteral("\\A[0-9]+\\.[0-9]+(?:\\.[0-9]+)?\\z"));
    if (apiPattern.match(result.m_apiText).hasMatch())
    {
        const auto parts = result.m_apiText.split(QLatin1Char('.'));
        bool majorOk = false, minorOk = false, patchOk = true;
        const int major = parts.at(0).toInt(&majorOk);
        const int minor = parts.at(1).toInt(&minorOk);
        const int patch = parts.size() == 3 ? parts.at(2).toInt(&patchOk) : 0;
        if (majorOk && minorOk && patchOk)
            result.m_api = QVersionNumber(major, minor, patch);
    }
    return result;
}

ServerCapabilities::Status ServerCapabilities::sinceDaemon(int major, int minor, int patch) const noexcept
{
    if (!m_knownRelease || !hasWebApiV2())
        return Status::Unknown;
    return m_daemon >= QVersionNumber(major, minor, patch)
        ? Status::Supported : Status::Unsupported;
}

ServerCapabilities::Status ServerCapabilities::sinceDaemonAndApi(
    int major, int minor, int patch, int apiMinor, int apiPatch) const noexcept
{
    const auto daemon = sinceDaemon(major, minor, patch);
    if (daemon == Status::Unknown)
        return daemon;
    const bool apiMatches = m_api >= QVersionNumber(2, apiMinor, apiPatch);
    // Conflicting daemon/API evidence is not proof of presence or absence.
    if ((daemon == Status::Supported) != apiMatches)
        return Status::Unknown;
    return daemon;
}

ServerCapabilities::TrackerEditSyntax ServerCapabilities::trackerEditSyntax() const noexcept
{
    switch (sinceDaemon(4, 1, 5))
    {
    case Status::Unsupported: return TrackerEditSyntax::Unsupported;
    case Status::Unknown: return TrackerEditSyntax::Unknown;
    case Status::Supported: break;
    }
    // The URL parameter change and selected reannounce are independent
    // contracts, even though both changed in stable 5.2.0.
    switch (sinceDaemonAndApi(5, 2, 0, 13, 0))
    {
    case Status::Supported: return TrackerEditSyntax::ModernUrl;
    case Status::Unsupported: return TrackerEditSyntax::LegacyOrigUrl;
    case Status::Unknown: return TrackerEditSyntax::Unknown;
    }
    return TrackerEditSyntax::Unknown;
}

ServerCapabilities::Status ServerCapabilities::status(Feature feature) const noexcept
{
    switch (feature)
    {
    case Feature::TrackerUrlEditing:
        switch (trackerEditSyntax())
        {
        case TrackerEditSyntax::LegacyOrigUrl:
        case TrackerEditSyntax::ModernUrl: return Status::Supported;
        case TrackerEditSyntax::Unsupported: return Status::Unsupported;
        case TrackerEditSyntax::Unknown: return Status::Unknown;
        }
        break;
    case Feature::TorrentFileDownload: return sinceDaemonAndApi(5, 3, 0, 16, 2);
    case Feature::AddMetadataPreview: return sinceDaemonAndApi(5, 2, 0, 11, 9);
    case Feature::BuildInfo: return sinceDaemon(4, 2, 0);
    case Feature::ProcessInfo: return sinceDaemon(5, 2, 0);
    case Feature::TorrentStartStop: return sinceDaemon(4, 1, 0);
    case Feature::TorrentReannounce: return sinceDaemon(4, 1, 2);
    case Feature::TorrentTags: return sinceDaemon(4, 2, 0);
    case Feature::CategorySavePath: return sinceDaemon(4, 1, 3);
    case Feature::TorrentPaths: return sinceDaemon(4, 4, 0);
    case Feature::TorrentExport: return sinceDaemon(4, 5, 0);
    case Feature::TrackerRemoval: return sinceDaemon(4, 1, 5);
    case Feature::PeerManagement: return sinceDaemon(4, 2, 0);
    case Feature::WebSeedEditing: return sinceDaemon(5, 1, 0);
    case Feature::FileRename: return sinceDaemon(4, 2, 1);
    case Feature::ContentPathRename: return sinceDaemon(4, 3, 3);
    case Feature::SessionPause: return sinceDaemon(5, 3, 0);
    case Feature::AlternativeSpeedMode: return sinceDaemon(4, 1, 0);
    case Feature::ExplicitSpeedMode: return sinceDaemon(4, 5, 0);
    case Feature::DirectoryListing: case Feature::TestEmail: return sinceDaemon(5, 0, 0);
    case Feature::DirectoryMetadata: return sinceDaemon(5, 2, 0);
    case Feature::NetworkInterfaceListing: return sinceDaemon(4, 2, 0);
    case Feature::DownloadCookies: return sinceDaemon(5, 1, 0);
    case Feature::WebUIApiKey: return sinceDaemon(5, 2, 0);
    case Feature::CategoryShareLimits: return sinceDaemonAndApi(5, 3, 0, 16, 0);
    case Feature::RssBasic: return sinceDaemon(4, 1, 0);
    case Feature::RssRefresh: return sinceDaemon(4, 1, 8);
    case Feature::RssMarkRead: case Feature::RssMatchingArticles: return sinceDaemon(4, 2, 5);
    case Feature::RssFeedUrl: case Feature::RssRulePriority: return sinceDaemon(4, 6, 0);
    case Feature::RssFeedRefreshInterval: case Feature::CreatorEncodedUrls: return sinceDaemon(5, 2, 0);
    case Feature::RssRuleTransfer: case Feature::CreatorIgnoreDotfiles: return sinceDaemon(5, 3, 0);
    case Feature::TorrentCreator: return sinceDaemon(5, 0, 0);
    case Feature::CreatorIndependentSource: return sinceDaemon(5, 0, 3);
    case Feature::SafeCategoryEditing:
        if (sinceDaemon(4, 1, 3) != Status::Supported)
            return sinceDaemon(4, 1, 3);
        // 5.2.x editCategory creates a fresh CategoryOptions, resetting
        // category-specific share limits without accepting those parameters.
        // Before 5.2 there are no category share limits to preserve; 5.3
        // changes the endpoint to patch the existing category options.
        if (sinceDaemon(5, 2, 0) == Status::Unsupported)
            return Status::Supported;
        if (sinceDaemon(5, 2, 0) == Status::Unknown)
            return Status::Unknown;
        if (sinceDaemon(5, 3, 0) == Status::Unsupported)
            return Status::Unsupported;
        return sinceDaemonAndApi(5, 3, 0, 16, 0);
    case Feature::TrackerTierEditing: return sinceDaemonAndApi(5, 2, 0, 13, 0);
    case Feature::PathFreeSpace: return sinceDaemonAndApi(5, 3, 0, 16, 0);
    case Feature::SelectedTrackerReannounce:
    case Feature::PieceAvailability:
    case Feature::CommentEditing:
        return sinceDaemon(5, 2, 0);
    // Preserve existing preferences policy; its individual setting/build
    // contracts still require the separate preferences audit.
    case Feature::AdvancedModernPreferences:
    case Feature::BanRanges:
        return sinceDaemon(5, 3, 0);
    }
    return Status::Unknown;
}

ServerCapabilities::Feature ServerCapabilities::rssActionFeature(const QString &action) const noexcept
{
    if (action == QLatin1String("refreshItem")) return Feature::RssRefresh;
    if (action == QLatin1String("markAsRead")) return Feature::RssMarkRead;
    if (action == QLatin1String("matchingArticles")) return Feature::RssMatchingArticles;
    if (action == QLatin1String("setFeedURL")) return Feature::RssFeedUrl;
    if (action == QLatin1String("setFeedRefreshInterval")) return Feature::RssFeedRefreshInterval;
    if (action == QLatin1String("cloneRule") || action == QLatin1String("importRules")
        || action == QLatin1String("exportRules")) return Feature::RssRuleTransfer;
    return Feature::RssBasic; // callers independently restrict allowed action names
}

QStringList ServerCapabilities::torrentShareLimitFields() const
{
    if (!m_knownRelease || !hasWebApiV2())
        return {};
    QStringList fields{QStringLiteral("ratio_limit"), QStringLiteral("seeding_time_limit")};
    if (sinceDaemon(4, 6, 0) == Status::Supported)
        fields.append(QStringLiteral("inactive_seeding_time_limit"));
    if (sinceDaemon(5, 2, 0) == Status::Supported)
        fields.append(QStringLiteral("share_limit_action"));
    if (sinceDaemon(5, 3, 0) == Status::Supported)
        fields.append(QStringLiteral("share_limits_mode"));
    return fields;
}

bool ServerCapabilities::validTorrentShareLimits(const QJsonObject &record) const
{
    const auto fields = torrentShareLimitFields();
    if (fields.isEmpty())
        return false;
    for (const auto &field : fields)
    {
        const auto value = record.value(field);
        if (field == QLatin1String("share_limit_action"))
        {
            if (!QStringList{QStringLiteral("Default"), QStringLiteral("Stop"),
                    QStringLiteral("Remove"), QStringLiteral("RemoveWithContent"),
                    QStringLiteral("EnableSuperSeeding")}.contains(value.toString()))
                return false;
        }
        else if (field == QLatin1String("share_limits_mode"))
        {
            if (!QStringList{QStringLiteral("Default"), QStringLiteral("MatchAny"),
                    QStringLiteral("MatchAll")}.contains(value.toString()))
                return false;
        }
        else
        {
            if (!value.isDouble())
                return false;
            const double number = value.toDouble();
            if (!std::isfinite(number) || (number < 0 && number != -1 && number != -2))
                return false;
            const bool ratio = field == QLatin1String("ratio_limit");
            if (!ratio && (number != std::floor(number)
                || number > std::numeric_limits<int>::max()))
                return false;
            // Through 5.1.0 the daemon silently clamps explicit limits.
            // Reject values it cannot preserve instead of reporting success.
            if (hasLegacyShareLimitBounds()
                && number > (ratio ? LegacyRatioMaximum : LegacySeedingMinutesMaximum))
                return false;
        }
    }
    return true;
}

QString ServerCapabilities::unavailableReason(Feature feature) const
{
    if (feature == Feature::SafeCategoryEditing && status(feature) == Status::Unsupported
        && sinceDaemon(4, 1, 3) == Status::Supported)
        return QCoreApplication::translate("ServerCapabilities",
            "Editing categories on qBittorrent %1 can reset their share limits. "
            "Use the server's native interface or upgrade the server to 5.3 or later.").arg(m_daemonText);
    switch (status(feature))
    {
    case Status::Supported: return {};
    case Status::Unsupported:
        return QCoreApplication::translate("ServerCapabilities",
            "This operation is not supported by qBittorrent %1.").arg(m_daemonText);
    case Status::Unknown:
        return QCoreApplication::translate("ServerCapabilities",
            "Compatibility is unknown for this operation on qBittorrent %1 (Web API %2).")
            .arg(m_daemonText.isEmpty() ? QStringLiteral("?") : m_daemonText,
                 m_apiText.isEmpty() ? QStringLiteral("?") : m_apiText);
    }
    return {};
}

QString ServerCapabilities::versionWarning() const
{
    if (hasIncompatibleApiGeneration())
        return QCoreApplication::translate("ServerCapabilities",
            "Incompatible Web API generation; this client requires Web API v2.");
    if (!m_knownRelease || !hasWebApiV2())
        return QCoreApplication::translate("ServerCapabilities",
            "Unrecognized stable release or Web API version; some operations are unavailable.");
    if (status(Feature::TrackerTierEditing) == Status::Unknown
        || status(Feature::PathFreeSpace) == Status::Unknown)
        return QCoreApplication::translate("ServerCapabilities",
            "Daemon and Web API versions disagree on some capabilities; affected operations are unavailable.");
    // The supported 4.1.0 floor is accepted. Pinned source and functional
    // coverage do not imply that every release has been tested on a real daemon.
    if (m_daemon < QVersionNumber(5, 3, 1))
        return QCoreApplication::translate("ServerCapabilities",
            "Older server: available features depend on its version and build. Not every release has been live-tested. "
            "Keep the server updated for security.");
    return {};
}

} // namespace Remote

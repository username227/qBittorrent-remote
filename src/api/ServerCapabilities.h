// SPDX-License-Identifier: GPL-3.0-or-later
#pragma once

#include <QString>
#include <QStringList>
#include <QJsonObject>
#include <QVersionNumber>

namespace Remote
{

// Snapshot of one authenticated server's version evidence. Supported means
// the current gate permits an operation, not that the entire release or
// all build/configuration-dependent semantics have been verified.
class ServerCapabilities final
{
public:
    enum class Status { Unknown, Unsupported, Supported };
    enum class Feature
    {
        TrackerUrlEditing, TrackerTierEditing, SelectedTrackerReannounce,
        PieceAvailability, CommentEditing, PathFreeSpace,
        AdvancedModernPreferences, BanRanges, BuildInfo, ProcessInfo,
        SafeCategoryEditing, TorrentStartStop, TorrentReannounce, TorrentTags,
        CategorySavePath, TorrentPaths, TorrentExport,
        TrackerRemoval, PeerManagement, WebSeedEditing, FileRename, ContentPathRename,
        SessionPause, AlternativeSpeedMode, ExplicitSpeedMode, DirectoryListing, DirectoryMetadata,
        NetworkInterfaceListing, TestEmail,
        DownloadCookies, RssBasic, RssRefresh, RssMarkRead, RssMatchingArticles,
        RssFeedUrl, RssFeedRefreshInterval, RssRulePriority, RssRuleTransfer,
        TorrentCreator, CreatorEncodedUrls, CreatorIgnoreDotfiles, CreatorIndependentSource,
        WebUIApiKey, CategoryShareLimits, TorrentMetadataPreview
    };
    enum class TrackerEditSyntax { Unknown, Unsupported, LegacyOrigUrl, ModernUrl };

    static ServerCapabilities fromVersions(const QString &daemon, const QString &api);

    const QString &daemonVersion() const noexcept { return m_daemonText; }
    const QString &apiVersion() const noexcept { return m_apiText; }
    bool hasKnownRelease() const noexcept { return m_knownRelease; }
    bool hasWebApiV2() const noexcept { return !m_api.isNull() && m_api.majorVersion() == 2; }
    bool hasIncompatibleApiGeneration() const noexcept
    { return !m_api.isNull() && m_api.majorVersion() != 2; }
    bool legacyV1TorrentId() const noexcept
    { return sinceDaemon(4, 3, 4) == Status::Unsupported; }
    // Configured fields required by the authenticated setShareLimits contract.
    QStringList torrentShareLimitFields() const;
    bool validTorrentShareLimits(const QJsonObject &record) const;
    bool hasLegacyGlobalShareLimitActions() const noexcept
    { return sinceDaemon(4, 2, 0) == Status::Unsupported; }
    // Existing Add Torrent overrides, selected independently per server.
    // 4.1.0–4.1.4 accept paused/root_folder but do not publish their defaults.
    Status addStartAndLayoutDefaults() const noexcept { return sinceDaemon(4, 1, 5); }
    // 4.1.0–4.1.3 can schedule URL retrieval and still return Fails.
    bool hasAmbiguousLegacyUrlAddFailure() const noexcept
    { return sinceDaemon(4, 1, 0) == Status::Supported
          && sinceDaemon(4, 1, 4) == Status::Unsupported; }
    Status addAutoTMM() const noexcept { return sinceDaemon(4, 1, 5); }
    Status addTagsAndContentLayout() const noexcept { return sinceDaemon(4, 3, 2); }
    Status addDownloadPath() const noexcept { return sinceDaemon(4, 4, 0); }
    Status addStopCondition() const noexcept { return sinceDaemon(4, 5, 0); }
    Status addQueueTop() const noexcept { return sinceDaemon(4, 6, 0); }
    Status addStoppedSyntax() const noexcept { return sinceDaemon(5, 0, 0); }
    Status addSeedModeSyntax() const noexcept { return sinceDaemon(5, 3, 0); }
    // Earlier controllers explicitly percent-decode the already parsed source.
    bool metadataSourceNeedsExtraEncoding() const noexcept
    { return sinceDaemon(5, 3, 1) == Status::Unsupported; }
    Status duplicateMetadataAttachment() const noexcept
    { return sinceDaemon(4, 5, 0); }
    bool hasLegacyShareLimitBounds() const noexcept
    { return sinceDaemon(5, 1, 1) == Status::Unsupported; }
    static constexpr double LegacyRatioMaximum = 9999.0;
    static constexpr int LegacySeedingMinutesMaximum = 525600;
    bool legacyTorrentCommands() const noexcept
    { return sinceDaemon(5, 0, 0) == Status::Unsupported; }
    bool legacyExistingLocationOnly() const noexcept
    { return sinceDaemon(4, 1, 2) == Status::Unsupported; }
    // Older controllers trim category names on assign/create/edit/add.
    bool categoryNameRoundTrips(const QString &name) const
    { return name == name.trimmed() || sinceDaemon(4, 2, 2) == Status::Supported; }
    bool categoryEditReplacesPaths() const noexcept
    { return sinceDaemon(5, 3, 0) == Status::Unsupported; }
    bool legacySingleFilePriority() const noexcept
    { return sinceDaemon(4, 1, 5) == Status::Unsupported; }
    bool legacyImplicitFileIndexes() const noexcept
    { return sinceDaemon(4, 4, 0) == Status::Unsupported; }
    bool legacyFileRename() const noexcept
    { return sinceDaemon(4, 2, 1) == Status::Supported && sinceDaemon(4, 3, 3) == Status::Unsupported; }
    bool trackerRemovalDecodesUrls() const noexcept
    { return sinceDaemon(5, 0, 4) == Status::Supported; }
    bool trackerAddPreservesTiers() const noexcept
    { return sinceDaemon(4, 5, 0) == Status::Supported; }
    bool legacyUnconditionalTrackerPreferences() const noexcept
    { return sinceDaemon(4, 3, 1) == Status::Unsupported; }
    Status status(Feature feature) const noexcept;
    Feature rssActionFeature(const QString &action) const noexcept;
    bool legacyUnconditionalRssPreferences() const noexcept { return sinceDaemon(4, 1, 1) == Status::Unsupported; }
    bool legacyRssFeedWithoutUid() const noexcept { return sinceDaemon(4, 1, 2) == Status::Unsupported; }
    bool legacyLogEscapedText() const noexcept { return sinceDaemon(4, 2, 4) == Status::Unsupported; }
    Status logSecondsSinceEpoch() const noexcept { return sinceDaemon(4, 5, 0); }
    TrackerEditSyntax trackerEditSyntax() const noexcept;
    QString unavailableReason(Feature feature) const;
    QString versionWarning() const;

    bool trackerUrlEditing() const noexcept { return status(Feature::TrackerUrlEditing) == Status::Supported; }
    bool trackerTierEditing() const noexcept { return status(Feature::TrackerTierEditing) == Status::Supported; }
    bool pathFreeSpace() const noexcept { return status(Feature::PathFreeSpace) == Status::Supported; }
    bool pieceAvailability() const noexcept { return status(Feature::PieceAvailability) == Status::Supported; }
    bool commentEditing() const noexcept { return status(Feature::CommentEditing) == Status::Supported; }
    bool selectedTrackerReannounce() const noexcept { return status(Feature::SelectedTrackerReannounce) == Status::Supported; }
    bool advancedModernPreferences() const noexcept { return status(Feature::AdvancedModernPreferences) == Status::Supported; }
    bool banRanges() const noexcept { return status(Feature::BanRanges) == Status::Supported; }

private:
    Status sinceDaemon(int major, int minor, int patch) const noexcept;
    Status sinceDaemonAndApi(int major, int minor, int patch,
                             int apiMinor, int apiPatch) const noexcept;

    QString m_daemonText;
    QString m_apiText;
    QVersionNumber m_daemon;
    QVersionNumber m_api;
    bool m_knownRelease = false;
};

} // namespace Remote

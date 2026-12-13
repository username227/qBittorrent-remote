// SPDX-License-Identifier: GPL-3.0-or-later
#include "gui/TorrentModel.h"
#include "api/TorrentInfoHash.h"
#include "gui/BytePresentation.h"
#include "gui/DatePresentation.h"
#include <QUrl>
#include "gui/ProgressDisplay.h"

#include <QCoreApplication>
#include <QDateTime>
#include <QIcon>
#include <QGuiApplication>
#include <QPalette>
#include <QColor>
#include <QJsonArray>
#include <QJsonValue>
#include <QLocale>

namespace
{
bool hasAnnounceError(const QJsonObject &record)
{
    return record.value(QStringLiteral("has_tracker_error")).toBool()
        || record.value(QStringLiteral("has_other_announce_error")).toBool();
}

// The upstream serializer reports trackers_count from torrent.trackers().size();
// the sync controller derives announce-error flags from that same list.
// A single failed entry is sufficient evidence without a separate request.
// Missing/malformed counts and contradictory warning flags stay on the
// per-torrent detail path.
bool singleTrackerFailure(const QJsonObject &record)
{
    const auto count = record.value(QStringLiteral("trackers_count"));
    return count.isDouble() && count.toDouble() == 1.0
        && hasAnnounceError(record)
        && !record.value(QStringLiteral("has_tracker_warning")).toBool();
}

const QList<const char *> &columnNames()
{
    static const QList<const char *> names {
        QT_TRANSLATE_NOOP("TorrentModel", "Name"), QT_TRANSLATE_NOOP("TorrentModel", "Size"), QT_TRANSLATE_NOOP("TorrentModel", "Progress"),
        QT_TRANSLATE_NOOP("TorrentModel", "Status"), QT_TRANSLATE_NOOP("TorrentModel", "Seeds"), QT_TRANSLATE_NOOP("TorrentModel", "Peers"),
        QT_TRANSLATE_NOOP("TorrentModel", "Down Speed"), QT_TRANSLATE_NOOP("TorrentModel", "Up Speed"), QT_TRANSLATE_NOOP("TorrentModel", "ETA"),
        QT_TRANSLATE_NOOP("TorrentModel", "Ratio"), QT_TRANSLATE_NOOP("TorrentModel", "Category"), QT_TRANSLATE_NOOP("TorrentModel", "Tags"),
        QT_TRANSLATE_NOOP("TorrentModel", "Availability"), QT_TRANSLATE_NOOP("TorrentModel", "Added On"),
        QT_TRANSLATE_NOOP("TorrentModel", "Completed On"), QT_TRANSLATE_NOOP("TorrentModel", "Created On"),
        QT_TRANSLATE_NOOP("TorrentModel", "Tracker"), QT_TRANSLATE_NOOP("TorrentModel", "Down Limit"), QT_TRANSLATE_NOOP("TorrentModel", "Up Limit"),
        QT_TRANSLATE_NOOP("TorrentModel", "Downloaded"), QT_TRANSLATE_NOOP("TorrentModel", "Uploaded"),
        QT_TRANSLATE_NOOP("TorrentModel", "Session Downloaded"), QT_TRANSLATE_NOOP("TorrentModel", "Session Uploaded"),
        QT_TRANSLATE_NOOP("TorrentModel", "Remaining"), QT_TRANSLATE_NOOP("TorrentModel", "Time Active"), QT_TRANSLATE_NOOP("TorrentModel", "Save Path"),
        QT_TRANSLATE_NOOP("TorrentModel", "Incomplete Save Path"), QT_TRANSLATE_NOOP("TorrentModel", "Completed"),
        QT_TRANSLATE_NOOP("TorrentModel", "Ratio Limit"), QT_TRANSLATE_NOOP("TorrentModel", "Last Seen Complete"),
        QT_TRANSLATE_NOOP("TorrentModel", "Last Activity"), QT_TRANSLATE_NOOP("TorrentModel", "Total Size"),
        QT_TRANSLATE_NOOP("TorrentModel", "Info Hash v1"), QT_TRANSLATE_NOOP("TorrentModel", "Info Hash v2"),
        QT_TRANSLATE_NOOP("TorrentModel", "Reannounce In"), QT_TRANSLATE_NOOP("TorrentModel", "Private"),
        QT_TRANSLATE_NOOP("TorrentModel", "Popularity"), QT_TRANSLATE_NOOP("TorrentModel", "Queue Position")
    };
    return names;
}

const QStringList &fieldKeys()
{
    static const QStringList keys {
        QStringLiteral("name"), QStringLiteral("size"), QStringLiteral("progress"),
        QStringLiteral("state"), QStringLiteral("num_seeds"), QStringLiteral("num_leechs"),
        QStringLiteral("dlspeed"), QStringLiteral("upspeed"), QStringLiteral("eta"),
        QStringLiteral("ratio"), QStringLiteral("category"), QStringLiteral("tags"),
        QStringLiteral("availability"), QStringLiteral("added_on"),
        QStringLiteral("completion_on"), QStringLiteral("creation_date"),
        QStringLiteral("tracker"), QStringLiteral("dl_limit"), QStringLiteral("up_limit"),
        QStringLiteral("downloaded"), QStringLiteral("uploaded"),
        QStringLiteral("downloaded_session"), QStringLiteral("uploaded_session"),
        QStringLiteral("amount_left"), QStringLiteral("time_active"), QStringLiteral("save_path"),
        QStringLiteral("download_path"), QStringLiteral("completed"),
        QStringLiteral("ratio_limit"), QStringLiteral("seen_complete"),
        QStringLiteral("last_activity"), QStringLiteral("total_size"),
        QStringLiteral("infohash_v1"), QStringLiteral("infohash_v2"),
        QStringLiteral("reannounce"), QStringLiteral("private"),
        QStringLiteral("popularity"), QStringLiteral("priority")
    };
    return keys;
}

QString bytesText(double bytes, int precision = 1)
{
    return BytePresentation::format(bytes, precision, false, 5);
}

QString durationText(qint64 seconds, bool eta)
{
    if (eta && (seconds < 0 || seconds >= 8640000))
        return QStringLiteral("∞");
    if (seconds < 0)
        return QStringLiteral("—");
    const qint64 days = seconds / 86400;
    const qint64 hours = (seconds % 86400) / 3600;
    const qint64 minutes = (seconds % 3600) / 60;
    const qint64 secs = seconds % 60;
    if (days)
        return QStringLiteral("%1d %2h").arg(days).arg(hours);
    if (hours)
        return QStringLiteral("%1h %2m").arg(hours).arg(minutes);
    return QStringLiteral("%1m %2s").arg(minutes).arg(secs);
}

QString stateText(const QString &state)
{
    static const QHash<QString, const char *> friendly {
        {QStringLiteral("downloading"), QT_TRANSLATE_NOOP("TorrentModel", "Downloading")},
        {QStringLiteral("metaDL"), QT_TRANSLATE_NOOP("TorrentModel", "Downloading metadata")},
        {QStringLiteral("forcedMetaDL"), QT_TRANSLATE_NOOP("TorrentModel", "Forced downloading metadata")},
        {QStringLiteral("allocating"), QT_TRANSLATE_NOOP("TorrentModel", "Allocating")},
        {QStringLiteral("queuedForChecking"), QT_TRANSLATE_NOOP("TorrentModel", "Queued for checking")},
        {QStringLiteral("forcedDL"), QT_TRANSLATE_NOOP("TorrentModel", "Forced downloading")},
        {QStringLiteral("stalledDL"), QT_TRANSLATE_NOOP("TorrentModel", "Stalled downloading")},
        {QStringLiteral("uploading"), QT_TRANSLATE_NOOP("TorrentModel", "Seeding")},
        {QStringLiteral("forcedUP"), QT_TRANSLATE_NOOP("TorrentModel", "Forced seeding")},
        {QStringLiteral("stalledUP"), QT_TRANSLATE_NOOP("TorrentModel", "Seeding")},
        {QStringLiteral("pausedDL"), QT_TRANSLATE_NOOP("TorrentModel", "Paused")},
        {QStringLiteral("pausedUP"), QT_TRANSLATE_NOOP("TorrentModel", "Paused")},
        {QStringLiteral("stoppedDL"), QT_TRANSLATE_NOOP("TorrentModel", "Stopped")},
        {QStringLiteral("stoppedUP"), QT_TRANSLATE_NOOP("TorrentModel", "Stopped")},
        {QStringLiteral("queuedDL"), QT_TRANSLATE_NOOP("TorrentModel", "Queued")},
        {QStringLiteral("queuedUP"), QT_TRANSLATE_NOOP("TorrentModel", "Queued")},
        {QStringLiteral("checkingDL"), QT_TRANSLATE_NOOP("TorrentModel", "Checking")},
        {QStringLiteral("checkingUP"), QT_TRANSLATE_NOOP("TorrentModel", "Checking")},
        {QStringLiteral("checkingResumeData"), QT_TRANSLATE_NOOP("TorrentModel", "Checking")},
        {QStringLiteral("moving"), QT_TRANSLATE_NOOP("TorrentModel", "Moving")},
        {QStringLiteral("error"), QT_TRANSLATE_NOOP("TorrentModel", "Errored")},
        {QStringLiteral("missingFiles"), QT_TRANSLATE_NOOP("TorrentModel", "Missing files")}
    };
    const auto it = friendly.constFind(state);
    return it == friendly.cend() ? state : QCoreApplication::translate("TorrentModel", it.value());
}

QString stateIcon(const QString &state)
{
    if (state == QLatin1String("downloading") || state == QLatin1String("forcedDL")
        || state == QLatin1String("metaDL") || state == QLatin1String("forcedMetaDL"))
        return QStringLiteral("downloading");
    if (state == QLatin1String("uploading") || state == QLatin1String("forcedUP"))
        return QStringLiteral("upload");
    if (state.startsWith(QLatin1String("stalled")) || state == QLatin1String("allocating"))
        return QStringLiteral("filter-stalled");
    if (state.startsWith(QLatin1String("paused")) || state.startsWith(QLatin1String("stopped")))
        return QStringLiteral("stopped");
    if (state == QLatin1String("error") || state == QLatin1String("missingFiles"))
        return QStringLiteral("error");
    return QStringLiteral("filter-all");
}

bool byteColumn(int col)
{
    return col == 1 || col == 19 || col == 20 || col == 21 || col == 22
        || col == 23 || col == 27 || col == 31;
}
bool speedColumn(int col) { return col == 6 || col == 7 || col == 17 || col == 18; }
bool timeColumn(int col) { return col == 13 || col == 14 || col == 15 || col == 29 || col == 30; }
bool durationColumn(int col) { return col == 8 || col == 24 || col == 34; }
}

TorrentModel::TorrentModel(QObject *parent) : QAbstractTableModel(parent) {}

int TorrentModel::rowCount(const QModelIndex &parent) const
{
    return parent.isValid() ? 0 : m_hashes.size();
}

int TorrentModel::columnCount(const QModelIndex &parent) const
{
    return parent.isValid() ? 0 : columnNames().size();
}

QVariant TorrentModel::headerData(int section, Qt::Orientation orientation, int role) const
{
    if (role != Qt::DisplayRole || orientation != Qt::Horizontal
        || section < 0 || section >= columnNames().size())
        return {};
    return QCoreApplication::translate("TorrentModel", columnNames().at(section));
}

QVariant TorrentModel::data(const QModelIndex &index, int role) const
{
    if (!index.isValid() || index.row() < 0 || index.row() >= m_hashes.size()
        || index.column() < 0 || index.column() >= fieldKeys().size())
        return {};

    const QJsonObject record = m_torrents.value(m_hashes.at(index.row()));
    const int col = index.column();
    // Canonical upstream serializer keys take precedence, including explicit
    // null privacy. Retain compatibility with the older client aliases.
    QJsonValue value = record.value(fieldKeys().at(col));
    if (value.isUndefined() && col == 15)
        value = record.value(QStringLiteral("created_on"));
    if (value.isUndefined() && col == 35)
        value = record.value(QStringLiteral("is_private"));
    // The configured ratio_limit can be -2 (inherit) or a dormant custom
    // value. The native column displays the effective limit, serialized as
    // max_ratio since 4.1.0. Preserve the raw record for editing actions.
    if (col == 28)
        value = record.value(QStringLiteral("max_ratio"));
    if (col == 32 || col == 33)
    {
        const QString hash = Remote::protocolInfoHash(record, m_hashes.at(index.row()),
                                                      m_legacyV1TorrentId, col == 33);
        value = hash.isEmpty() ? QJsonValue(QJsonValue::Undefined) : QJsonValue(hash);
    }

    if (role == Qt::DecorationRole && col == 0)
        return QIcon(QStringLiteral(":/icons/") + stateIcon(record.value(QStringLiteral("state")).toString())
                     + QStringLiteral(".svg"));
    if (role == Qt::TextAlignmentRole && col != 0 && col != 3 && col != 10 && col != 11
        && col != 16 && col != 25 && col != 26 && col != 32 && col != 33)
        return static_cast<int>(Qt::AlignVCenter | Qt::AlignRight);
    if (role == Qt::UserRole)
        return value.isUndefined() ? QVariant() : value.toVariant();
    if (role == StateColorRole || (role == Qt::ForegroundRole && m_useStateColors))
    {
        const QString state = record.value(QStringLiteral("state")).toString();
        const bool dark = QGuiApplication::palette().color(QPalette::Base).lightness() < 128;

        // Match qBittorrent 5.3.0's Default UI Theme (uiThemeCommon.h,
        // Color::Primer in color.h), not the desktop's ordinary Text color.
        // In particular, stalled seeding must stay BLUE, not become black
        // on light themes; stalled downloads remain GREEN.
        // Single-tracker failure is established by the sync snapshot.
        // Multiple or unknown trackers require an individual observation.
        // Retain that observation until superseded/invalidated, not until a
        // fixed timer that may expire before a large queue can be refreshed.
        const auto health = m_trackerHealth.constFind(m_hashes.at(index.row()));
        if (state == QLatin1String("error") || state == QLatin1String("missingFiles")
            || singleTrackerFailure(record)
            || (hasAnnounceError(record) && health != m_trackerHealth.constEnd()
                && health->allFailed))
            return QColor(dark ? QStringLiteral("#f85149") : QStringLiteral("#cf222e"));
        if (state == QLatin1String("downloading") || state == QLatin1String("forcedDL")
            || state == QLatin1String("metaDL") || state == QLatin1String("forcedMetaDL")
            || state == QLatin1String("checkingDL") || state == QLatin1String("checkingUP")
            || state == QLatin1String("checkingResumeData") || state == QLatin1String("moving"))
            return QColor(dark ? QStringLiteral("#3fb950") : QStringLiteral("#1a7f37"));
        if (state == QLatin1String("stalledDL"))
            return QColor(dark ? QStringLiteral("#238636") : QStringLiteral("#2da44e"));
        if (state == QLatin1String("uploading") || state == QLatin1String("forcedUP"))
            return QColor(dark ? QStringLiteral("#58a6ff") : QStringLiteral("#0969da"));
        if (state == QLatin1String("stalledUP"))
            return QColor(dark ? QStringLiteral("#1f6feb") : QStringLiteral("#0969da"));
        if (state == QLatin1String("queuedDL") || state == QLatin1String("queuedUP"))
            return QColor(dark ? QStringLiteral("#845306") : QStringLiteral("#7d4e00"));
        if (state == QLatin1String("stoppedDL") || state == QLatin1String("pausedDL"))
            return QColor(dark ? QStringLiteral("#8b949e") : QStringLiteral("#57606a"));
        if (state == QLatin1String("stoppedUP") || state == QLatin1String("pausedUP"))
            return QColor(dark ? QStringLiteral("#a371f7") : QStringLiteral("#8250df"));
        // Unknown states should use the native desktop palette.
    }

    if (role != Qt::DisplayRole && role != Qt::ToolTipRole)
        return {};

    // As in upstream TransferListModel::displayValue(TR_SEEDS / TR_PEERS):
    // first show connected peers (num_seeds / num_leechs), then the total
    // swarm reported by the server (num_complete / num_incomplete).
    // UserRole above remains the numeric connected count for proper sorting.
    if (col == 4 || col == 5)
    {
        const QJsonValue total = record.value(col == 4
            ? QStringLiteral("num_complete") : QStringLiteral("num_incomplete"));
        if (!value.isDouble() || !total.isDouble())
            return QStringLiteral("—"); // Never pretend an unknown total is zero.
        const qint64 connected = static_cast<qint64>(value.toDouble());
        const qint64 totalCount = static_cast<qint64>(total.toDouble());
        const QString state = record.value(QStringLiteral("state")).toString();
        const bool hideZeros = m_hideZeroValues && (m_hideZeroMode == 0
            || state.startsWith(QLatin1String("stopped")) || state.startsWith(QLatin1String("paused")));
        if (role == Qt::DisplayRole && hideZeros && connected == 0 && totalCount == 0)
            return QString();
        return QStringLiteral("%1 (%2)").arg(QString::number(connected),
                                              QString::number(totalCount));
    }
    if (value.isUndefined() || value.isNull())
        return QStringLiteral("—");
    if (col == 28 && (!value.isDouble() || value.toDouble() < -1))
        return QStringLiteral("—");
    // Native "Hide zero and infinity values" changes presentation only.
    // UserRole retains the complete server value for sorting/actions.
    if (role == Qt::DisplayRole && m_hideZeroValues && value.isDouble())
    {
        const QString state = record.value(QStringLiteral("state")).toString();
        const bool applies = m_hideZeroMode == 0
            || state.startsWith(QLatin1String("stopped")) || state.startsWith(QLatin1String("paused"));
        const double number = value.toDouble();
        const bool numericColumn = col == 4 || col == 5 || col == 6
            || col == 7 || col == 8 || col == 9 || col == 12
            || col == 17 || col == 18 || col == 19 || col == 20
            || col == 21 || col == 22 || col == 23 || col == 24
            || col == 28 || col == 34 || col == 36;
        const bool infinite = (number < 0
            && (col == 8 || col == 9 || col == 28))
            || (col == 8 && number >= 8640000)
            || ((col == 17 || col == 18) && number <= 0);
        if (applies && numericColumn && (number == 0 || infinite))
            return QString();
    }
    if (col == 3)
        return stateText(value.toString());
    if (value.isBool())
        return value.toBool() ? QCoreApplication::translate("TorrentModel", "Yes") : QCoreApplication::translate("TorrentModel", "No");
    if (value.isString())
    {
        if (col == 16)
        {
            const QString url = value.toString();
            const QUrl parsed(url);
            // Do not expose passkeys in hostname-mode tooltips. Keep the
            // original URL in UserRole for existing sorting and operations.
            if (!m_fullTrackerUrl)
                return parsed.host().isEmpty() ? (url.isEmpty() ? QString() : QStringLiteral("—")) : parsed.host();
            return url;
        }
        return value.toString();
    }
    if (!value.isDouble())
        return QStringLiteral("—");

    const double number = value.toDouble();
    if (col == 2)
        return ProgressDisplay::percent(number);
    // As in native qBittorrent: the Web API's "availability" is the
    // number of distributed copies, not a percentage. -1 means unknown.
    if (col == 12)
        return number < 0 ? QCoreApplication::translate("TorrentModel", "N/A")
            : QLocale().toString(number, 'f', 3);
    if (byteColumn(col))
        return bytesText(number, col == 1 ? 2 : 1);
    if (speedColumn(col))
    {
        // Per-torrent limit getters expose nonpositive values for unlimited.
        if ((col == 17 || col == 18) && number <= 0)
            return QStringLiteral("∞");
        return number < 0 ? QStringLiteral("—") : bytesText(number) + QStringLiteral("/s");
    }
    if (durationColumn(col))
        return durationText(static_cast<qint64>(number), col == 8);
    if (timeColumn(col))
        return DatePresentation::format(static_cast<qint64>(number), m_dateFormat);
    if (col == 9 || col == 28 || col == 36)
        return number == -1 ? QStringLiteral("∞") : (number < 0
            ? QStringLiteral("—") : QLocale().toString(number, 'f', 2));
    // Both the historical helper and the modern serializer already convert
    // the internal zero-based queue to one-based positions; zero is unqueued.
    if (col == 37)
        return number == 0 ? QStringLiteral("*") : (number < 0
            ? QStringLiteral("—") : QLocale().toString(static_cast<qint64>(number)));
    return QLocale().toString(static_cast<qint64>(number));
}

void TorrentModel::applySync(const QJsonObject &payload)
{
    const QJsonObject patches = payload.value(QStringLiteral("torrents")).toObject();

    if (payload.value(QStringLiteral("full_update")).toBool())
    {
        beginResetModel();
        m_hashes.clear();
        m_torrents.clear();
        m_trackerHealth.clear();
        m_hasFullSync = true;
        for (auto it = patches.constBegin(); it != patches.constEnd(); ++it)
        {
            if (!it.value().isObject())
            {
                m_hasFullSync = false;
                continue;
            }
            m_hashes.append(it.key());
            m_torrents.insert(it.key(), it.value().toObject());
        }
        endResetModel();
        return;
    }

    const QJsonArray removed = payload.value(QStringLiteral("torrents_removed")).toArray();
    for (const QJsonValue &value : removed)
    {
        const QString hash = value.toString();
        const int row = m_hashes.indexOf(hash);
        if (row < 0)
            continue;
        beginRemoveRows({}, row, row);
        m_hashes.removeAt(row);
        m_torrents.remove(hash);
        m_trackerHealth.remove(hash);
        endRemoveRows();
    }

    for (auto it = patches.constBegin(); it != patches.constEnd(); ++it)
    {
        if (!it.value().isObject())
        {
            m_hasFullSync = false;
            continue;
        }
        const QString hash = it.key();
        const int row = m_hashes.indexOf(hash);
        QJsonObject record = row < 0 ? QJsonObject() : m_torrents.value(hash);
        const QJsonObject changes = it.value().toObject();
        for (auto change = changes.constBegin(); change != changes.constEnd(); ++change)
            record.insert(change.key(), change.value());

        // Any transition in the error classes or tracker identity invalidates
        // the previous endpoint observation, even if another error persists.
        const auto previous = m_torrents.value(hash);
        for (const auto &key : {QStringLiteral("has_tracker_error"),
             QStringLiteral("has_other_announce_error"), QStringLiteral("has_tracker_warning"),
             QStringLiteral("tracker"), QStringLiteral("trackers_count")})
            if (previous.value(key) != record.value(key))
                m_trackerHealth.remove(hash);
        m_torrents.insert(hash, record);
        if (row < 0)
        {
            const int next = m_hashes.size();
            beginInsertRows({}, next, next);
            m_hashes.append(hash);
            endInsertRows();
        }
        else
        {
            emit dataChanged(index(row, 0), index(row, columnCount() - 1),
                             {Qt::DisplayRole, Qt::UserRole, Qt::DecorationRole,
                               Qt::ForegroundRole, StateColorRole});
        }
    }
}

void TorrentModel::repaintTrackerHealth(const QString &hash)
{
    const int row = m_hashes.indexOf(hash);
    if (row >= 0)
        emit dataChanged(index(row, 0), index(row, columnCount() - 1),
                         {Qt::ForegroundRole, StateColorRole});
}

QString TorrentModel::nextTrackerHealthCheck() const
{
    QString candidate;
    qint64 oldest = 0;
    for (const auto &hash : m_hashes)
    {
        const auto record = m_torrents.constFind(hash);
        if (record == m_torrents.constEnd() || !hasAnnounceError(*record)
            || singleTrackerFailure(*record)) continue;
        const auto it = m_trackerHealth.constFind(hash);
        if (it == m_trackerHealth.constEnd()) return hash;
        if (it->nextCheck.hasExpired()
            && (candidate.isEmpty() || it->nextCheck.deadline() < oldest))
        {
            candidate = hash;
            oldest = it->nextCheck.deadline();
        }
    }
    return candidate;
}

void TorrentModel::setTrackerHealth(const QString &hash, const QJsonArray &trackers)
{
    const auto record = m_torrents.constFind(hash);
    if (record == m_torrents.constEnd() || !hasAnnounceError(*record)
        || singleTrackerFailure(*record)) return;
    bool anyFailure = false;
    bool allFailed = true;
    for (const auto &entry : trackers)
    {
        const auto record = entry.toObject();
        const auto url = record.value(QStringLiteral("url")).toString();
        if (url == QLatin1String("** [DHT] **") || url == QLatin1String("** [PeX] **")
            || url == QLatin1String("** [LSD] **")) continue;
        if (url.isEmpty() || !record.value(QStringLiteral("status")).isDouble()
            || record.value(QStringLiteral("updating")).toBool())
        {
            allFailed = false;
            continue;
        }
        const int status = record.value(QStringLiteral("status")).toInt(-1);
        if (status == 0) continue; // Disabled, not an announce candidate.
        if (status == 4 || status == 5 || status == 6) anyFailure = true;
        else allFailed = false; // Working, not contacted, updating, unknown.
    }
    // A failed/empty response explicitly clears the last red observation.
    // A valid result remains last-known until the next rate-limited refresh
    // or a sync invalidation; a deadline controls scheduling, not painting.
    m_trackerHealth.insert(hash, {allFailed && anyFailure, QDeadlineTimer(45000)});
    repaintTrackerHealth(hash);
}

void TorrentModel::invalidateTrackerHealth(const QString &hash)
{
    if (m_trackerHealth.remove(hash)) repaintTrackerHealth(hash);
}

void TorrentModel::clearTrackerHealth()
{
    if (m_trackerHealth.isEmpty()) return;
    m_trackerHealth.clear();
    if (!m_hashes.isEmpty())
        emit dataChanged(index(0, 0), index(m_hashes.size() - 1, columnCount() - 1),
                         {Qt::ForegroundRole, StateColorRole});
}

void TorrentModel::setHideZeroValues(bool enabled, int mode)
{
    mode = qBound(0, mode, 1);
    if (m_hideZeroValues == enabled && m_hideZeroMode == mode)
        return;
    m_hideZeroValues = enabled;
    m_hideZeroMode = mode;
    if (!m_hashes.isEmpty())
        emit dataChanged(index(0, 0), index(m_hashes.size() - 1, columnCount() - 1),
                         {Qt::DisplayRole});
}

void TorrentModel::setUseStateColors(bool enabled)
{
    if (m_useStateColors == enabled)
        return;
    m_useStateColors = enabled;
    if (!m_hashes.isEmpty())
        emit dataChanged(index(0, 0), index(m_hashes.size() - 1, columnCount() - 1),
                         {Qt::ForegroundRole});
}

void TorrentModel::setPresentation(bool fullTrackerUrl, const QString &dateFormat)
{
    if (m_fullTrackerUrl == fullTrackerUrl && m_dateFormat == dateFormat) return;
    m_fullTrackerUrl = fullTrackerUrl;
    m_dateFormat = dateFormat;
    if (!m_hashes.isEmpty())
        emit dataChanged(index(0, 0), index(m_hashes.size() - 1, columnCount() - 1),
            {Qt::DisplayRole, Qt::ToolTipRole});
}

void TorrentModel::refreshBytePresentation()
{
    if (!m_hashes.isEmpty())
        emit dataChanged(index(0, 0), index(m_hashes.size() - 1, columnCount() - 1),
            {Qt::DisplayRole, Qt::ToolTipRole});
}

void TorrentModel::setLegacyV1TorrentId(bool legacy)
{
    if (m_legacyV1TorrentId == legacy) return;
    m_legacyV1TorrentId = legacy;
    if (!m_hashes.isEmpty())
        emit dataChanged(index(0, 32), index(m_hashes.size() - 1, 33),
                         {Qt::DisplayRole, Qt::ToolTipRole, Qt::UserRole});
}

QString TorrentModel::protocolHash(const QString &id, bool v2) const
{
    if (!m_torrents.contains(id)) return {};
    return Remote::protocolInfoHash(m_torrents.value(id), id, m_legacyV1TorrentId, v2);
}

void TorrentModel::clear()
{
    beginResetModel();
    m_hasFullSync = false;
    m_hashes.clear();
    m_torrents.clear();
    m_trackerHealth.clear();
    endResetModel();
}

QString TorrentModel::hashForRow(int row) const
{
    return row >= 0 && row < m_hashes.size() ? m_hashes.at(row) : QString();
}

const QHash<QString, QJsonObject> &TorrentModel::torrents() const noexcept
{
    return m_torrents;
}

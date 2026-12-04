// SPDX-License-Identifier: GPL-3.0-or-later
#pragma once

#include <QAbstractTableModel>
#include <QHash>
#include <QDeadlineTimer>
#include <QJsonArray>
#include <QJsonObject>
#include <QStringList>

// Stores one remote server's torrent data. /sync/maindata sends patches,
// not complete torrent objects, except during full_update. Never merge
// records between server sessions; each connection owns its own model.
class TorrentModel final : public QAbstractTableModel
{
    Q_OBJECT
public:
    // State palette is available independently of the text-color preference.
    enum { StateColorRole = Qt::UserRole + 1 };

    explicit TorrentModel(QObject *parent = nullptr);

    int rowCount(const QModelIndex &parent = {}) const override;
    int columnCount(const QModelIndex &parent = {}) const override;
    QVariant headerData(int section, Qt::Orientation orientation,
                        int role = Qt::DisplayRole) const override;
    QVariant data(const QModelIndex &index, int role = Qt::DisplayRole) const override;

    void applySync(const QJsonObject &payload);
    // A single failed tracker is established by sync; ambiguous cases need
    // individual observations, refreshed without a paint-time expiry.
    QString nextTrackerHealthCheck() const;
    void setTrackerHealth(const QString &hash, const QJsonArray &trackers);
    void invalidateTrackerHealth(const QString &hash);
    void clearTrackerHealth();
    void clear();
    void setHideZeroValues(bool enabled, int mode);
    void setUseStateColors(bool enabled);
    void setPresentation(bool fullTrackerUrl, const QString &dateFormat);
    void refreshBytePresentation();
    void setLegacyV1TorrentId(bool legacy);
    QString protocolHash(const QString &id, bool v2) const;
    QString hashForRow(int row) const;
    const QHash<QString, QJsonObject> &torrents() const noexcept;
    bool hasFullSync() const noexcept { return m_hasFullSync; }

private:
    struct TrackerHealth
    {
        bool allFailed = false;
        QDeadlineTimer nextCheck;
    };
    void repaintTrackerHealth(const QString &hash);
    QHash<QString, TrackerHealth> m_trackerHealth;
    QHash<QString, QJsonObject> m_torrents;
    QStringList m_hashes;
    bool m_hasFullSync = false;
    bool m_legacyV1TorrentId = false;
    bool m_hideZeroValues = false;
    int m_hideZeroMode = 0;
    bool m_useStateColors = true;
    bool m_fullTrackerUrl = false;
    QString m_dateFormat;
};

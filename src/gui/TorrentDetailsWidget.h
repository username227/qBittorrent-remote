// SPDX-License-Identifier: GPL-3.0-or-later
#pragma once
#include "api/WebSeedUrl.h"
#include "api/TrackerDetailAction.h"

#include "api/PathMappingStore.h"
#include <QJsonArray>
#include <QJsonObject>
#include <QJsonValue>
#include <QList>
#include <QString>
#include <QWidget>
#include <QDialog>

class QLabel;
class RemotePiecesBar;
class QTableWidget;
class QTreeWidget;
class SpeedGraphWidget;
namespace Ui { class PropertiesWidget; }

// Original qBittorrent property-panel layout, adapted for Web API-only data.
// There are no local torrent or filesystem objects in this widget.
class TorrentDetailsWidget final : public QWidget
{
    Q_OBJECT
public:
    explicit TorrentDetailsWidget(QWidget *parent = nullptr);
    ~TorrentDetailsWidget() override;

    void showTab(int tab);
    int currentTab() const noexcept { return m_currentTab; }
    bool wantsPieceAvailability() const;
    void setSelection(const QString &hash, const QJsonObject &summary = {});
    void setDateFormat(const QString &pattern);
    void setLegacyV1TorrentId(bool legacy);
    void refreshBytePresentation();
    void displayDetails(const QString &hash, int tab, const QJsonValue &data);
    void displayError(const QString &hash, int tab, const QString &reason);
    void clearRates();
    void appendRates(double downloadBytesPerSec, double uploadBytesPerSec);
    void setContentPathMappings(const QList<Remote::PathMapping> &mappings);
    void setContentDragEnabled(bool enabled);
    void setContentInteraction(bool doubleClickRename, bool openByEnter);
    QString contentFilterFormat() const { return m_contentFilterFormat; }
    void setContentFilterFormat(const QString &format);
    void setDetailOperationReasons(const QString &removeTracker, const QString &reannounce,
                                   const QString &peers, const QString &webSeeds,
                                   const QString &fileRename, const QString &pathRename);
    void setTrackerUrlEditingSupported(bool supported, const QString &reason = {});
    void setTrackerTierEditingSupported(bool supported, const QString &reason = {});
    void setSelectedTrackerReannounceSupported(bool supported, const QString &reason = {});
    void finishTrackerTierEdit(const QString &hash);
    void setCommentEditingSupported(bool supported, const QString &reason = {});
    void finishCommentEdit(const QString &hash);
    void finishPeerAction(const QString &hash, const QString &message);
    void finishWebSeedAction(const QString &hash);
    void finishContentRename(const QString &hash, const QString &oldPath);
    void setFileDownloadReason(const QString &reason) { m_fileDownloadReason = reason; }
    QJsonArray selectedDownloadFiles() const;
    bool contentBatchSelectionValid(const QString &hash, quint64 generation) const;

signals:
    void contentDownloadRequested(const QString &hash, const QJsonArray &files, bool directory, quint64 generation);
    void filePriorityRequested(const QString &hash, const QList<int> &ids, int priority);
    void contentRenameRequested(const QString &hash, const QString &oldPath, const QString &newPath, bool folder);
    void contentBatchRenameRequested(const QString &hash, const QList<int> &ids, quint64 generation);
    void trackerEditDialogOpening(QDialog *dialog);
    void trackerTiersRequested(const QString &hash, const QJsonObject &tiers);
    void trackerDetailActionRequested(const QString &hash, Remote::TrackerDetailAction action,
                                      const QStringList &urls, const QString &replacement);
    void commentEditRequested(const QString &hash, const QString &comment);
    void addPeersRequested(const QString &hash, const QStringList &peers);
    void banPeersRequested(const QString &hash, const QStringList &peers);
    void webSeedActionRequested(const QString &hash, Remote::WebSeedAction action,
                                const QStringList &urls, const QString &replacement);

private:
    void displayGeneral(const QJsonObject &properties);
    void updateInfoHashes();
    void updateCommentEditor();
    void editComment();
    void displayTrackers(const QJsonArray &trackers);
    QStringList trackerUrls(bool selectedOnly) const;
    bool canChangeTrackers() const;
    bool canAddTrackers() const;
    bool canReannounceTrackers() const;
    void addTrackers();
    void editTracker();
    void removeTrackers();
    void copyTrackers();
    void reannounceTrackers(bool selected);
    QJsonObject adjustedTrackerTiers(int delta) const;
    void updateTrackerTierButtons();
    void changeTrackerTiers(int delta);
    void displayPeers(const QJsonObject &peers);
    void copySelectedPeers();
    QStringList selectedPeerEndpoints() const;
    bool canAddPeers() const;
    void addPeers();
    void banSelectedPeers();
    void displayWebSeeds(const QJsonArray &sources);
    QStringList selectedWebSeeds() const;
    bool canEditWebSeeds() const;
    void addWebSeed();
    void editWebSeed();
    void removeWebSeeds();
    void copyWebSeeds();
    void displayFiles(const QJsonArray &files);
    QString selectedContentPath() const;
    void renameSelectedContent();
    QList<int> selectedContentFileIds() const;
    void batchRenameSelectedContent();
    void chooseFilePriorities(int priority, bool allFiles);
    QList<QList<int>> selectedContentPriorityGroups() const;
    void chooseFilePrioritiesByOrder(const QList<QList<int>> &groups);
    void updateFileFolders();
    void applyContentFilter(bool adjustExpansion);
    void resetPages();
    void setValue(const char *labelObjectName, const QString &text);

    Ui::PropertiesWidget *m_ui = nullptr;
    QTreeWidget *m_trackers = nullptr;
    QTableWidget *m_peers = nullptr;
    QJsonObject m_peerRecords;
    QJsonValue m_peerPrivacy;
    QString m_pendingPeerHash;
    QString m_pendingWebSeedHash;
    QString m_pendingContentHash;
    QString m_pendingContentPath;
    quint64 m_contentSelectionGeneration = 0;
    QString m_fileDownloadReason;
    bool m_contentKnown = false;
    bool m_contentRenameDialogOpen = false;
    bool m_contentDoubleClickRename = false;
    QString m_contentFilterFormat = QStringLiteral("wildcards");
    bool m_webSeedsKnown = false;
    SpeedGraphWidget *m_speedGraph = nullptr;
    RemotePiecesBar *m_progressBar = nullptr;
    RemotePiecesBar *m_availabilityBar = nullptr;
    QLabel *m_error = nullptr;
    QString m_hash;
    QString m_pendingTrackerTierHash;
    QString m_removeTrackerReason, m_reannounceReason, m_peerManagementReason,
        m_webSeedEditingReason, m_fileRenameReason, m_contentPathRenameReason;
    bool m_trackerUrlEditingSupported = false;
    QString m_trackerUrlEditingReason;
    bool m_trackerTierSupported = false;
    QString m_trackerTierReason;
    bool m_selectedTrackerReannounceSupported = false;
    QString m_selectedTrackerReannounceReason;
    bool m_trackerTiersKnown = false;
    bool m_commentEditingSupported = false;
    QString m_commentEditingReason;
    bool m_commentKnown = false;
    QString m_pendingCommentHash;
    bool m_legacyV1TorrentId = false;
    QJsonObject m_summary;
    QJsonObject m_lastGeneral;
    QString m_dateFormat;
    int m_currentTab = 0;
};

// SPDX-License-Identifier: GPL-3.0-or-later
#pragma once
#include "api/WebSeedUrl.h"
#include "api/TrackerDetailAction.h"

#include "api/ServerAddress.h"
#include "api/ServerProfile.h"
#include "api/ServerCapabilities.h"

#include <QNetworkAccessManager>
#include <QNetworkCookie>
#include <QNetworkReply>
#include <QNetworkRequest>
#include <QJsonObject>
#include <QJsonArray>
#include <QMap>
#include <QJsonValue>
#include <QQueue>
#include <QByteArray>
#include <QStringList>
#include <QTimer>
#include <QObject>
#include <QPointer>
#include <QHash>
#include <QTemporaryFile>
#include <QSaveFile>
#include <QElapsedTimer>
#include <memory>
#include <QSslCertificate>
#include <QSslError>

#include <functional>
#include <optional>

namespace Remote
{

struct CertificateChallenge
{
    QSslCertificate certificate;
    QString endpoint;
    QString presentedFingerprint;
    QString previousFingerprint;
    QStringList verificationErrors;
    bool endpointIdentityMismatch = false;
};

// Each remote server owns an independent QNetworkAccessManager and cookie jar.
// TLS errors are never globally bypassed; an explicit, endpoint-bound
// certificate decision is required for a self-signed/untrusted certificate.
// Common, server-side options for both magnet/HTTP URLs and local .torrent
// metadata uploads. Never pass local mount paths to these fields.
struct AddTorrentOptions
{
    QString savePath;
    QString downloadPath;
    QString category;
    QString tags;
    QString contentLayout = QStringLiteral("Original");
    QString stopCondition; // Empty when the server does not advertise support.
    QList<int> filePriorities; // Only a single cached torrent; native index order.
    QString cachedFileHash; // Full protocol hash from parseMetadata, never a truncated v2 ID.
    bool useServerDefaults = false;
    bool autoTMM = false;
    bool useDownloadPath = false; // True with an empty path enables the daemon-resolved default.
    bool disableDownloadPath = false; // Explicitly disable; both false preserve the daemon preference.
    bool stopped = false;
    bool sequential = false;
    bool firstLastPiece = false;
    bool queueTop = false;
    bool seedMode = false;
    // A native dialog can explicitly leave an unreported start preference to the daemon.
    bool preserveStoppedDefault = false;
    // No management preference was read; destination overrides require an explicit mode.
    bool preserveAutoTMMDefault = false;
    bool preserveQueueTopDefault = false; // Unreported queue position preference.
};

// Only .torrent metadata, never downloaded content or a local filesystem
// destination. Multiple uploads use the same server-side AddTorrentOptions.
struct TorrentUpload
{
    QString filename;
    QByteArray contents;
};

class RemoteSession final : public QObject
{
    Q_OBJECT

public:
    using CertificateConfirmation = std::function<bool(const CertificateChallenge &)>;

    enum class TorrentCommand
    {
        Start, Stop, ForceStart, ForceRecheck, ForceReannounce, Delete,
        IncreasePriority, DecreasePriority, TopPriority, BottomPriority
    };

    struct FileDownload
    {
        QString hash;
        int index = -1;
        qint64 size = -1;
        QString destination;
        QString batchId;
        bool replaceExisting = false;
    };
    // One queue per authenticated server. Destinations are absolute local
    // filenames selected by the user; never derive them from HTTP headers.
    void queueFileDownloads(const QList<FileDownload> &files);
    void cancelFileDownloads(const QString &batchId = {});
    explicit RemoteSession(QObject *parent = nullptr);

    void setCertificateTrust(QString pinnedFingerprint, CertificateConfirmation confirmation);
    void connectToServer(const ServerProfile &profile, const QString &password,
                         const QList<QNetworkCookie> &recoveryCookies = {});
    // Only used by the owning, still-open server tab after a failed session.
    bool canRetryFailure() const noexcept { return m_retryableFailure; }
    QList<QNetworkCookie> recoveryCookies() const;
    void disconnectFromServer();
    bool isConnected() const noexcept;
    const ServerCapabilities &capabilities() const noexcept { return m_capabilities; }
    bool supportsTrackerUrlEditing() const noexcept { return m_connected && m_capabilities.trackerUrlEditing(); }
    bool supportsTrackerTierEditing() const noexcept { return m_connected && m_capabilities.trackerTierEditing(); }
    bool supportsCommentEditing() const noexcept { return m_connected && m_capabilities.commentEditing(); }
    bool supportsSelectedTrackerReannounce() const noexcept { return m_connected && m_capabilities.selectedTrackerReannounce(); }

    void commandTorrents(TorrentCommand command, const QStringList &hashes,
                         bool deleteFiles = false);
    void renameTorrent(const QString &hash, const QString &name);
    void setTorrentComment(const QString &hash, const QString &comment);
    void addTorrentPeers(const QString &hash, const QStringList &peers);
    void banTorrentPeers(const QString &hash, const QStringList &peers);
    void changeWebSeeds(const QString &hash, WebSeedAction action, const QStringList &urls, const QString &replacement);
    void setTorrentLocation(const QStringList &hashes, const QString &remotePath);
    void setTorrentCategory(const QStringList &hashes, const QString &category);
    void createAndAssignTorrentCategory(const QStringList &hashes, const QString &category);
    void saveCategory(const QString &category, const QJsonObject &fields, bool edit,
                      const QStringList &assignHashes = {});
    void removeCategories(const QStringList &categories);
    void manageTagDefinitions(const QStringList &tags, bool create);
    void changeTorrentTags(const QStringList &hashes, const QStringList &tags, bool add);
    void createAndAddTorrentTags(const QStringList &hashes, const QStringList &tags);
    void setTorrentAutoManagement(const QStringList &hashes, bool enabled);
    void setSuperSeeding(const QStringList &hashes, bool enabled);
    void toggleTorrentMode(const QStringList &hashes, bool sequential);
    void setTorrentSavePath(const QStringList &hashes, const QString &path);
    void setTorrentDownloadPath(const QStringList &hashes, const QString &path);
    void setTorrentRateLimit(const QStringList &hashes, bool upload, qint64 bytesPerSec);
    void setTorrentShareLimits(const QString &hash, const QJsonObject &shareLimits);
    void requestTorrentExport(const QString &hash);
    // Scoped callbacks isolate a dialog's requests from other consumers.
    using PreferencesResult = std::function<void(const QJsonObject &)>;
    using PreferencesError = std::function<void(const QString &)>;
    void requestPreferences(PreferencesResult received = {}, PreferencesError failed = {});
    void rotateWebUIAPIKey(PreferencesResult received, PreferencesError failed);
    void deleteWebUIAPIKey(std::function<void()> accepted, PreferencesError failed);
    void requestBuildInfo(PreferencesResult received, PreferencesError failed);
    void requestProcessInfo(PreferencesResult received, PreferencesError failed);
    // One metadata poll: HTTP 202 means pending, not a completed preview.
    using MetadataResult = std::function<void(const QJsonObject &, bool pending)>;
    void fetchTorrentMetadata(const QString &source, MetadataResult received,
                              PreferencesError failed, std::function<bool()> stillWanted = {});
    using ArrayResult = std::function<void(const QJsonArray &)>;
    void parseTorrentMetadata(const QByteArray &contents, ArrayResult received,
                              PreferencesError rejected, std::function<bool()> stillWanted = {});
    void requestLog(bool peers, int lastKnownId, ArrayResult received, PreferencesError failed);
    // Independent read: must not alter the selected details generation or tracker edit cache.
    void requestTrackerHealth(const QString &hash, ArrayResult received, PreferencesError failed);
    void requestDirectoryContent(const QString &path, bool directories, ArrayResult received, PreferencesError failed);
    bool supportsPathFreeSpace() const noexcept { return m_connected && m_capabilities.pathFreeSpace(); }
    bool supportsDirectoryListing() const noexcept
    { return m_connected && m_capabilities.status(ServerCapabilities::Feature::DirectoryListing)
        != ServerCapabilities::Status::Unsupported; }
    void requestPathFreeSpace(const QString &path, std::function<void(qint64)> received, PreferencesError failed);
    void requestCookies(ArrayResult received, PreferencesError failed);
    void setCookies(const QJsonArray &cookies, std::function<void()> accepted, PreferencesError failed);
    void requestNetworkInterfaces(ArrayResult received, PreferencesError failed);
    void requestNetworkAddresses(const QString &iface, ArrayResult received, PreferencesError failed);
    using BytesResult = std::function<void(const QByteArray &)>;
    void saveTorrentMetadata(const QStringList &previewHashes, BytesResult received,
                             PreferencesError rejected, std::function<bool()> stillWanted = {});
    void createTorrentTask(const QMap<QString, QString> &params, PreferencesResult received, PreferencesError failed);
    void requestTorrentCreationStatus(const QString &taskId, ArrayResult received, PreferencesError failed);
    void downloadCreatedTorrent(const QString &taskId, BytesResult received, PreferencesError failed);
    void deleteTorrentCreationTask(const QString &taskId, std::function<void()> accepted, PreferencesError failed);
    // RSS stays on the authenticated server. Only these fixed RSS endpoints
    // are permitted; values are encoded once as form/query parameters.
    void requestRss(const QString &action, const QMap<QString, QString> &params,
                    PreferencesResult received, PreferencesError failed);
    void changeRss(const QString &action, const QMap<QString, QString> &params,
                   std::function<void()> accepted, PreferencesError failed);
    void exportRssRules(BytesResult received, PreferencesError failed);
    void importRssRules(const QByteArray &contents, std::function<void()> accepted, PreferencesError failed);
    // Session-wide operations affect only this authenticated NAS connection.
    void setAlternativeSpeedLimitsEnabled(bool enabled);
    void setSessionPaused(bool paused);
    void sendTestEmail(std::function<void()> accepted, PreferencesError rejected);
    void setPreferences(const QJsonObject &changes,
                        std::function<void()> accepted = {}, PreferencesError rejected = {});
    void renameTorrentContent(const QString &hash, const QString &oldPath,
                              const QString &newPath);
    void renameTorrentContentItem(const QString &hash, const QString &oldPath,
                                  const QString &newPath, bool folder);
    void addTorrentUrls(const QString &urls);
    void addTorrentUrls(const QString &urls, const AddTorrentOptions &options,
                        std::function<void()> accepted = {}, PreferencesError rejected = {});
    void addTorrentFile(const QString &filename, const QByteArray &contents);
    void addTorrentFile(const QString &filename, const QByteArray &contents,
                        const AddTorrentOptions &options);
    void addTorrentFiles(const QList<TorrentUpload> &files,
                         const AddTorrentOptions &options,
                         std::function<void()> accepted = {}, PreferencesError rejected = {});
    // Merge only explicitly supplied announce URLs into the existing remote
    // torrent; no local tracker traffic and no re-add of torrent metadata.
    void addTorrentTrackers(const QString &hash, const QStringList &urls);
    void editTorrentTracker(const QString &hash, const QString &oldUrl,
                            const QString &newUrl);
    void removeTorrentTrackers(const QString &hash, const QStringList &urls);
    void setTrackerTiers(const QString &hash, const QJsonObject &tiers);
    void changeDetailTrackers(const QString &hash, TrackerDetailAction action, const QStringList &urls, const QString &replacement);
    // Native Edit trackers: replace the complete list, preserving blank-line tiers.
    // The Web API implements this as a checked remove followed by add.
    void replaceTorrentTrackers(const QString &hash, const QString &previousEntries,
                                const QString &replacementEntries, bool privateOrUnknown);
    void requestTorrentDetails(const QString &hash, int tab, bool availability = false);
    void setRefreshInterval(int milliseconds);
    void setFilePriority(const QString &hash, const QList<int> &fileIds, int priority);

signals:
    void fileDownloadFinished(const QString &batchId, const QString &destination, bool success, const QString &reason);
    void fileDownloadProgress(const QString &batchId, const QString &destination, qint64 received, qint64 total);
    void connected(const QString &version, const QString &apiVersion);
    void failed(const QString &reason);
    void loginCredentialsRejected();
    void disconnected();
    void mainDataUpdated(const QJsonObject &data);
    void preferencesReceived(const QJsonObject &preferences);
    // Narrow observation from successful reads, including scoped dialog reads.
    void dhtPreferenceObserved(const QJsonValue &enabled);
    void preferencesFailed(const QString &reason);
    void operationSucceeded(const QString &description);
    void operationFailed(const QString &description, const QString &reason);
    void operationOutcomeUncertain(const QString &description, const QString &reason);
    void torrentDetailsReceived(const QString &hash, int tab, const QJsonValue &data);
    void torrentTrackersChanged(const QString &hash);
    void trackerTierEditFinished(const QString &hash);
    void torrentCommentEditFinished(const QString &hash);
    void torrentPeerActionFinished(const QString &hash, const QString &message);
    void webSeedActionFinished(const QString &hash);
    // Identifies the exact edit for bulk progress and rejected requests.
    void torrentTrackerEditFinished(const QString &hash, const QString &oldUrl,
                                    bool success, const QString &reason);
    void torrentContentRenameFinished(const QString &hash, const QString &oldPath,
                                      bool success, const QString &reason);
    void torrentExportReceived(const QString &hash, const QByteArray &metadata);
    void torrentExportFailed(const QString &hash, const QString &reason);
    void torrentDetailsFailed(const QString &hash, int tab, const QString &reason);

private:
    QNetworkRequest requestFor(const QString &endpoint) const;
    void armReply(QNetworkReply *reply);
    void attachReplyTrust(QNetworkReply *reply);
    bool ownsReply(QNetworkReply *reply) const;
    void pumpFileDownloads();
    void stopFileDownloads(const QString &reason, const QString &batchId = {});
    struct ActiveFileDownload
    {
        FileDownload file;
        std::shared_ptr<QFileDevice> output;
        QElapsedTimer elapsed;
        qint64 received = 0;
        QString failure;
        void discard();
        bool publish();
        QString diagnostic(const QString &reason) const;
    };
    QQueue<FileDownload> m_fileDownloads;
    QHash<QNetworkReply *, std::shared_ptr<ActiveFileDownload>> m_activeDownloads;
    bool m_stoppingDownloads = false;
    void handleSslErrors(QNetworkReply *reply, const QList<QSslError> &errors);
    void handleEncrypted(QNetworkReply *reply);
    bool approveCertificate(const QSslCertificate &certificate, const QStringList &errors,
                            bool endpointIdentityMismatch = false);
    void requestVersion();
    void requestApiVersion(const QString &version);
    void requestMainData();
    void pumpOperations();
    void readAlternativeSpeedMode(std::function<void(bool)> received, PreferencesError rejected,
                                  bool prioritize = false);
    void queueOperation(const QString &endpoint, const QByteArray &body,
                        const QByteArray &contentType,
                        const QString &description, bool checkAccepted = false,
                        std::function<void()> onAccepted = {},
                        std::function<void(const QString &)> onRejected = {},
                        bool reportOperation = true, qsizetype additionCount = 0,
                        bool containsHttpTorrentUrl = false);
    void checkReply(QNetworkReply *reply,
                    const std::function<void(const QByteArray &)> &onSuccess,
                    const std::function<void(const QString &)> &onFailure = {},
                    bool allowNoContent = false, bool allowAccepted = false,
                    bool loginRequest = false);
    void login(const QString &username, const QString &password);
    void fail(const QString &reason, bool retryable = false);

    struct QueuedOperation
    {
        QString endpoint;
        QByteArray body;
        QByteArray contentType;
        QString description;
        bool checkAccepted = false;
        bool detailsRequest = false;
        bool exportRequest = false;
        bool jsonObjectRequest = false;
        bool jsonArrayRequest = false;
        bool bytesRequest = false;
        bool jsonObjectPost = false;
        bool jsonArrayPost = false;
        QString exportHash;
        QString detailHash;
        int detailTab = -1;
        quint64 detailGeneration = 0;
        // Used only for dependent create-then-assign operations. A failed
        // category/tag creation must never enqueue an invalid assignment.
        std::function<void()> onAccepted;
        std::function<void(const QString &)> onRejected;
        PreferencesResult onJsonObject;
        MetadataResult onMetadata;
        std::function<bool()> stillWanted;
        ArrayResult onJsonArray;
        BytesResult onBytes;
        bool reportOperation = true;
        qsizetype additionCount = 0;
        bool containsHttpTorrentUrl = false;
    };

    QNetworkAccessManager m_network;
    QQueue<QueuedOperation> m_operations;
    std::optional<ServerAddress> m_address;
    QPointer<QNetworkReply> m_pendingReply;
    quint64 m_diagnosticSession = 0;
    QElapsedTimer m_lastSyncDiagnostic;
    QString m_pinnedFingerprint;
    CertificateConfirmation m_confirmation;
    bool m_connected = false;
    bool m_retryableFailure = false;
    bool m_resumingCookies = false;
    QString m_resumeUsername;
    QString m_resumePassword;
    bool m_legacySpeedModeBusy = false;
    ServerCapabilities m_capabilities;
    bool m_detailTrackersKnown = false;
    QStringList m_detailTrackerUrls;
    QJsonArray m_detailFiles;
    QString m_detailHash;
    int m_detailPage = -1;
    bool m_detailAvailability = false;
    quint64 m_detailGeneration = 0;
    int m_peerRid = 0;
    bool m_peerPrivacyKnown = false;
    bool m_peerPrivate = true;
    qint64 m_syncRid = 0;
    QTimer m_syncTimer;
};

} // namespace Remote

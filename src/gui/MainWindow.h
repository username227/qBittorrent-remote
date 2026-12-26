// SPDX-License-Identifier: GPL-3.0-or-later
#pragma once

#include "api/CredentialVault.h"
#include "api/ServerProfile.h"
#include "api/RemoteSession.h"

#include <QByteArray>
#include <QCoreApplication>
#include <QList>
#include <QMainWindow>
#include <QSettings>
#include <memory>
#include <functional>

class QAction;
class QCloseEvent;
class QDialog;
class QEvent;
class QMimeData;
class QSystemTrayIcon;
class QMenu;
class QLabel;
class QLineEdit;
class QComboBox;
class QPushButton;
class QTimer;
class HidableTabWidget;
class ServerPane;
class CompletionNotifier;

namespace Remote { class RemoteSession; }
namespace Ui { class MainWindow; }

class MainWindow final : public QMainWindow
{
    Q_DECLARE_TR_FUNCTIONS(MainWindow)
public:
    explicit MainWindow(QWidget *parent = nullptr, QSettings *settings = nullptr,
                        Remote::CredentialVault *vault = nullptr);
    ~MainWindow() override;
    int fontPointSize() const noexcept { return m_fontPointSize; }
    void showForStartup();
    void enqueueExternalOpen(const QStringList &arguments);

private:
    struct SessionContext;

    void setupMainArea();
    void setupActions();
    void setupInterfaceLock();
    void restoreInterfaceLock();
    void configureLockPassword(bool clear = false);
    bool saveInterfaceLockState(const QByteArray &verifier, bool locked);
    void lockInterface();
    void enterInterfaceLock();
    void showUnlockScreen();
    void unlockInterface();
    bool filterLockedEvent(QObject *watched, QEvent *event);
    bool canLockInterface() const;
    void applyFontPointSize(int points);
    void updateFontActionStates();
    void restoreWindowLayout();
    void trackDialogGeometry(QDialog &dialog, const QString &name);
    void showEmptyPane();
    void closeEvent(QCloseEvent *event) override;
    void changeEvent(QEvent *event) override;
    bool eventFilter(QObject *watched, QEvent *event) override;
    void enableTorrentDrops(QWidget *widget);
    void setupTray();
    void observeTorrentCompletions(SessionContext &connection, const QJsonObject &payload);
    void updateTrayActionState();
    void refreshTrayDisconnectMenu();
    void updateTraySettings();
    void toggleWindowFromTray();
    void quitCompletely();
    void connectToProfile(const Remote::ServerProfile &profile, const QString &password,
                          const Remote::ServerProfile &previousWebUIProfile = {}, bool preserveCredential = false,
                          bool silentReconnect = false, bool automaticReconnect = false,
                          const QList<QNetworkCookie> &recoveryCookies = {});
    void retryConnection(const std::shared_ptr<SessionContext> &connection);
    void reconnectConnection(const std::shared_ptr<SessionContext> &connection);
    void disconnectCurrentServer();
    void startFileRetrievalBatch(const std::shared_ptr<SessionContext> &connection,
        Remote::RemoteSession *session, QList<Remote::RemoteSession::FileDownload> jobs,
        const QStringList &issues);
    bool showConnectionDialog(const QString &profileId = {});
    void queueTorrentAddition(const QStringList &sources, bool links, bool external = false);
    void processTorrentAdditions();
    QString disconnectedStatus(const SessionContext &connection) const;
    void updateServerTab(const std::shared_ptr<SessionContext> &connection);
    void disconnectConnection(const std::shared_ptr<SessionContext> &connection, const QString &reason,
                              bool retry = false);
    void removeConnection(const std::shared_ptr<SessionContext> &connection, bool showPlaceholder = true);
    bool containsConnection(const std::shared_ptr<SessionContext> &connection) const;
    std::shared_ptr<SessionContext> activeConnection() const;
    std::shared_ptr<SessionContext> connectedById(const QString &id) const;
    QList<Remote::ServerProfile> connectedServerProfiles() const;
    ServerPane *activePane() const;
    void updateActiveUi();
    void updateTorrentCount();
    void updateTorrentActionState();
    void applyLocalBehaviorPreferences();
    void updateServerFreeSpace();
    void updateStatusBarFieldWidths();
    void updateStatusBarIndicators();
    void updateTransferRates(const ServerPane *pane);
    void refreshWindowTitle();
    QStringList selectedTorrentHashes() const;
    void openSelectedTorrentDestinations();
    void removeRemoteTorrents(const std::shared_ptr<SessionContext> &server, const QStringList &hashes,
                              bool preselectContent = false);
    void setSelectedTorrentLocation();
    void refreshContentPathMappings();
    void openPreferences(const std::shared_ptr<SessionContext> &server);

    std::unique_ptr<Ui::MainWindow> m_ui;
    QSettings m_defaultSettings;
    QSettings *m_settings = nullptr;
    Remote::CredentialVault m_defaultVault;
    Remote::CredentialVault *m_vault = nullptr;

    HidableTabWidget *m_views = nullptr;
    ServerPane *m_emptyPane = nullptr;
    QList<std::shared_ptr<SessionContext>> m_connections;
    QLabel *m_torrentCountLabel = nullptr;
    QLabel *m_connectionStatusLabel = nullptr;
    QPushButton *m_alternativeSpeedButton = nullptr;
    QLabel *m_downloadRateLabel = nullptr;
    QLabel *m_uploadRateLabel = nullptr;
    QLabel *m_freeSpaceSeparator = nullptr;
    QLabel *m_serverFreeSpaceLabel = nullptr;
    QLabel *m_dhtLabel = nullptr;
    QLabel *m_dhtSeparator = nullptr;
    QLabel *m_externalIpLabel = nullptr;
    QLabel *m_externalIpSeparator = nullptr;
    QSystemTrayIcon *m_trayIcon = nullptr;
    CompletionNotifier *m_completionNotifier = nullptr;
    QMenu *m_trayMenu = nullptr;
    QMenu *m_trayDisconnectMenu = nullptr;
    QMenu *m_fileTransferMenu = nullptr;
    quint64 m_nextFileTransferBatch = 0;
    QAction *m_trayToggleAction = nullptr;
    bool m_interfaceLocked = false;
    QByteArray m_lockVerifier;
    std::unique_ptr<QDialog> m_unlockDialog;
    QLineEdit *m_unlockPassword = nullptr;
    QLabel *m_unlockMessage = nullptr;
    QPushButton *m_unlockButton = nullptr;
    QMenu *m_lockedTrayMenu = nullptr;
    QAction *m_clearLockPasswordAction = nullptr;
    bool m_forceExit = false;
    bool m_updateBusy = false;
    bool m_updateExit = false;
    bool m_wasMaximizedBeforeTray = false;
    QLineEdit *m_searchEdit = nullptr;
    QComboBox *m_searchBy = nullptr;
    QList<QAction *> m_queueToolbarActions;
    QAction *m_queueToolbarSeparator = nullptr;
    QAction *m_rssAction = nullptr;
    QAction *m_connectAction = nullptr;
    QAction *m_disconnectAction = nullptr;
    QAction *m_reconnectAction = nullptr;
    QAction *m_closeTabAction = nullptr;
    QAction *m_increaseFontAction = nullptr;
    QAction *m_decreaseFontAction = nullptr;
    QAction *m_resetFontAction = nullptr;
    int m_baseFontPointSize = 10;
    int m_fontPointSize = 10;
    QString m_preferredServerId;
    bool m_restoringStartup = false;
    bool m_startupComplete = false;
    struct TorrentAdditionRequest
    {
        QStringList sources;
        bool links = false;
        std::shared_ptr<SessionContext> server;
    };
    bool m_additionBusy = false;
    bool m_externalConnectionPrompted = false;
    QList<TorrentAdditionRequest> m_additionQueue;
    QTimer *m_additionTimer = nullptr;
    std::function<void(const QString &, const std::shared_ptr<SessionContext> &, bool)> m_addLinks;
    std::function<void(const QStringList &, const std::shared_ptr<SessionContext> &, bool)> m_addTorrentFiles;
};

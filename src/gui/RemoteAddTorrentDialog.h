// SPDX-License-Identifier: GPL-3.0-or-later
#pragma once

#include "api/PathMappingStore.h"
#include "api/RemoteSession.h"
#include "api/ServerProfile.h"
#include "api/TorrentMetadataReader.h"
#include "gui/RemoteFileSystemPathComboEdit.h"

#include <QByteArray>
#include <QDialog>
#include <QList>
#include <QSettings>
#include <functional>
#include <memory>

class QComboBox;
class RemoteFileSystemPathComboEdit;

namespace Ui { class AddNewTorrentDialog; }

// Adapted upstream desktop add-torrent UI, not a WebUI imitation.
// A compact server chooser appears only with multiple authenticated sessions.
// LOCAL mount directories translate only through the chosen server's mappings;
// all values sent to the Web API are server-visible paths.
class RemoteAddTorrentDialog final : public QDialog
{
    Q_OBJECT
public:
    enum class Source { Links, TorrentFile, TorrentFiles };

    RemoteAddTorrentDialog(QSettings &settings,
                           const Remote::ServerProfile &server,
                           Source source,
                           QString initialLinks = {},
                           QString fileName = {},
                           QByteArray fileContents = {},
                           QWidget *parent = nullptr,
                           QList<Remote::ServerProfile> availableServers = {},
                           std::function<bool(const QString &)> serverIsConnected = {},
                           QList<Remote::TorrentUpload> batchFiles = {},
                           std::function<Remote::RemoteSession *(const QString &)> sessionForServer = {},
                           Remote::ServerCapabilities standaloneCapabilities = {},
                           std::function<QStringList(const QString &)> categoriesForServer = {},
                           std::function<QStringList(const QString &)> tagsForServer = {});
    ~RemoteAddTorrentDialog() override;

    Remote::AddTorrentOptions options() const;
    QJsonValue mergeTrackersDefault() const { return m_mergeTrackersDefault; }
    QString selectedServerId() const { return m_server.id; }
    QString links() const;
    QStringList previewHashes() const { return m_previewHashes; }
    bool keepOriginalTorrentFiles() const;
    bool explicitlyCancelled() const { return m_explicitlyCancelled; }
    QString fileName() const { return m_fileName; }
    QByteArray fileContents() const { return m_fileContents; }
    const QList<Remote::TorrentUpload> &batchFiles() const { return m_batchFiles; }

    // Testable noninteractive path translation used by native Browse buttons.
    bool setLocalSaveDirectory(const QString &path);
    bool setLocalIncompleteDirectory(const QString &path);

protected:
    void accept() override;
    void showEvent(QShowEvent *event) override;

private:
    void setupServerSelector();
    void switchServer(const QString &id);
    void clearTargetFields();
    void populateCategories();
    void editTags();
    void adaptOptionsGridToFont();
    void setupPaths();
    void setupOptions();
    void loadServerDefaults();
    void refreshDefaultControls();
    void setupSource(QString initialLinks);
    void displayMetadata();
    void startFilePreview();
    bool showServerMetadata(const QJsonObject &data, bool localFile);
    void resetLinkPreview();
    void startLinkPreview();
    void pollLinkPreview(quint64 generation, QPointer<Remote::RemoteSession> session, const QString &source);
    void finishLinkPreview(const QString &message);
    void savePreviewMetadata();
    void configurePathBrowsing();
    void browseMappedPath(RemoteFileSystemPathComboEdit *target, RemoteFileSystemPathComboEdit::BrowseMode mode);
    bool validateServerPath(RemoteFileSystemPathComboEdit *combo, QString *resolved, QString *error) const;
    QString resolveServerPath(const RemoteFileSystemPathComboEdit *combo) const;
    QString savedPathKey() const;
    QString pathHistoryKey(bool incomplete) const;
    void populatePathChoices();
    void restoreRememberedSavePath();
    void rememberPath(const QString &path, bool incomplete);
    void done(int result) override;

    QSettings &m_settings;
    Remote::ServerProfile m_server;
    Remote::PathMappingStore m_pathStore;
    std::unique_ptr<Ui::AddNewTorrentDialog> m_ui;
    Source m_source;
    QString m_fileName;
    QByteArray m_fileContents;
    QList<Remote::TorrentUpload> m_batchFiles;
    Remote::TorrentMetadata m_metadata;
    class QPlainTextEdit *m_linkInput = nullptr;
    class QPushButton *m_fetchMetadata = nullptr;
    quint64 m_metadataGeneration = 0;
    bool m_metadataBusy = false;
    bool m_metadataSaveBusy = false;
    quint64 m_metadataSaveGeneration = 0;
    QStringList m_previewHashes;
    QString m_cachedFileHash;
    bool m_previewConnectionLost = false;
    QList<Remote::ServerProfile> m_availableServers;
    QComboBox *m_serverSelector = nullptr;
    std::function<bool(const QString &)> m_serverIsConnected;
    std::function<Remote::RemoteSession *(const QString &)> m_sessionForServer;
    std::function<QStringList(const QString &)> m_categoriesForServer;
    std::function<QStringList(const QString &)> m_tagsForServer;
    quint64 m_defaultsGeneration = 0;
    bool m_defaultsLoading = false;
    // A checked/unchecked choice is explicit once a valid server default
    // was received or the user toggled the group. Otherwise omit the override.
    bool m_downloadPathChoiceKnown = false;
    bool m_explicitlyCancelled = false;
    bool m_stopConditionSupported = false;
    // Explicit capability snapshot for standalone dialog use. Authenticated
    // sessions always take precedence; never assume a modern server.
    Remote::ServerCapabilities m_standaloneCapabilities;
    Remote::ServerCapabilities m_addCapabilities;
    QJsonValue m_mergeTrackersDefault = QJsonValue(QJsonValue::Undefined);
};

// SPDX-License-Identifier: GPL-3.0-or-later
#include "gui/RemoteAddTorrentDialog.h"
#include "gui/WideInputDialog.h"
#include "gui/BytePresentation.h"
#include "gui/RemoteFileSystemPathComboEdit.h"
#include "gui/RemoteFileDialog.h"
#include "gui/RemoteTorrentContentWidget.h"

#include "ui_addnewtorrentdialog.h"

#include <QAbstractButton>
#include <QCheckBox>
#include <QComboBox>
#include <QCryptographicHash>
#include <QDateTime>
#include <QDialogButtonBox>
#include <QDir>
#include <QFile>
#include <QFileDialog>
#include <QSaveFile>
#include <QRegularExpression>
#include <QDesktopServices>
#include <QFileInfo>
#include <QGroupBox>
#include <QGridLayout>
#include <QHBoxLayout>
#include <QHeaderView>
#include <QLabel>
#include <QLineEdit>
#include <QListWidget>
#include <QJsonArray>
#include <QTimer>
#include <limits>
#include <QToolButton>
#include <QStyle>
#include <QStandardItemModel>
#include <QLocale>
#include <QMessageBox>
#include <QPlainTextEdit>
#include <QPointer>
#include <QPushButton>
#include <QScrollArea>
#include <QSizePolicy>
#include <QSplitter>
#include <QShowEvent>
#include <QTreeWidget>
#include <QTreeWidgetItem>
#include <QUrl>
#include <QVBoxLayout>

#include <algorithm>
#include <functional>
#include <utility>

namespace
{
QString displaySize(qint64 bytes)
{
    return BytePresentation::dataSize(bytes);
}

bool validLink(const QString &line)
{
    const QUrl url(line, QUrl::StrictMode);
    if (!url.isValid())
        return false;
    const QString scheme = url.scheme().toLower();
    return scheme == QLatin1String("magnet")
        || ((scheme == QLatin1String("http") || scheme == QLatin1String("https"))
            && !url.host().isEmpty());
}
}

RemoteAddTorrentDialog::RemoteAddTorrentDialog(QSettings &settings,
                                               const Remote::ServerProfile &server,
                                               Source source, QString initialLinks,
                                               QString fileName, QByteArray fileContents,
                                               QWidget *parent,
                                               QList<Remote::ServerProfile> availableServers,
                                               std::function<bool(const QString &)> serverIsConnected,
                                               QList<Remote::TorrentUpload> batchFiles,
                                               std::function<Remote::RemoteSession *(const QString &)> sessionForServer,
                                               Remote::ServerCapabilities standaloneCapabilities,
                                               std::function<QStringList(const QString &)> categoriesForServer,
                                               std::function<QStringList(const QString &)> tagsForServer)
    : QDialog(settings.value(QStringLiteral("Preferences/Advanced/AttachAddTorrentDialog"), true).toBool()
              ? parent : nullptr)
    , m_settings(settings)
    , m_server(server)
    , m_pathStore(settings)
    , m_ui(std::make_unique<Ui::AddNewTorrentDialog>())
    , m_source(source)
    , m_fileName(std::move(fileName))
    , m_fileContents(std::move(fileContents))
    , m_batchFiles(std::move(batchFiles))
    , m_availableServers(std::move(availableServers))
    , m_serverIsConnected(std::move(serverIsConnected))
    , m_sessionForServer(std::move(sessionForServer))
    , m_categoriesForServer(std::move(categoriesForServer))
    , m_tagsForServer(std::move(tagsForServer))
    , m_standaloneCapabilities(std::move(standaloneCapabilities))
{
    m_ui->setupUi(this);
    m_ui->lblMetaLoading->setWordWrap(true);
    m_ui->lblMetaLoading->setSizePolicy(QSizePolicy::Preferred, QSizePolicy::Minimum);
    if (!settings.value(QStringLiteral("Preferences/Advanced/AttachAddTorrentDialog"), true).toBool())
        setWindowFlags(Qt::Window);
    setObjectName(QStringLiteral("remoteAddTorrentDialog"));
    setWindowTitle(tr("Add Torrent — %1").arg(server.name));
    setMinimumSize(700, 480);
    // Preserve original upstream dialog proportions and its two-column
    // split rather than pushing the native file view into a narrow gutter.
    resize(900, 680);
    m_ui->splitter->setSizes({510, 380});
    m_ui->scrollArea->viewport()->setAutoFillBackground(false);
    m_ui->scrollAreaWidgetContents->setAutoFillBackground(false);

    if (m_availableServers.isEmpty())
        m_availableServers.append(server);
    else if (std::none_of(m_availableServers.cbegin(), m_availableServers.cend(),
                          [&server](const auto &profile) { return profile.id == server.id; }))
        m_availableServers.prepend(server);

    setupPaths();
    setupOptions();
    populateCategories();
    setupServerSelector();
    adaptOptionsGridToFont();
    setupSource(std::move(initialLinks));

    connect(m_ui->buttonBox, &QDialogButtonBox::accepted,
            this, &RemoteAddTorrentDialog::accept);
    connect(m_ui->buttonBox, &QDialogButtonBox::rejected, this, [this]() {
        m_explicitlyCancelled = true;
        reject();
    });

    // Qt can select the native server path without claiming that the local
    // machine or the Web API can browse an unmounted server filesystem.
    connect(m_ui->comboTMM, QOverload<int>::of(&QComboBox::currentIndexChanged),
            this, [this](int) { refreshDefaultControls(); });

    const QByteArray splitter = settings.value(
        QStringLiteral("Layout/Dialogs/AddTorrent/Splitter")).toByteArray();
    // The old generic-tree implementation saved a left-heavy splitter.
    // Migrate that layout once, then respect any proportions the user
    // deliberately chooses in this native-adapter version.
    if (settings.value(QStringLiteral("Layout/Dialogs/AddTorrent/SplitterVersion"),
                       0).toInt() >= 2 && !splitter.isEmpty())
        m_ui->splitter->restoreState(splitter);
    loadServerDefaults();
}

RemoteAddTorrentDialog::~RemoteAddTorrentDialog() = default;

void RemoteAddTorrentDialog::setupServerSelector()
{
    if (m_availableServers.size() < 2)
        return; // Exactly the original upstream dialog with one connection.

    // A compact Qt-native row in the left options pane, without any new
    // group box, explanatory strip, or change to the main splitter.
    auto *row = new QHBoxLayout;
    row->setContentsMargins(0, 0, 0, 0);
    auto *label = new QLabel(tr("Server:"), m_ui->torrentoptionsFrame);
    m_serverSelector = new QComboBox(m_ui->torrentoptionsFrame);
    m_serverSelector->setObjectName(QStringLiteral("addTorrentServerSelector"));
    m_serverSelector->setSizeAdjustPolicy(QComboBox::AdjustToContents);
    m_serverSelector->setSizePolicy(QSizePolicy::Preferred, QSizePolicy::Fixed);
    m_serverSelector->setMaximumWidth(240);
    for (const auto &profile : m_availableServers)
        m_serverSelector->addItem(profile.name, profile.id);
    m_serverSelector->setCurrentIndex(m_serverSelector->findData(m_server.id));
    row->addWidget(label);
    row->addWidget(m_serverSelector);
    row->addStretch(1);
    m_ui->mainlayout_addui->insertLayout(0, row);

    connect(m_serverSelector, QOverload<int>::of(&QComboBox::currentIndexChanged),
            this, [this](int index) {
        if (index >= 0)
            switchServer(m_serverSelector->itemData(index).toString());
    });
}

void RemoteAddTorrentDialog::clearTargetFields()
{
    // Discard unaccepted edits on every server switch. Restore only
    // the selected server's own previously accepted remembered path.
    populatePathChoices();
    restoreRememberedSavePath();
    populateCategories();
    m_ui->tagsLineEdit->clear();
    m_ui->groupBoxDownloadPath->setChecked(false);
    m_ui->comboTMM->setCurrentIndex(0);
    m_ui->groupBoxSavePath->setEnabled(true);
    m_ui->savePath->setToolTip(tr(
        "Absolute path on %1, not on this computer. Leave empty to use "
        "the qBittorrent server's default download directory.").arg(m_server.name));
    m_ui->downloadPath->setToolTip(
        tr("Absolute incomplete-download path on %1.").arg(m_server.name));
}

void RemoteAddTorrentDialog::populateCategories()
{
    auto *combo = m_ui->categoryComboBox;
    combo->clear();
    // Empty is an intentional uncategorized addition, not the first category.
    combo->addItem(QString());
    if (m_categoriesForServer)
    {
        auto names = m_categoriesForServer(m_server.id);
        names.removeAll(QString());
        names.removeDuplicates();
        names.sort(Qt::CaseInsensitive);
        combo->addItems(names);
    }
    combo->setCurrentIndex(0);
}

void RemoteAddTorrentDialog::editTags()
{
    if (!m_ui->tagsEditButton->isEnabled())
        return;

    const auto parseTags = [](const QString &text) {
        QStringList result;
        for (const QString &part : text.split(QLatin1Char(','), Qt::SkipEmptyParts))
        {
            const QString tag = part.trimmed();
            if (!tag.isEmpty() && !result.contains(tag))
                result.append(tag);
        }
        return result;
    };
    const QString serverId = m_server.id;
    const QStringList selected = parseTags(m_ui->tagsLineEdit->text());
    QStringList available = m_tagsForServer ? m_tagsForServer(serverId) : QStringList{};
    available.removeAll(QString());
    available.removeDuplicates();
    available.sort(Qt::CaseInsensitive);

    QDialog picker(this);
    picker.setObjectName(QStringLiteral("addTorrentTagsDialog"));
    picker.setWindowTitle(tr("Select tags — %1").arg(m_server.name));
    DialogSizing::widen(picker, 520, 440, 360);
    auto *layout = new QVBoxLayout(&picker);
    layout->addWidget(new QLabel(tr("Select existing tags:"), &picker));
    auto *list = new QListWidget(&picker);
    list->setObjectName(QStringLiteral("addTorrentExistingTags"));
    list->setSelectionMode(QAbstractItemView::NoSelection);
    for (const QString &tag : available)
    {
        auto *item = new QListWidgetItem(tag, list);
        item->setFlags(item->flags() | Qt::ItemIsUserCheckable);
        item->setCheckState(selected.contains(tag) ? Qt::Checked : Qt::Unchecked);
    }
    layout->addWidget(list, 1);
    if (available.isEmpty())
        layout->addWidget(new QLabel(tr("No existing tags are available on this server."), &picker));

    auto *label = new QLabel(tr("New tags (comma separated):"), &picker);
    auto *newTags = new QLineEdit(&picker);
    newTags->setObjectName(QStringLiteral("addTorrentNewTags"));
    label->setBuddy(newTags);
    QStringList unlisted;
    for (const QString &tag : selected)
        if (!available.contains(tag)) unlisted.append(tag);
    newTags->setText(unlisted.join(QStringLiteral(", ")));
    layout->addWidget(label);
    layout->addWidget(newTags);
    auto *buttons = new QDialogButtonBox(QDialogButtonBox::Ok | QDialogButtonBox::Cancel, &picker);
    buttons->setObjectName(QStringLiteral("addTorrentTagsButtons"));
    connect(buttons, &QDialogButtonBox::accepted, &picker, &QDialog::accept);
    connect(buttons, &QDialogButtonBox::rejected, &picker, &QDialog::reject);
    layout->addWidget(buttons);
    if (picker.exec() != QDialog::Accepted || m_server.id != serverId)
        return;

    QStringList result;
    for (int i = 0; i < list->count(); ++i)
        if (list->item(i)->checkState() == Qt::Checked)
            result.append(list->item(i)->text());
    for (const QString &tag : parseTags(newTags->text()))
        if (!result.contains(tag)) result.append(tag);
    // Stage only the addition options. The authenticated add request
    // creates/assigns tags; cancelling either dialog sends no tag writes.
    m_ui->tagsLineEdit->setText(result.join(QStringLiteral(", ")));
}

void RemoteAddTorrentDialog::switchServer(const QString &id)
{
    if (id == m_server.id)
        return;
    const auto it = std::find_if(m_availableServers.cbegin(), m_availableServers.cend(),
                                 [&id](const auto &server) { return server.id == id; });
    if (it == m_availableServers.cend())
        return;
    m_server = *it;
    resetLinkPreview();
    if (m_source == Source::TorrentFile)
    {
        ++m_metadataGeneration;
        m_metadataBusy = false;
        m_previewConnectionLost = false;
        m_cachedFileHash.clear();
        m_ui->progMetaLoading->hide();
        displayMetadata();
    }
    clearTargetFields();
    configurePathBrowsing();
    loadServerDefaults();
    if (m_source == Source::Links)
        setWindowTitle(tr("Add Torrent — %1").arg(m_server.name));
    else if (m_source == Source::TorrentFiles)
        setWindowTitle(tr("Add %1 torrents — %2")
            .arg(m_batchFiles.size()).arg(m_server.name));
}

void RemoteAddTorrentDialog::adaptOptionsGridToFont()
{
    // At ordinary font sizes retain upstream's exact checkbox placement.
    // At large sizes the two long labels force an excessively wide left
    // pane, squeezing the native content tree into an unusable gutter.
    // Reflow only that row instead of constraining the user's font.
    const int needed = m_ui->sequentialCheckBox->sizeHint().width()
        + m_ui->firstLastCheckBox->sizeHint().width()
        + m_ui->gridLayout->horizontalSpacing();
    if (needed <= 450)
        return;

    m_ui->gridLayout->removeWidget(m_ui->firstLastCheckBox);
    m_ui->gridLayout->removeWidget(m_ui->doNotDeleteTorrentCheckBox);
    m_ui->gridLayout->addWidget(m_ui->firstLastCheckBox, 3, 0, 1, 2);
    m_ui->gridLayout->addWidget(m_ui->doNotDeleteTorrentCheckBox, 4, 0, 1, 2);
    // The upstream right-side spacer is redundant in the reflowed layout.
    if (auto *item = m_ui->gridLayout->itemAtPosition(0, 2))
        if (auto *spacer = item->spacerItem())
            spacer->changeSize(0, 0, QSizePolicy::Minimum, QSizePolicy::Minimum);
    m_ui->gridLayout->invalidate();
}

void RemoteAddTorrentDialog::setupPaths()
{
    m_ui->savePath->setEditable(true);
    m_ui->downloadPath->setEditable(true);
    m_ui->savePath->setInsertPolicy(QComboBox::NoInsert);
    m_ui->downloadPath->setInsertPolicy(QComboBox::NoInsert);
    m_ui->savePath->comboBox()->setObjectName(QStringLiteral("remoteSavePath"));
    m_ui->downloadPath->comboBox()->setObjectName(QStringLiteral("remoteIncompletePath"));
    m_ui->savePath->setToolTip(tr(
        "Absolute path on %1, not on this computer. Leave empty to use "
        "the qBittorrent server's default download directory.").arg(m_server.name));
    m_ui->downloadPath->setToolTip(tr(
        "Absolute incomplete-download path on %1.").arg(m_server.name));
    m_ui->savePath->lineEdit()->setPlaceholderText(tr("Server default download folder"));
    m_ui->downloadPath->lineEdit()->setPlaceholderText(
        tr("Server default incomplete-download folder"));

    populatePathChoices();
    restoreRememberedSavePath();

    // The dropdown contains remote history and mapping roots, not local
    // paths. Mark a selected entry as remote; actual typing re-enables
    // translation of a locally mounted path.
    for (auto *target : {m_ui->savePath, m_ui->downloadPath})
    {
        connect(target->comboBox(), QOverload<int>::of(&QComboBox::activated), this,
                [target](int index) {
            target->setProperty("explicitRemotePath", target->comboBox()->itemText(index));
        });
        connect(target->lineEdit(), &QLineEdit::textEdited, this, [target](const QString &) {
            target->setProperty("explicitRemotePath", QVariant());
        });
    }

    using PathEdit = RemoteFileSystemPathComboEdit;
    connect(m_ui->savePath, &PathEdit::filesystemBrowseRequested,
            this, [this](PathEdit::BrowseMode mode) { browseMappedPath(m_ui->savePath, mode); });
    connect(m_ui->downloadPath, &PathEdit::filesystemBrowseRequested,
            this, [this](PathEdit::BrowseMode mode) { browseMappedPath(m_ui->downloadPath, mode); });
    configurePathBrowsing();
    m_ui->groupBoxDownloadPath->setChecked(false);
    connect(m_ui->groupBoxDownloadPath, &QGroupBox::toggled, this, [this](bool) {
        if (!m_defaultsLoading)
        {
            m_downloadPathChoiceKnown = true;
            refreshDefaultControls();
        }
    });
}

void RemoteAddTorrentDialog::setupOptions()
{
    m_ui->comboTMM->setCurrentIndex(0);
    m_ui->categoryComboBox->setEditable(true);
    m_ui->categoryComboBox->setInsertPolicy(QComboBox::NoInsert);
    m_ui->categoryComboBox->setCurrentText(QString());
    m_ui->tagsLineEdit->setReadOnly(false);
    m_ui->tagsLineEdit->setPlaceholderText(tr("Comma-separated server tags (optional)"));

    m_ui->startTorrentCheckBox->setChecked(true);
    m_ui->stopConditionComboBox->addItem(tr("None"), QStringLiteral("None"));
    m_ui->stopConditionComboBox->setEnabled(false);
    m_ui->stopConditionLabel->setEnabled(false);
    connect(m_ui->startTorrentCheckBox, &QCheckBox::stateChanged,
            this, [this]() { refreshDefaultControls(); });
    m_ui->addToQueueTopCheckBox->setChecked(false);
    m_ui->seedModeCheckBox->setChecked(false);
    m_ui->sequentialCheckBox->setChecked(false);
    m_ui->firstLastCheckBox->setChecked(false);

    // The Web API does not manage this local GUI behavior.
    m_ui->defaultCategoryCheckbox->setChecked(false);
    m_ui->defaultCategoryCheckbox->setEnabled(false);
    m_ui->defaultCategoryCheckbox->setToolTip(tr("Not implemented in qBittorrent Remote."));
    const bool allowDelete = m_source != Source::Links && m_settings.value(
        QStringLiteral("Preferences/Downloads/DeleteOriginalTorrent"), false).toBool();
    m_ui->doNotDeleteTorrentCheckBox->setChecked(false);
    m_ui->doNotDeleteTorrentCheckBox->setEnabled(allowDelete);
    m_ui->doNotDeleteTorrentCheckBox->setVisible(allowDelete);
    m_ui->doNotDeleteTorrentCheckBox->setToolTip(tr(
        "Keep all original local .torrent files for this addition, including if cancelled."));
    m_ui->checkBoxNeverShow->setChecked(false);
    m_ui->checkBoxNeverShow->setEnabled(true);
    m_ui->checkBoxNeverShow->setToolTip(tr("Skip the Add Torrent options dialog for future additions. Change this in Preferences → Downloads."));
    connect(m_ui->tagsEditButton, &QToolButton::clicked, this, &RemoteAddTorrentDialog::editTags);

    // Upstream inserts a filename filter beside Select All/None. Keep it
    // in the same contentFilterLayout rather than adding a new dialog row.
    auto *filter = new QLineEdit(this);
    filter->setObjectName(QStringLiteral("torrentContentFilter"));
    filter->setPlaceholderText(tr("Filter…"));
    filter->setClearButtonEnabled(true);
    filter->setMaximumWidth(130);
    filter->addAction(QIcon(QStringLiteral(":/icons/edit-find.svg")),
                      QLineEdit::LeadingPosition);
    m_ui->contentFilterLayout->addWidget(filter);
    connect(filter, &QLineEdit::textChanged,
            m_ui->contentTreeView, &RemoteTorrentContentWidget::setFilterText);

    connect(m_ui->buttonSelectAll, &QAbstractButton::clicked, this, [this]() { m_ui->contentTreeView->selectAllFiles(true); });
    connect(m_ui->buttonSelectNone, &QAbstractButton::clicked, this, [this]() { m_ui->contentTreeView->selectAllFiles(false); });
    // Older Web API releases, including 2.11.4 on the user's QNAP, cannot
    // accept file priorities with an uploaded torrent in /torrents/add.
    // Do NOT display fake selectable checkboxes which get silently ignored.
    m_ui->buttonSelectAll->setEnabled(false);
    m_ui->buttonSelectNone->setEnabled(false);
    for (auto *button : {m_ui->buttonSelectAll, m_ui->buttonSelectNone})
        button->setToolTip(tr(
            "File priorities must be changed after adding the torrent "
            "using the bottom Content panel (server Web API limitation)."));
}

void RemoteAddTorrentDialog::refreshDefaultControls()
{
    const bool editable = !m_defaultsLoading;
    using Status = Remote::ServerCapabilities::Status;
    const auto gate = [this, editable](QWidget *widget, bool supported) {
        widget->setEnabled(editable && supported);
        widget->setToolTip(supported ? QString() : tr("Unavailable on the selected server version."));
    };
    gate(m_ui->comboTMM, m_addCapabilities.addAutoTMM() == Status::Supported);
    const bool tagsSupported = m_addCapabilities.addTagsAndContentLayout() == Status::Supported;
    gate(m_ui->tagsLineEdit, tagsSupported);
    gate(m_ui->tagsEditButton, tagsSupported);
    if (tagsSupported)
        m_ui->tagsEditButton->setToolTip(tr("Select existing tags or enter new ones."));
    const auto layout = m_addCapabilities.addTagsAndContentLayout();
    gate(m_ui->contentLayoutComboBox, layout != Status::Unknown);
    if (auto *model = qobject_cast<QStandardItemModel *>(m_ui->contentLayoutComboBox->model()))
        if (auto *item = model->item(1))
        {
            item->setEnabled(layout == Status::Supported);
            item->setToolTip(layout == Status::Supported ? QString()
                : tr("Forcing a new subfolder requires qBittorrent 4.3.2 or later."));
        }
    gate(m_ui->startTorrentCheckBox, m_addCapabilities.addStoppedSyntax() != Status::Unknown);
    if (m_ui->startTorrentCheckBox->isTristate())
        m_ui->startTorrentCheckBox->setToolTip(tr("Partially checked: preserve the server's start preference, which could not be read. Check or uncheck to override it."));
    gate(m_ui->seedModeCheckBox, m_addCapabilities.addSeedModeSyntax() != Status::Unknown);
    gate(m_ui->addToQueueTopCheckBox, m_addCapabilities.addQueueTop() == Status::Supported);
    if (m_ui->addToQueueTopCheckBox->isTristate())
        m_ui->addToQueueTopCheckBox->setToolTip(tr("Partially checked: preserve the server's queue-position preference. Check or uncheck to override it."));
    m_ui->groupBoxSavePath->setEnabled(editable && m_ui->comboTMM->currentIndex() == 0);
    const bool manual = m_ui->comboTMM->currentIndex() == 0;
    gate(m_ui->groupBoxDownloadPath, m_addCapabilities.addDownloadPath() == Status::Supported
        && manual);
    if (m_addCapabilities.addAutoTMM() == Status::Unsupported)
        m_ui->comboTMM->setToolTip(tr("This server version does not accept an automatic-management override. Its configured mode may ignore an explicit save path."));
    else if (m_ui->comboTMM->currentIndex() == 2)
        m_ui->comboTMM->setToolTip(tr("The server's management preference could not be read. Leave Server default selected to preserve it, or choose Manual or Automatic to override."));
    if (m_addCapabilities.addDownloadPath() == Status::Supported && manual)
        m_ui->groupBoxDownloadPath->setToolTip(m_downloadPathChoiceKnown
            ? tr("Check to use an incomplete-download folder (leave the path empty for the server-resolved default). Uncheck to download directly to the save path.")
            : tr("The server's incomplete-download preference could not be read. Leaving this control unchanged preserves it; toggle to override."));
    const bool stopAvailable = editable && m_stopConditionSupported
        && m_ui->startTorrentCheckBox->checkState() == Qt::Checked;
    m_ui->stopConditionComboBox->setEnabled(stopAvailable);
    m_ui->stopConditionLabel->setEnabled(stopAvailable);
    m_ui->buttonBox->button(QDialogButtonBox::Ok)->setEnabled(editable && !m_metadataBusy && !m_metadataSaveBusy && !m_previewConnectionLost);
    const bool priorityEditable = editable && !m_metadataBusy && !m_previewConnectionLost && m_ui->contentTreeView->prioritiesEditable();
    for (auto *button : {m_ui->buttonSelectAll, m_ui->buttonSelectNone})
    {
        button->setEnabled(priorityEditable);
        button->setToolTip(priorityEditable ? tr("Change all file priorities before adding.")
            : tr("Retrieve supported link metadata first, or change priorities after adding."));
    }
    if (m_fetchMetadata)
    {
        auto *session = m_sessionForServer ? m_sessionForServer(m_server.id) : nullptr;
        const bool supported = session && session->isConnected()
            && session->capabilities().status(Remote::ServerCapabilities::Feature::AddMetadataPreview) == Status::Supported;
        const auto sources = links().trimmed().split(QLatin1Char('\n'), Qt::SkipEmptyParts);
        m_fetchMetadata->setEnabled(!m_metadataSaveBusy && (m_metadataBusy || (editable && supported && sources.size() == 1 && validLink(sources.first().trimmed()))));
        const bool canSave = supported && !m_metadataBusy && !m_metadataSaveBusy && !m_previewConnectionLost
            && !m_previewHashes.isEmpty() && m_ui->contentTreeView->prioritiesEditable();
        m_ui->buttonSave->setEnabled(canSave);
        m_ui->buttonSave->setToolTip(canSave ? tr("Save the retrieved .torrent locally without adding it.")
            : tr("Retrieve supported torrent metadata first."));
        m_fetchMetadata->setToolTip(supported ? tr("Retrieve metadata without adding the torrent.")
            : tr("Pre-add link metadata requires qBittorrent 5.2.0 or later with a supported Web API."));
    }
}

void RemoteAddTorrentDialog::loadServerDefaults()
{
    const auto generation = ++m_defaultsGeneration;
    m_defaultsLoading = false;
    m_addCapabilities = m_sessionForServer ? Remote::ServerCapabilities{} : m_standaloneCapabilities;
    m_stopConditionSupported = false;
    m_mergeTrackersDefault = QJsonValue(QJsonValue::Undefined);
    if (m_ui->comboTMM->count() > 2)
        m_ui->comboTMM->removeItem(2);
    m_ui->comboTMM->setCurrentIndex(0);
    if (m_ui->contentLayoutComboBox->count() > 3)
        m_ui->contentLayoutComboBox->removeItem(3);
    m_ui->contentLayoutComboBox->setCurrentIndex(0);
    m_ui->startTorrentCheckBox->setTristate(false);
    m_ui->startTorrentCheckBox->setChecked(true);
    m_ui->addToQueueTopCheckBox->setTristate(false);
    m_ui->addToQueueTopCheckBox->setChecked(false);
    m_ui->seedModeCheckBox->setChecked(false);
    m_ui->groupBoxDownloadPath->setChecked(false);
    m_downloadPathChoiceKnown = false;
    m_ui->stopConditionComboBox->clear();
    m_ui->stopConditionComboBox->addItem(tr("None"), QStringLiteral("None"));
    m_ui->stopConditionComboBox->setToolTip(tr("Stop-condition support is not available from this server."));
    auto *session = m_sessionForServer ? m_sessionForServer(m_server.id) : nullptr;
    if (!session || !session->isConnected())
    {
        refreshDefaultControls();
        return;
    }
    m_addCapabilities = session->capabilities();
    m_defaultsLoading = true;
    m_ui->buttonBox->button(QDialogButtonBox::Ok)->setToolTip(tr("Reading the selected server's torrent defaults…"));
    refreshDefaultControls();

    const QPointer<RemoteAddTorrentDialog> dialog(this);
    const auto finish = [dialog, generation](const QJsonObject &values) {
        if (!dialog || dialog->m_defaultsGeneration != generation || !dialog->m_defaultsLoading)
            return;
        const auto merge = values.value(QStringLiteral("merge_trackers"));
        if (merge.isBool()) dialog->m_mergeTrackersDefault = merge;
        auto &ui = *dialog->m_ui;
        using Status = Remote::ServerCapabilities::Status;
        const auto &caps = dialog->m_addCapabilities;
        const auto autoTMM = values.value(QStringLiteral("auto_tmm_enabled"));
        if (caps.addAutoTMM() == Status::Supported)
        {
            if (autoTMM.isBool())
                ui.comboTMM->setCurrentIndex(autoTMM.toBool() ? 1 : 0);
            else
            {
                ui.comboTMM->addItem(dialog->tr("Server default"));
                ui.comboTMM->setCurrentIndex(2);
            }
        }
        // Do not copy the global temp_path into the field: category paths
        // and the selected management mode can change the effective default.
        const auto tempEnabled = values.value(QStringLiteral("temp_path_enabled"));
        if (caps.addDownloadPath() == Status::Supported && tempEnabled.isBool())
        {
            dialog->m_downloadPathChoiceKnown = true;
            ui.groupBoxDownloadPath->setChecked(tempEnabled.toBool());
        }
        const QStringList layouts{QStringLiteral("Original"), QStringLiteral("Subfolder"), QStringLiteral("NoSubfolder")};
        int layout = -1;
        if (caps.addTagsAndContentLayout() == Status::Supported)
            layout = layouts.indexOf(values.value(QStringLiteral("torrent_content_layout")).toString());
        else if (caps.addStartAndLayoutDefaults() == Status::Supported)
        {
            const auto legacyLayout = values.value(QStringLiteral("create_subfolder_enabled"));
            if (legacyLayout.isBool())
                layout = legacyLayout.toBool() ? 0 : 2;
        }
        if (caps.addTagsAndContentLayout() != Status::Unknown)
        {
            if (layout < 0)
            {
                ui.contentLayoutComboBox->addItem(dialog->tr("Server default"));
                layout = 3;
            }
            ui.contentLayoutComboBox->setCurrentIndex(layout);
        }

        if (caps.addQueueTop() == Status::Supported)
        {
            const auto queue = values.value(QStringLiteral("add_to_top_of_queue"));
            if (queue.isBool())
                ui.addToQueueTopCheckBox->setChecked(queue.toBool());
            else
            {
                ui.addToQueueTopCheckBox->setTristate(true);
                ui.addToQueueTopCheckBox->setCheckState(Qt::PartiallyChecked);
            }
        }

        const QString stop = values.value(QStringLiteral("torrent_stop_condition")).toString();
        const bool stopKnown = stop == QLatin1String("None") || stop == QLatin1String("MetadataReceived")
            || stop == QLatin1String("FilesChecked");
        dialog->m_stopConditionSupported = caps.addStopCondition() == Status::Supported;
        const auto start = caps.addStoppedSyntax() == Status::Unsupported
            ? values.value(QStringLiteral("start_paused_enabled"))
            : values.value(QStringLiteral("add_stopped_enabled"));
        bool startKnown = caps.addStartAndLayoutDefaults() == Status::Supported && start.isBool();
        bool stopped = startKnown && start.toBool();
        if (dialog->m_stopConditionSupported)
        {
            if (dialog->m_source == Source::Links)
                ui.stopConditionComboBox->addItem(dialog->tr("Metadata received"), QStringLiteral("MetadataReceived"));
            ui.stopConditionComboBox->addItem(dialog->tr("Files checked"), QStringLiteral("FilesChecked"));
            // Native qBittorrent treats metadata-already-present torrents
            // with a MetadataReceived default as stopped at addition.
            if (stop == QLatin1String("MetadataReceived") && dialog->m_source != Source::Links)
            {
                stopped = true;
                startKnown = true;
            }
            if (stopKnown)
            {
                const int index = ui.stopConditionComboBox->findData(stop);
                ui.stopConditionComboBox->setCurrentIndex(index >= 0 ? index : 0);
                ui.stopConditionComboBox->setToolTip(QString());
            }
            else
            {
                ui.stopConditionComboBox->addItem(dialog->tr("Server default"), QString());
                ui.stopConditionComboBox->setCurrentIndex(ui.stopConditionComboBox->count() - 1);
                ui.stopConditionComboBox->setToolTip(dialog->tr("The server's stop-condition preference could not be read. Leave Server default selected to preserve it."));
            }
        }
        if (caps.addStoppedSyntax() != Status::Unknown)
        {
            if (startKnown)
                ui.startTorrentCheckBox->setChecked(!stopped);
            else
            {
                ui.startTorrentCheckBox->setTristate(true);
                ui.startTorrentCheckBox->setCheckState(Qt::PartiallyChecked);
            }
        }
        dialog->m_defaultsLoading = false;
        ui.buttonBox->button(QDialogButtonBox::Ok)->setToolTip(QString());
        dialog->refreshDefaultControls();
    };
    const auto failed = [finish](const QString &) { finish({}); };
    connect(session, &Remote::RemoteSession::failed, this, failed);
    connect(session, &Remote::RemoteSession::disconnected, this, [finish]() { finish({}); });
    connect(session, &QObject::destroyed, this, [finish]() { finish({}); });
    session->requestPreferences(finish, failed);
    if (m_source == Source::TorrentFile) startFilePreview();
}

void RemoteAddTorrentDialog::setupSource(QString initialLinks)
{
    if (m_source == Source::Links)
    {
        auto *group = new QGroupBox(tr("Torrent link(s)"), m_ui->torrentoptionsFrame);
        group->setObjectName(QStringLiteral("torrentLinksGroup"));
        auto *layout = new QVBoxLayout(group);
        m_linkInput = new QPlainTextEdit(group);
        m_linkInput->setObjectName(QStringLiteral("torrentLinks"));
        m_linkInput->setPlaceholderText(tr("Paste a magnet, HTTP or HTTPS link, one per line"));
        m_linkInput->setPlainText(std::move(initialLinks));
        m_linkInput->setMaximumHeight(100);
        layout->addWidget(m_linkInput);
        m_fetchMetadata = new QPushButton(tr("Retrieve metadata"), group);
        m_fetchMetadata->setObjectName(QStringLiteral("retrieveTorrentMetadata"));
        layout->addWidget(m_fetchMetadata);
        connect(m_fetchMetadata, &QPushButton::clicked, this, [this]() {
            if (m_metadataBusy) { resetLinkPreview(); m_ui->lblMetaLoading->setText(tr("Preview canceled locally; the server may continue retrieving metadata.")); }
            else startLinkPreview();
        });
        connect(m_linkInput, &QPlainTextEdit::textChanged, this, &RemoteAddTorrentDialog::resetLinkPreview);
        m_ui->mainlayout_addui->insertWidget(m_serverSelector ? 1 : 0, group);
        m_ui->labelSizeData->setText(tr("Not available until metadata is downloaded"));
        m_ui->labelDateData->setText(tr("Not available"));
        m_ui->labelInfohash1Data->setText(tr("Not available"));
        m_ui->labelInfohash2Data->setText(tr("Not available"));
        m_ui->labelCommentData->setText(tr(
            "Magnet metadata is retrieved by the remote server after adding."));
        m_ui->lblMetaLoading->setText(tr(
            "File selection is available after adding, in the Content tab."));
        m_ui->contentTreeView->setEnabled(false);
        m_ui->buttonSave->setEnabled(false);
        connect(m_ui->buttonSave, &QPushButton::clicked, this, &RemoteAddTorrentDialog::savePreviewMetadata);
    }
    else if (m_source == Source::TorrentFiles)
    {
        // The content tree and metadata labels describe one torrent only.
        // Don't show a misleading preview of just the first file.
        auto *group = new QGroupBox(
            tr("Selected torrent files (%1)").arg(m_batchFiles.size()),
            m_ui->torrentoptionsFrame);
        group->setObjectName(QStringLiteral("torrentBatchGroup"));
        auto *layout = new QVBoxLayout(group);
        auto *names = new QPlainTextEdit(group);
        names->setObjectName(QStringLiteral("torrentBatchFileList"));
        names->setReadOnly(true);
        names->setMaximumHeight(125);
        QStringList labels;
        for (const auto &file : m_batchFiles)
            labels.append(file.filename);
        names->setPlainText(labels.join(QLatin1Char('\n')));
        layout->addWidget(names);
        m_ui->mainlayout_addui->insertWidget(m_serverSelector ? 1 : 0, group);
        setWindowTitle(tr("Add %1 torrents — %2")
            .arg(m_batchFiles.size()).arg(m_server.name));
        for (auto *label : {
                m_ui->labelSizeData, m_ui->labelDateData,
                m_ui->labelInfohash1Data, m_ui->labelInfohash2Data
             })
            label->setText(tr("Multiple torrents"));
        m_ui->labelCommentData->setText(
            tr("Shared options apply to all selected torrent files."));
        m_ui->lblMetaLoading->setText(tr(
            "Individual torrent files can be managed in the Content tab after adding."));
        m_ui->contentTreeView->setEnabled(false);
        m_ui->buttonSave->setEnabled(false);
    }
    else
    {
        m_ui->lblMetaLoading->clear();
        m_ui->buttonSave->setEnabled(true);
        connect(m_ui->buttonSave, &QPushButton::clicked, this, [this]() {
            const QString filename = QFileDialog::getSaveFileName(
                this, tr("Save .torrent metadata"), m_fileName,
                tr("Torrent files (*.torrent);;All files (*)"));
            if (filename.isEmpty())
                return;
            QSaveFile output(filename);
            if (!output.open(QIODevice::WriteOnly)
                || output.write(m_fileContents) != m_fileContents.size() || !output.commit())
                QMessageBox::warning(this, tr("Save failed"),
                                     tr("Could not write the .torrent metadata."));
        });
        displayMetadata();
    }
    m_ui->progMetaLoading->hide();
}

void RemoteAddTorrentDialog::resetLinkPreview()
{
    if (!m_linkInput) return;
    ++m_metadataGeneration;
    m_metadataBusy = false;
    m_metadataSaveBusy = false;
    m_previewConnectionLost = false;
    m_previewHashes.clear();
    m_fetchMetadata->setText(tr("Retrieve metadata"));
    m_ui->progMetaLoading->hide();
    m_ui->contentTreeView->setTorrentFiles({});
    m_ui->contentTreeView->setEnabled(false);
    m_ui->labelSizeData->setText(tr("Not available"));
    m_ui->labelDateData->setText(tr("Not available"));
    m_ui->labelInfohash1Data->setText(tr("Not available"));
    m_ui->labelInfohash2Data->setText(tr("Not available"));
    m_ui->labelCommentData->setText(tr("Metadata has not been retrieved."));
    m_ui->lblMetaLoading->setText(tr("File selection is available after adding, in the Content tab."));
    setWindowTitle(tr("Add Torrent — %1").arg(m_server.name));
    refreshDefaultControls();
}

void RemoteAddTorrentDialog::savePreviewMetadata()
{
    if (m_source != Source::Links || m_metadataBusy || m_metadataSaveBusy
        || m_previewConnectionLost || m_previewHashes.isEmpty() || !m_sessionForServer)
        return;
    const QPointer<Remote::RemoteSession> session = m_sessionForServer(m_server.id);
    if (!session || !session->isConnected()
        || session->capabilities().status(Remote::ServerCapabilities::Feature::AddMetadataPreview)
            != Remote::ServerCapabilities::Status::Supported)
        return;
    const auto generation = m_metadataGeneration;
    const QPointer<RemoteAddTorrentDialog> dialog(this);
    const auto current = [dialog, session, generation]() {
        return dialog && session && session->isConnected()
            && dialog->m_metadataGeneration == generation
            && dialog->m_sessionForServer(dialog->m_server.id) == session.data()
            && !dialog->m_previewConnectionLost;
    };
    QString name = windowTitle().simplified();
    // Torrent names are untrusted, never interpret them as local paths.
    name.replace(QRegularExpression(QStringLiteral("[<>:\"/\\\\|?*\\p{C}]")), QStringLiteral("_"));
    name = name.left(150);
    while (name.endsWith(QLatin1Char('.')) || name.endsWith(QLatin1Char(' '))) name.chop(1);
    if (name.isEmpty() || name == QLatin1String(".") || name == QLatin1String(".."))
        name = QStringLiteral("metadata");
    if (!name.endsWith(QLatin1String(".torrent"), Qt::CaseInsensitive)) name += QStringLiteral(".torrent");
    QFileDialog picker(this, tr("Save .torrent metadata"), name, tr("Torrent files (*.torrent);;All files (*)"));
    picker.setObjectName(QStringLiteral("saveRetrievedTorrentDialog"));
    picker.setAcceptMode(QFileDialog::AcceptSave);
    picker.setDefaultSuffix(QStringLiteral("torrent"));
    if (picker.exec() != QDialog::Accepted || picker.selectedFiles().isEmpty() || !current())
        return;
    const QString filename = picker.selectedFiles().first();
    m_metadataSaveBusy = true;
    refreshDefaultControls();
    const auto saveGeneration = ++m_metadataSaveGeneration;
    const auto activeSave = [dialog, saveGeneration]() {
        return dialog && dialog->m_metadataSaveBusy && dialog->m_metadataSaveGeneration == saveGeneration;
    };
    const auto wanted = [current, activeSave]() { return current() && activeSave(); };
    const auto finish = [dialog](const QString &message) {
        dialog->m_metadataSaveBusy = false;
        dialog->m_ui->lblMetaLoading->setText(message.toHtmlEscaped());
        dialog->refreshDefaultControls();
    };
    session->saveTorrentMetadata(m_previewHashes, [wanted, finish, filename](const QByteArray &bytes) {
        if (!wanted()) return;
        QSaveFile output(filename);
        if (!output.open(QIODevice::WriteOnly) || output.write(bytes) != bytes.size() || !output.commit())
            finish(tr("Could not write the .torrent metadata locally."));
        else
            finish(tr("Torrent metadata saved locally. No torrent was added."));
    }, [wanted, finish](const QString &reason) {
        if (wanted()) finish(tr("Could not save torrent metadata: %1").arg(reason));
    }, wanted);
    QTimer::singleShot(30000, this, [activeSave, finish]() {
        if (activeSave()) finish(tr("Saving metadata timed out. Try retrieving metadata again."));
    });
}

void RemoteAddTorrentDialog::finishLinkPreview(const QString &message)
{
    ++m_metadataGeneration;
    m_metadataBusy = false;
    m_fetchMetadata->setText(tr("Retrieve metadata"));
    m_ui->progMetaLoading->hide();
    m_ui->lblMetaLoading->setText(message.toHtmlEscaped());
    refreshDefaultControls();
}

void RemoteAddTorrentDialog::startLinkPreview()
{
    resetLinkPreview();
    const auto sources = links().trimmed().split(QLatin1Char('\n'), Qt::SkipEmptyParts);
    QPointer<Remote::RemoteSession> session = m_sessionForServer ? m_sessionForServer(m_server.id) : nullptr;
    if (!session || !session->isConnected() || sources.size() != 1
        || !validLink(sources.first().trimmed())
        || session->capabilities().status(Remote::ServerCapabilities::Feature::AddMetadataPreview)
            != Remote::ServerCapabilities::Status::Supported)
        return;
    m_metadataBusy = true;
    const auto generation = m_metadataGeneration;
    // A reconnect may destroy the server-side cache. Never submit stale edits.
    connect(session.data(), &Remote::RemoteSession::connected, this, [this, session]() {
        if (m_sessionForServer && m_sessionForServer(m_server.id) == session.data())
            refreshDefaultControls();
    });
    const auto lost = [this, session, generation]() {
        if (!m_sessionForServer || m_sessionForServer(m_server.id) != session.data()
            || (m_metadataGeneration != generation && m_metadataGeneration != generation + 1)) return;
        if (!m_metadataBusy && !m_ui->contentTreeView->prioritiesEditable()) return;
        resetLinkPreview();
        m_previewConnectionLost = true;
        m_ui->lblMetaLoading->setText(tr("Server disconnected. Retrieve metadata again, or edit the link to continue without preview."));
        refreshDefaultControls();
    };
    connect(session.data(), &Remote::RemoteSession::disconnected, this, lost);
    connect(session.data(), &Remote::RemoteSession::failed, this, lost);
    m_fetchMetadata->setText(tr("Cancel retrieval"));
    m_ui->progMetaLoading->setRange(0, 0);
    m_ui->progMetaLoading->show();
    m_ui->lblMetaLoading->setText(tr("Retrieving metadata on the selected server…"));
    refreshDefaultControls();
    QTimer::singleShot(120000, this, [this, generation]() {
        if (m_metadataBusy && m_metadataGeneration == generation)
            finishLinkPreview(tr("Metadata preview timed out. The server may continue retrieval."));
    });
    pollLinkPreview(generation, session, sources.first().trimmed());
}

void RemoteAddTorrentDialog::pollLinkPreview(quint64 generation,
    QPointer<Remote::RemoteSession> session, const QString &source)
{
    if (!m_metadataBusy || m_metadataGeneration != generation) return;
    if (!session || !session->isConnected() || !m_sessionForServer
        || m_sessionForServer(m_server.id) != session.data())
    {
        finishLinkPreview(tr("The originating server is no longer connected."));
        return;
    }
    const QPointer<RemoteAddTorrentDialog> dialog(this);
    const auto wanted = [dialog, generation, session]() {
        return dialog && session && session->isConnected() && dialog->m_metadataBusy
            && dialog->m_metadataGeneration == generation;
    };
    session->fetchTorrentMetadata(source, [dialog, generation, session, source, wanted](const QJsonObject &data, bool pending) {
        if (!wanted()) return;
        if (pending)
        {
            QTimer::singleShot(2000, dialog.data(), [dialog, generation, session, source]() {
                if (dialog) dialog->pollLinkPreview(generation, session, source);
            });
            return;
        }
        if (!dialog->showServerMetadata(data, false))
            dialog->finishLinkPreview(dialog->tr("The server returned incomplete or invalid file metadata."));
        else
            dialog->finishLinkPreview(dialog->tr("Metadata retrieved. Select files and priorities before adding."));
    }, [dialog, wanted](const QString &reason) {
        if (wanted()) dialog->finishLinkPreview(reason);
    }, wanted);
}

bool RemoteAddTorrentDialog::showServerMetadata(const QJsonObject &data, bool localFile)
{
    const auto info = data.value(QStringLiteral("info")).toObject();
    const auto entries = info.value(QStringLiteral("files")).toArray();
    const auto name = info.value(QStringLiteral("name")).toString();
    const auto total = info.value(QStringLiteral("length")).toInteger(-1);
    QList<Remote::TorrentMetadataFile> files;
    QList<int> priorities;
    qint64 sum = 0;
    bool valid = !name.isEmpty() && !entries.isEmpty() && entries.size() <= 100000 && total >= 0;
    for (const auto &entry : entries)
    {
        const auto file = entry.toObject();
        const auto path = file.value(QStringLiteral("path")).toString();
        const auto size = file.value(QStringLiteral("length")).toInteger(-1);
        const auto priorityValue = file.value(QStringLiteral("priority"));
        const int priority = priorityValue.isUndefined() ? 1 : priorityValue.toInt(-1);
        if (path.split(QLatin1Char('/'), Qt::SkipEmptyParts).isEmpty() || size < 0
            || (priority != 0 && priority != 1 && priority != 6 && priority != 7)
            || size > std::numeric_limits<qint64>::max() - sum)
        { valid = false; break; }
        files.append({path, size});
        priorities.append(priority);
        sum += size;
    }
    if (!valid || sum != total) return false;
    if (localFile)
    {
        const QString v1 = data.value(QStringLiteral("infohash_v1")).toString().toLower();
        const QString v2 = data.value(QStringLiteral("infohash_v2")).toString().toLower();
        if ((v1.isEmpty() && v2.isEmpty())
            || (!v1.isEmpty() && v1 != m_metadata.infoHashV1)
            || (!v2.isEmpty() && v2 != m_metadata.infoHashV2))
            return false;
        m_cachedFileHash = v2.isEmpty() ? v1 : v2;
    }
    auto &ui = *m_ui;
    ui.labelSizeData->setText(displaySize(total));
    const auto created = data.value(QStringLiteral("creation_date")).toInteger(-1);
    ui.labelDateData->setText(created > 0 ? QLocale().toString(QDateTime::fromSecsSinceEpoch(created).toLocalTime(), QLocale::ShortFormat)
        : tr("Not available"));
    ui.labelInfohash1Data->setText(data.value(QStringLiteral("infohash_v1")).toString().toHtmlEscaped());
    ui.labelInfohash2Data->setText(data.value(QStringLiteral("infohash_v2")).toString().toHtmlEscaped());
    ui.labelCommentData->setText(data.value(QStringLiteral("comment")).toString().toHtmlEscaped());
    m_previewHashes.clear();
    for (const auto &key : {QStringLiteral("infohash_v1"), QStringLiteral("infohash_v2")})
    {
        const auto hash = data.value(key).toString();
        if (!hash.isEmpty()) m_previewHashes.append(hash);
    }
    ui.contentTreeView->setTorrentFiles(files, priorities);
    ui.contentTreeView->setEnabled(true);
    setWindowTitle(name);
    return true;
}

void RemoteAddTorrentDialog::startFilePreview()
{
    auto *session = m_sessionForServer ? m_sessionForServer(m_server.id) : nullptr;
    if (!session || !session->isConnected()
        || session->capabilities().status(Remote::ServerCapabilities::Feature::AddMetadataPreview)
            != Remote::ServerCapabilities::Status::Supported
        || (m_metadata.infoHashV1.isEmpty() && m_metadata.infoHashV2.isEmpty()))
        return;
    const auto generation = ++m_metadataGeneration;
    m_metadataBusy = true;
    m_previewConnectionLost = false;
    m_cachedFileHash.clear();
    m_ui->progMetaLoading->setRange(0, 0);
    m_ui->progMetaLoading->show();
    m_ui->lblMetaLoading->setText(tr("Preparing file selection on the selected server…"));
    refreshDefaultControls();
    const QPointer<RemoteAddTorrentDialog> dialog(this);
    const QPointer<Remote::RemoteSession> origin(session);
    const auto wanted = [dialog, origin, generation]() {
        return dialog && origin && origin->isConnected() && dialog->m_metadataBusy
            && dialog->m_metadataGeneration == generation
            && dialog->m_sessionForServer(dialog->m_server.id) == origin.data();
    };
    const auto complete = [this](bool success) {
        m_metadataBusy = false;
        m_ui->progMetaLoading->hide();
        m_ui->lblMetaLoading->setText(success ? tr("Select files and priorities before adding.")
            : tr("Server metadata parsing failed. File priorities can be changed after adding."));
        refreshDefaultControls();
    };
    const auto lost = [this, generation]() {
        if (m_metadataGeneration != generation) return;
        const bool edited = !m_ui->contentTreeView->editedPriorities().isEmpty();
        ++m_metadataGeneration;
        m_metadataBusy = false;
        m_cachedFileHash.clear();
        m_previewConnectionLost = edited;
        m_ui->progMetaLoading->hide();
        displayMetadata();
        m_ui->lblMetaLoading->setText(edited
            ? tr("Connection lost. Reopen the dialog to select files again; nothing was added.")
            : tr("Connection lost. File selection is unavailable."));
        refreshDefaultControls();
    };
    connect(session, &Remote::RemoteSession::disconnected, this, lost);
    connect(session, &Remote::RemoteSession::failed, this, lost);
    connect(session, &QObject::destroyed, this, lost);
    QTimer::singleShot(30000, this, [this, generation, complete]() {
        if (m_metadataGeneration == generation && m_metadataBusy)
        {
            ++m_metadataGeneration;
            complete(false);
        }
    });
    session->parseTorrentMetadata(m_fileContents, [dialog, wanted, complete](const QJsonArray &data) {
        if (!wanted()) return;
        complete(data.size() == 1 && dialog->showServerMetadata(data.first().toObject(), true));
    }, [wanted, complete](const QString &) {
        if (wanted()) complete(false);
    }, wanted);
}

void RemoteAddTorrentDialog::displayMetadata()
{
    QString error;
    if (!Remote::TorrentMetadataReader::read(m_fileContents, m_metadata, &error))
    {
        m_ui->labelSizeData->setText(tr("Unavailable"));
        m_ui->labelDateData->setText(tr("Unavailable"));
        m_ui->lblMetaLoading->setText(tr(
            "Could not preview metadata; the server will validate the file."));
        m_ui->contentTreeView->setEnabled(false);
        return;
    }

    m_ui->labelSizeData->setText(displaySize(m_metadata.totalSize));
    m_ui->labelDateData->setText(m_metadata.created.isValid()
        ? QLocale().toString(m_metadata.created.toLocalTime(), QLocale::ShortFormat)
        : tr("Not available"));
    m_ui->labelInfohash1Data->setText(
        m_metadata.infoHashV1.isEmpty() ? tr("Not applicable") : m_metadata.infoHashV1);
    m_ui->labelInfohash2Data->setText(
        m_metadata.infoHashV2.isEmpty() ? tr("Not applicable") : m_metadata.infoHashV2);
    m_ui->labelCommentData->setText(m_metadata.comment.toHtmlEscaped());

    // The remote content adapter uses the same QTreeView + model structure
    // as native qBittorrent, including folder/file icons and check states.
    m_ui->contentTreeView->setTorrentFiles(m_metadata.files);
    m_ui->contentTreeView->setEnabled(true);
    m_ui->lblMetaLoading->setText(tr("File priorities can be changed after adding."));
    setWindowTitle(m_metadata.name);
}

QString RemoteAddTorrentDialog::savedPathKey() const
{
    const QString hash = QString::fromLatin1(QCryptographicHash::hash(
        m_server.id.toUtf8(), QCryptographicHash::Sha256).toHex());
    return QStringLiteral("AddTorrent/LastRemoteSavePath/") + hash;
}

QString RemoteAddTorrentDialog::pathHistoryKey(bool incomplete) const
{
    return QStringLiteral("AddTorrent/RemotePathHistory/")
        + savedPathKey().section(QLatin1Char('/'), -1)
        + (incomplete ? QStringLiteral("/Incomplete") : QStringLiteral("/Save"));
}

void RemoteAddTorrentDialog::restoreRememberedSavePath()
{
    const QString remembered = m_settings.value(savedPathKey()).toString();
    m_ui->savePath->setEditText(remembered);
    // The persisted value is already a remote path, not a local mount.
    m_ui->savePath->setProperty("explicitRemotePath",
        remembered.isEmpty() ? QVariant() : QVariant(remembered));
    m_ui->checkBoxRememberLastSavePath->setChecked(!remembered.isEmpty());
}

void RemoteAddTorrentDialog::populatePathChoices()
{
    const int length = qBound(0, m_settings.value(QStringLiteral("Preferences/Advanced/SavePathHistoryLength"), 8).toInt(), 99);
    const auto fill = [&](RemoteFileSystemPathComboEdit *combo, bool incomplete) {
        combo->setProperty("explicitRemotePath", QVariant());
        combo->comboBox()->clear();
        QStringList paths = m_settings.value(pathHistoryKey(incomplete)).toStringList().mid(0, length);
        for (const auto &entry : m_pathStore.mappings(m_server.id))
            if (!paths.contains(entry.remoteRoot)) paths.append(entry.remoteRoot);
        for (const auto &path : paths) combo->addItem(path);
        combo->setCurrentIndex(-1);
        combo->setEditText(QString());
    };
    fill(m_ui->savePath, false);
    fill(m_ui->downloadPath, true);
}

void RemoteAddTorrentDialog::rememberPath(const QString &path, bool incomplete)
{
    const int length = qBound(0, m_settings.value(QStringLiteral("Preferences/Advanced/SavePathHistoryLength"), 8).toInt(), 99);
    const QString key = pathHistoryKey(incomplete);
    if (length == 0) { m_settings.remove(key); return; }
    if (path.isEmpty()) return;
    QStringList history = m_settings.value(key).toStringList();
    history.removeAll(path);
    history.prepend(path);
    m_settings.setValue(key, history.mid(0, length));
}

void RemoteAddTorrentDialog::configurePathBrowsing()
{
    for (auto *target : {m_ui->savePath, m_ui->downloadPath})
    {
        target->configureFilesystemBrowse(m_settings, m_server.id, [this, target] {
            const auto entries = m_pathStore.mappings(m_server.id);
            const auto *session = m_sessionForServer ? m_sessionForServer(m_server.id) : nullptr;
            const QString mapped = Remote::PathMappingStore::toLocal(resolveServerPath(target), entries);
            return RemoteFileSystemPathComboEdit::BrowseAvailability{
                session && session->supportsDirectoryListing(), !entries.isEmpty(),
                !mapped.isEmpty() && QFileInfo(mapped).isDir()};
        });
    }
}

void RemoteAddTorrentDialog::browseMappedPath(RemoteFileSystemPathComboEdit *target,
    RemoteFileSystemPathComboEdit::BrowseMode mode)
{
    using BrowseMode = RemoteFileSystemPathComboEdit::BrowseMode;
    m_ui->savePath->refreshFilesystemBrowse();
    m_ui->downloadPath->refreshFilesystemBrowse();
    const auto entries = m_pathStore.mappings(m_server.id);
    const QPointer<Remote::RemoteSession> session(m_sessionForServer ? m_sessionForServer(m_server.id) : nullptr);
    const QString current = resolveServerPath(target);
    const QString mapped = Remote::PathMappingStore::toLocal(current, entries);
    if (mode == BrowseMode::OpenMapped)
    {
        if (!mapped.isEmpty() && QFileInfo(mapped).isDir()
            && !QDesktopServices::openUrl(QUrl::fromLocalFile(mapped)))
            QMessageBox::warning(this, tr("Cannot open directory"), tr("The desktop could not open the mapped directory."));
        return;
    }
    QString remote;
    if (mode == BrowseMode::Remote)
    {
        if (!session || !session->supportsDirectoryListing()) return;
        RemoteFileDialog dialog(session.data(), m_server.name, m_server.id, m_settings,
            current, RemoteFileDialog::Mode::Directory, this);
        if (dialog.exec() != QDialog::Accepted) return;
        remote = dialog.selectedPath();
    }
    else if (mode == BrowseMode::Mounted)
    {
        if (entries.isEmpty()) return;
        const QString local = QFileDialog::getExistingDirectory(
            this, tr("Choose mapped local NAS directory"),
            !mapped.isEmpty() && QFileInfo(mapped).isDir() ? mapped : entries.constFirst().localRoot);
        if (local.isEmpty()) return;
        remote = Remote::PathMappingStore::toRemote(local, entries);
        if (remote.isEmpty())
        {
            QMessageBox::warning(this, tr("Unmapped local directory"),
                tr("The chosen directory is not covered by a mapping for %1. No save path has been changed.").arg(m_server.name));
            return;
        }
    }
    else return;
    // An API-selected or translated path is already remote; do not map it
    // a second time even if a local mount happens to share the same prefix.
    target->setEditText(remote);
    target->setProperty("explicitRemotePath", remote);
}

bool RemoteAddTorrentDialog::setLocalSaveDirectory(const QString &local)
{
    const QString path = Remote::PathMappingStore::toRemote(
        local, m_pathStore.mappings(m_server.id));
    if (path.isEmpty()) return false;
    m_ui->savePath->setEditText(path);
    m_ui->savePath->setProperty("explicitRemotePath", path);
    return true;
}

bool RemoteAddTorrentDialog::setLocalIncompleteDirectory(const QString &local)
{
    if (m_addCapabilities.addDownloadPath() != Remote::ServerCapabilities::Status::Supported)
        return false;
    const QString path = Remote::PathMappingStore::toRemote(
        local, m_pathStore.mappings(m_server.id));
    if (path.isEmpty()) return false;
    m_ui->groupBoxDownloadPath->setChecked(true);
    m_ui->downloadPath->setEditText(path);
    m_ui->downloadPath->setProperty("explicitRemotePath", path);
    return true;
}

QString RemoteAddTorrentDialog::resolveServerPath(const RemoteFileSystemPathComboEdit *combo) const
{
    const QString value = combo->currentText().trimmed();
    if (combo->property("explicitRemotePath").toString() == value)
        return value;
    if (value.isEmpty())
        return {};
    const QString mapped = Remote::PathMappingStore::toRemote(
        value, m_pathStore.mappings(m_server.id));
    return mapped.isEmpty() ? value : mapped;
}

bool RemoteAddTorrentDialog::validateServerPath(RemoteFileSystemPathComboEdit *combo, QString *resolved,
                                                QString *error) const
{
    *resolved = resolveServerPath(combo);
    if (resolved->isEmpty()) return true;
    if (!RemoteFileDialog::isAbsoluteServerPath(*resolved))
    {
        if (error)
            *error = tr("Enter an absolute server path on %1, or use Browse.").arg(m_server.name);
        return false;
    }
    return true;
}

Remote::AddTorrentOptions RemoteAddTorrentDialog::options() const
{
    Remote::AddTorrentOptions result;
    result.autoTMM = m_ui->comboTMM->isEnabled() && m_ui->comboTMM->currentIndex() == 1;
    result.preserveAutoTMMDefault = m_ui->comboTMM->currentIndex() == 2;
    if (!result.autoTMM && !result.preserveAutoTMMDefault)
    {
        result.savePath = resolveServerPath(m_ui->savePath);
        result.useDownloadPath = m_ui->groupBoxDownloadPath->isEnabled()
            && m_ui->groupBoxDownloadPath->isChecked();
        if (result.useDownloadPath)
            result.downloadPath = resolveServerPath(m_ui->downloadPath);
        else if (m_ui->groupBoxDownloadPath->isEnabled() && m_downloadPathChoiceKnown)
            result.disableDownloadPath = true;
    }
    result.category = m_ui->categoryComboBox->currentText();
    if (m_ui->tagsLineEdit->isEnabled())
        result.tags = m_ui->tagsLineEdit->text().trimmed();
    result.preserveStoppedDefault = m_ui->startTorrentCheckBox->checkState() == Qt::PartiallyChecked;
    result.stopped = m_ui->startTorrentCheckBox->isEnabled()
        && m_ui->startTorrentCheckBox->checkState() == Qt::Unchecked;
    result.preserveQueueTopDefault = m_ui->addToQueueTopCheckBox->checkState() == Qt::PartiallyChecked;
    result.queueTop = m_ui->addToQueueTopCheckBox->isEnabled()
        && m_ui->addToQueueTopCheckBox->checkState() == Qt::Checked;
    if (m_stopConditionSupported)
        result.stopCondition = m_ui->stopConditionComboBox->currentData().toString();
    result.seedMode = m_ui->seedModeCheckBox->isEnabled() && m_ui->seedModeCheckBox->isChecked();
    result.sequential = m_ui->sequentialCheckBox->isChecked();
    result.firstLastPiece = m_ui->firstLastCheckBox->isChecked();
    const QStringList layouts {
        QStringLiteral("Original"),
        QStringLiteral("Subfolder"),
        QStringLiteral("NoSubfolder")
    };
    // Index 3 is the explicit server-default choice when layout is unreadable.
    result.contentLayout = layouts.value(m_ui->contentLayoutComboBox->currentIndex());
    if (m_source != Source::TorrentFiles)
        result.filePriorities = m_ui->contentTreeView->editedPriorities();
    if (m_source == Source::TorrentFile && !result.filePriorities.isEmpty())
        result.cachedFileHash = m_cachedFileHash;
    return result;
}

bool RemoteAddTorrentDialog::keepOriginalTorrentFiles() const
{
    return m_ui->doNotDeleteTorrentCheckBox->isChecked();
}

QString RemoteAddTorrentDialog::links() const
{
    return m_linkInput ? m_linkInput->toPlainText().trimmed() : QString();
}

void RemoteAddTorrentDialog::accept()
{
    if (m_defaultsLoading || m_metadataBusy || m_metadataSaveBusy || m_previewConnectionLost)
        return;
    // A connection can disappear while this modal dialog is open; never
    // silently fall back to whichever main-window tab is selected now.
    if (m_serverIsConnected && !m_serverIsConnected(m_server.id))
    {
        QMessageBox::warning(this, tr("Server disconnected"),
                             tr("%1 is no longer connected. Select a connected "
                                "server or reconnect before adding this torrent.")
                                 .arg(m_server.name));
        return;
    }

    if (m_source == Source::Links)
    {
        QStringList urls;
        for (const QString &line : links().split(QLatin1Char('\n')))
        {
            if (line.trimmed().isEmpty()) continue;
            if (!validLink(line.trimmed()))
            {
                QMessageBox::warning(this, tr("Invalid torrent link"),
                    tr("Provide valid magnet, HTTP or HTTPS URLs."));
                return;
            }
            urls.append(line.trimmed());
        }
        if (urls.isEmpty())
        {
            QMessageBox::warning(this, tr("No torrent links"),
                                 tr("Enter at least one torrent link."));
            return;
        }
    }
    else if (m_source == Source::TorrentFiles && m_batchFiles.size() < 2)
    {
        QMessageBox::warning(this, tr("Invalid torrent files"),
                             tr("Select at least two .torrent files for a batch."));
        return;
    }
    else if (m_source == Source::TorrentFile
             && (m_fileContents.isEmpty() || m_fileContents.size() > 32 * 1024 * 1024))
    {
        QMessageBox::warning(this, tr("Invalid torrent file"),
                             tr("The selected torrent metadata is empty or exceeds 32 MiB."));
        return;
    }

    if (m_ui->comboTMM->currentIndex() == 0)
    {
        QString path, error;
        if (!validateServerPath(m_ui->savePath, &path, &error))
        {
            QMessageBox::warning(this, tr("Invalid remote destination"), error);
            return;
        }
        if (m_ui->groupBoxDownloadPath->isEnabled() && m_ui->groupBoxDownloadPath->isChecked())
        {
            // An empty field is meaningful: use the daemon-resolved default.
            if (!validateServerPath(m_ui->downloadPath, &path, &error))
            {
                QMessageBox::warning(this, tr("Invalid remote incomplete path"), error);
                return;
            }
        }
    }

    if (m_ui->comboTMM->currentIndex() == 0)
    {
        // Unchecking Remember must clear any previously stored path;
        // otherwise a later dialog silently prefills an obsolete destination.
        const QString remote = resolveServerPath(m_ui->savePath);
        rememberPath(remote, false);
        if (m_ui->groupBoxDownloadPath->isEnabled() && m_ui->groupBoxDownloadPath->isChecked())
            rememberPath(resolveServerPath(m_ui->downloadPath), true);
        if (!m_ui->checkBoxRememberLastSavePath->isChecked() || remote.isEmpty())
            m_settings.remove(savedPathKey());
        else
            m_settings.setValue(savedPathKey(), remote);
    }
    if (m_ui->checkBoxNeverShow->isChecked())
        m_settings.setValue(QStringLiteral("Preferences/Downloads/ShowAdditionDialog"), false);
    QDialog::accept();
}

void RemoteAddTorrentDialog::showEvent(QShowEvent *event)
{
    QDialog::showEvent(event);
    if (m_settings.value(QStringLiteral("Preferences/Downloads/AdditionDialogFront"), true).toBool())
    {
        activateWindow();
        raise();
    }
}

void RemoteAddTorrentDialog::done(int result)
{
    ++m_metadataGeneration;
    m_metadataBusy = false;
    m_metadataSaveBusy = false;
    m_settings.setValue(QStringLiteral("Layout/Dialogs/AddTorrent/Splitter"),
                        m_ui->splitter->saveState());
    m_settings.setValue(QStringLiteral("Layout/Dialogs/AddTorrent/SplitterVersion"), 2);
    QDialog::done(result);
}

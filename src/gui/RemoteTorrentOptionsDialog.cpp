// SPDX-License-Identifier: GPL-3.0-or-later
#include "gui/RemoteTorrentOptionsDialog.h"
#include "api/ServerPath.h"

#include "api/RemoteSession.h"
#include "gui/RemoteFileSystemPathComboEdit.h"
#include "gui/RemoteTorrentShareLimitsWidget.h"
#include "ui_remotetorrentoptionsdialog.h"

#include <QCheckBox>
#include <QComboBox>
#include <QDialogButtonBox>
#include <QFileDialog>
#include <QJsonValue>
#include <QLineEdit>
#include <QMessageBox>
#include <QSlider>
#include <QSpinBox>
#include <algorithm>
#include <cmath>
#include <utility>

RemoteTorrentOptionsDialog::RemoteTorrentOptionsDialog(
    Remote::RemoteSession *session, QVector<QPair<QString, QJsonObject>> torrents,
    QStringList categories, QList<Remote::PathMapping> mappings,
    std::function<bool()> selectionStillValid, QWidget *parent)
    : QDialog(parent), m_ui(std::make_unique<Ui::TorrentOptionsDialog>())
    , m_session(session), m_torrents(std::move(torrents))
    , m_categories(std::move(categories)), m_mappings(std::move(mappings))
    , m_selectionStillValid(std::move(selectionStillValid))
{
    m_ui->setupUi(this); // Native upstream layout, minus unsupported DHT/PeX/LSD.
    setObjectName(QStringLiteral("remoteTorrentOptionsDialog"));
    connect(m_ui->buttonBox, &QDialogButtonBox::accepted,
        this, &RemoteTorrentOptionsDialog::accept);
    connect(m_ui->buttonBox, &QDialogButtonBox::rejected, this, &QDialog::reject);
    if (m_torrents.isEmpty())
        return;

    const QJsonObject first = m_torrents.first().second;
    const auto allSame = [this, first](const QString &key) {
        return std::all_of(m_torrents.cbegin(), m_torrents.cend(),
            [first, key](const auto &torrent) {
                return torrent.second.value(key) == first.value(key);
            });
    };
    const auto check = [this, &first, &allSame](
        QCheckBox *widget, const QString &source, const QString &touch) {
        const bool known = std::all_of(m_torrents.cbegin(), m_torrents.cend(),
            [&source](const auto &torrent) { return torrent.second.value(source).isBool(); });
        if (known && allSame(source))
            widget->setChecked(first.value(source).toBool());
        else
        {
            widget->setTristate(true);
            widget->setCheckState(Qt::PartiallyChecked);
        }
        widget->setEnabled(known);
        if (!known)
            widget->setToolTip(tr("The server did not provide this setting for every selected torrent."));
        connect(widget, &QCheckBox::clicked, this,
            [this, touch, widget](bool) { if (widget->isEnabled()) m_touched.insert(touch); });
    };
    check(m_ui->checkAutoTMM, QStringLiteral("auto_tmm"), QStringLiteral("auto"));
    check(m_ui->checkSequential, QStringLiteral("seq_dl"), QStringLiteral("seq"));
    check(m_ui->checkFirstLastPieces, QStringLiteral("f_l_piece_prio"),
          QStringLiteral("firstlast"));

    if (allSame(QStringLiteral("save_path")))
        m_ui->savePath->setEditText(first.value(QStringLiteral("save_path")).toString());
    if (allSame(QStringLiteral("download_path")))
        m_ui->downloadPath->setEditText(first.value(QStringLiteral("download_path")).toString());
    const bool usesDownloadPath = !first.value(QStringLiteral("download_path")).toString().isEmpty();
    if (allSame(QStringLiteral("download_path")))
        m_ui->checkUseDownloadPath->setChecked(usesDownloadPath);
    else
    {
        m_ui->checkUseDownloadPath->setTristate(true);
        m_ui->checkUseDownloadPath->setCheckState(Qt::PartiallyChecked);
    }
    m_ui->savePath->setToolTip(tr("Path on the remote server"));
    m_ui->downloadPath->setToolTip(tr("Incomplete-torrent path on the remote server"));
    for (const Remote::PathMapping &mapping : std::as_const(m_mappings))
    {
        m_ui->savePath->addItem(mapping.remoteRoot);
        m_ui->downloadPath->addItem(mapping.remoteRoot);
    }
    connect(m_ui->savePath->lineEdit(), &QLineEdit::textEdited, this,
        [this](const QString &) { m_touched.insert(QStringLiteral("save")); });
    connect(m_ui->downloadPath->lineEdit(), &QLineEdit::textEdited, this,
        [this](const QString &) { m_touched.insert(QStringLiteral("download")); });
    const auto browse = [this](RemoteFileSystemPathComboEdit *widget, const QString &touch) {
        if (m_mappings.isEmpty())
        {
            QMessageBox::information(this, tr("No path mappings"),
                tr("Enter a server path, or configure local NAS mappings in Preferences."));
            return;
        }
        const QString local = QFileDialog::getExistingDirectory(this,
            tr("Choose mapped local NAS directory"), m_mappings.first().localRoot);
        if (local.isEmpty())
            return;
        const QString path = Remote::PathMappingStore::toRemote(local, m_mappings);
        if (path.isEmpty())
        {
            QMessageBox::warning(this, tr("Unmapped directory"),
                tr("The selected folder is not mapped to the remote server."));
            return;
        }
        widget->setEditText(path);
        m_touched.insert(touch);
    };
    connect(m_ui->savePath, &RemoteFileSystemPathComboEdit::browseRequested, this,
        [this, browse]() { browse(m_ui->savePath, QStringLiteral("save")); });
    connect(m_ui->downloadPath, &RemoteFileSystemPathComboEdit::browseRequested, this,
        [this, browse]() { browse(m_ui->downloadPath, QStringLiteral("download")); });
    using Caps = Remote::ServerCapabilities;
    const bool pathsSupported = m_session && m_session->capabilities().status(Caps::Feature::TorrentPaths) == Caps::Status::Supported;
    const bool pathsEditable = pathsSupported && m_ui->checkAutoTMM->isEnabled();
    connect(m_ui->checkUseDownloadPath, &QCheckBox::clicked, this,
        [this, pathsSupported](bool enabled) {
            m_touched.insert(QStringLiteral("downloadEnable"));
            m_ui->downloadPath->setEnabled(pathsSupported && enabled && !m_ui->checkAutoTMM->isChecked());
        });
    connect(m_ui->checkAutoTMM, &QCheckBox::clicked, this, [this, pathsSupported](bool enabled) {
        m_ui->savePath->setEnabled(pathsSupported && !enabled);
        m_ui->checkUseDownloadPath->setEnabled(pathsSupported && !enabled);
        m_ui->downloadPath->setEnabled(pathsSupported && !enabled
            && m_ui->checkUseDownloadPath->isChecked());
    });
    const bool automatic = m_ui->checkAutoTMM->isChecked();
    m_ui->savePath->setEnabled(pathsEditable && !automatic);
    m_ui->checkUseDownloadPath->setEnabled(pathsEditable && !automatic);
    m_ui->downloadPath->setEnabled(pathsEditable && !automatic && usesDownloadPath);
    if (!pathsEditable && m_session)
    {
        const QString reason = !pathsSupported
            ? m_session->capabilities().unavailableReason(Caps::Feature::TorrentPaths)
            : tr("The server did not provide the automatic management setting for every selected torrent.");
        m_ui->savePath->setToolTip(reason);
        m_ui->checkUseDownloadPath->setToolTip(reason);
        m_ui->downloadPath->setToolTip(reason);
    }

    m_ui->comboCategory->addItem(QString());
    for (const QString &category : std::as_const(m_categories))
        m_ui->comboCategory->addItem(category);
    if (allSame(QStringLiteral("category")))
        m_ui->comboCategory->setCurrentText(first.value(QStringLiteral("category")).toString());
    else
    {
        m_ui->comboCategory->setCurrentIndex(-1);
        m_ui->comboCategory->lineEdit()->setPlaceholderText(tr("Mixed categories"));
    }
    connect(m_ui->comboCategory, QOverload<int>::of(&QComboBox::activated), this,
        [this](int) { m_touched.insert(QStringLiteral("category")); });
    connect(m_ui->comboCategory->lineEdit(), &QLineEdit::textEdited, this,
        [this](const QString &) { m_touched.insert(QStringLiteral("category")); });

    const auto speed = [this, &first, &allSame](QSpinBox *spin, QSlider *slider,
                                                const QString &key, const QString &touch) {
        const bool known = std::all_of(m_torrents.cbegin(), m_torrents.cend(),
            [&key, spin](const auto &torrent) {
                const auto raw = torrent.second.value(key);
                if (!raw.isDouble()) return false;
                const double n = raw.toDouble();
                return std::isfinite(n) && n == std::floor(n) && n >= -1
                    && n <= spin->maximum() * 1024.0;
            });
        if (!known)
        {
            // Missing, malformed or unrepresentable is not unlimited.
            spin->setMinimum(-1);
            spin->setSpecialValueText(tr("Unavailable"));
            spin->setValue(-1);
            spin->setEnabled(false);
            slider->setEnabled(false);
            const QString reason = tr("The server did not provide a usable rate limit for every selected torrent.");
            spin->setToolTip(reason);
            slider->setToolTip(reason);
            return;
        }
        const auto raw = first.value(key).toDouble();
        // Round positive sub-KiB rates up, never to the unlimited sentinel.
        // Untouched values are never submitted back to the server.
        const int initial = raw <= 0 ? 0 : static_cast<int>(std::ceil(raw / 1024.0));
        spin->setValue(initial);
        slider->setMaximum(qMax(10000, initial));
        slider->setValue(initial);
        if (!allSame(key))
        {
            spin->setMinimum(-1);
            spin->setSpecialValueText(QStringLiteral("≠"));
            spin->setValue(-1);
        }
        else if (raw > 0 && raw != initial * 1024.0)
        {
            const QString reason = tr("Current server limit: %1 B/s. Editing uses whole KiB/s.").arg(static_cast<qint64>(raw));
            spin->setToolTip(reason);
            slider->setToolTip(reason);
        }
        connect(spin, QOverload<int>::of(&QSpinBox::valueChanged), this,
            [this, touch, spin](int) { if (spin->isEnabled()) m_touched.insert(touch); });
        connect(spin, QOverload<int>::of(&QSpinBox::valueChanged), slider,
            [slider](int value) {
                if (value > slider->maximum()) slider->setMaximum(value);
                slider->setValue(value);
            });
        connect(slider, &QSlider::valueChanged, spin, &QSpinBox::setValue);
    };
    speed(m_ui->spinUploadLimit, m_ui->sliderUploadLimit, QStringLiteral("up_limit"),
          QStringLiteral("up"));
    speed(m_ui->spinDownloadLimit, m_ui->sliderDownloadLimit, QStringLiteral("dl_limit"),
          QStringLiteral("down"));

    // A share-limit write replaces all fields required by this server's
    // contract. Never fabricate missing configured values or copy effective
    // max_ratio into ratio_limit. Validate every selected torrent independently.
    QStringList supported;
    if (m_session && std::all_of(m_torrents.cbegin(), m_torrents.cend(),
        [this](const auto &torrent) {
            return m_session->capabilities().validTorrentShareLimits(torrent.second);
        }))
        supported = m_session->capabilities().torrentShareLimitFields();
    QJsonObject shared;
    for (const auto &key : supported)
        if (allSame(key))
            shared.insert(key, first.value(key));
    if (m_session)
        m_ui->torrentShareLimitsWidget->setLegacyBounds(m_session->capabilities().hasLegacyShareLimitBounds());
    m_ui->torrentShareLimitsWidget->load(shared);
    m_ui->torrentShareLimitsWidget->setSupportedFields(supported);
}

RemoteTorrentOptionsDialog::~RemoteTorrentOptionsDialog() = default;

void RemoteTorrentOptionsDialog::accept()
{
    if (!m_session || !m_session->isConnected() || !m_selectionStillValid
        || !m_selectionStillValid())
        return;
    QStringList hashes;
    for (const auto &torrent : std::as_const(m_torrents))
        hashes.append(torrent.first);

    const bool automatic = m_ui->checkAutoTMM->isChecked();
    const auto remote = [this](const QString &raw) {
        const QString translated = Remote::PathMappingStore::toRemote(raw, m_mappings);
        return translated.isEmpty() ? raw.trimmed() : translated;
    };
    const auto validPath = Remote::ServerPath::isNonRootAbsolute;
    const QString save = remote(m_ui->savePath->currentText());
    const QString download = m_ui->checkUseDownloadPath->isChecked()
        ? remote(m_ui->downloadPath->currentText()) : QString();
    if (!automatic && ((m_touched.contains(QStringLiteral("save")) && !validPath(save))
        || ((m_touched.contains(QStringLiteral("download"))
             || m_touched.contains(QStringLiteral("downloadEnable")))
            && !download.isEmpty() && !validPath(download))))
    {
        QMessageBox::warning(this, tr("Invalid remote location"),
            tr("Enter a valid absolute directory on the remote server."));
        return;
    }
    if (m_ui->checkAutoTMM->isEnabled() && m_touched.contains(QStringLiteral("auto")))
        m_session->setTorrentAutoManagement(hashes, automatic);
    if (!automatic)
    {
        if (m_touched.contains(QStringLiteral("save")))
            m_session->setTorrentSavePath(hashes, save);
        if (m_touched.contains(QStringLiteral("download"))
            || m_touched.contains(QStringLiteral("downloadEnable")))
            m_session->setTorrentDownloadPath(hashes, download);
    }
    if (m_touched.contains(QStringLiteral("category")))
    {
        const QString category = m_ui->comboCategory->currentText().trimmed();
        if (category.isEmpty() || m_categories.contains(category))
            m_session->setTorrentCategory(hashes, category);
        else
            m_session->createAndAssignTorrentCategory(hashes, category);
    }
    if (m_ui->spinUploadLimit->isEnabled() && m_touched.contains(QStringLiteral("up"))
        && m_ui->spinUploadLimit->value() >= 0)
        m_session->setTorrentRateLimit(hashes, true, m_ui->spinUploadLimit->value() * 1024);
    if (m_ui->spinDownloadLimit->isEnabled() && m_touched.contains(QStringLiteral("down"))
        && m_ui->spinDownloadLimit->value() >= 0)
        m_session->setTorrentRateLimit(hashes, false, m_ui->spinDownloadLimit->value() * 1024);
    const QJsonObject shareChanges = m_ui->torrentShareLimitsWidget->changes();
    if (!shareChanges.isEmpty())
        for (const auto &torrent : std::as_const(m_torrents))
        {
            QJsonObject merged = torrent.second;
            for (auto it = shareChanges.constBegin(); it != shareChanges.constEnd(); ++it)
                merged.insert(it.key(), it.value());
            m_session->setTorrentShareLimits(torrent.first, merged);
        }
    for (const auto &mode : {
        qMakePair(QStringLiteral("seq"), QStringLiteral("seq_dl")),
        qMakePair(QStringLiteral("firstlast"), QStringLiteral("f_l_piece_prio"))})
    {
        const auto *widget = (mode.first == QLatin1String("seq"))
            ? m_ui->checkSequential : m_ui->checkFirstLastPieces;
        if (!widget->isEnabled() || !m_touched.contains(mode.first))
            continue;
        const bool enabled = widget->isChecked();
        QStringList changed;
        for (const auto &torrent : std::as_const(m_torrents))
        {
            const QJsonValue existing = torrent.second.value(mode.second);
            if (existing.isBool() && existing.toBool() != enabled)
                changed.append(torrent.first);
        }
        if (!changed.isEmpty())
            m_session->toggleTorrentMode(changed, mode.first == QLatin1String("seq"));
    }
    QDialog::accept();
}

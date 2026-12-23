// SPDX-License-Identifier: GPL-3.0-or-later
#include "gui/MainWindow.h"
#include "gui/WindowsUpdateDialog.h"
#include <QNetworkAccessManager>
#include "app/Diagnostics.h"
#include "api/ServerPath.h"
#include "gui/BytePresentation.h"
#include "RemoteBuildVersion.h"
#include "gui/CompletionNotifier.h"
#include "gui/ServerPane.h"
#include "gui/TorrentModel.h"
#include "gui/FilterSidebar.h"
#include "gui/ConnectionDialog.h"
#include "gui/RemotePreferencesDialog.h"
#include "gui/RemoteRssDialog.h"
#include "gui/RemoteCategoryDialog.h"
#include "gui/RemoteSpeedLimitsDialog.h"
#include "gui/RemoteTorrentCreatorDialog.h"
#include "gui/RemoteStatisticsDialog.h"
#include "gui/RemoteCookiesDialog.h"
#include "gui/RemoteAddTorrentDialog.h"
#include "gui/RemoteTrackerEntriesDialog.h"
#include "gui/RemoteTorrentContentLayoutDialog.h"
#include "gui/RemoteTorrentOptionsDialog.h"
#include "gui/RemoteFileSystemPathComboEdit.h"
#include "api/RemoteSession.h"
#include "api/TorrentMetadataReader.h"
#include "api/PathMappingStore.h"
#include "gui/upstream/hidabletabwidget.h"

#include "ui_mainwindow.h"

#include <QDialog>
#include <QDialogButtonBox>
#include <QVBoxLayout>
#include <QDesktopServices>
#include <QDir>
#include <QDragEnterEvent>
#include <QDragMoveEvent>
#include <QDropEvent>
#include <QMimeData>
#include <QCloseEvent>
#include <QGuiApplication>
#include <QScreen>
#include <QApplication>
#include <QSystemTrayIcon>
#include <QWindowStateChangeEvent>
#include <QFont>
#include <QFontInfo>
#include <QFontMetrics>
#include <QLocale>
#include <QGuiApplication>
#include <QScreen>
#include <QKeySequence>
#include <QMenu>
#include <QCheckBox>
#include <QFileDialog>
#include <QFile>
#include <QFileInfo>
#include <QDateTime>
#include <QCryptographicHash>
#include <QDeadlineTimer>
#include <QElapsedTimer>
#include <QProgressBar>
#include <QPlainTextEdit>
#include <QTreeWidget>
#include <QSaveFile>
#include <QUuid>
#include <QStandardPaths>
#include <QHash>
#include <QJsonArray>
#include "gui/WideInputDialog.h"
#include <QItemSelectionModel>
#include <QSortFilterProxyModel>
#include <QSet>
#include <QTableView>
#include <QAction>
#include <QComboBox>
#include <QAbstractSpinBox>
#include <QAbstractScrollArea>
#include <QWheelEvent>
#include <QHBoxLayout>
#include <QIcon>
#include <QLabel>
#include <QPainter>
#include <QLineEdit>
#include <QMessageBox>
#include <QPushButton>
#include <QPointer>
#include <QShortcut>
#include <QRegularExpression>
#include <QSslCertificate>
#include <QUrl>
#include <QUrlQuery>
#include <QSizePolicy>
#include <QStatusBar>
#include <QStyle>
#include <QToolBar>
#include <QToolButton>
#include <QWidget>
#include <QSignalBlocker>
#include <QScopedValueRollback>
#include <QTimer>
#include <QTabWidget>
#include <QTabBar>
#include <algorithm>

namespace
{
// A reservation is a preferred width, not a top-level window minimum.
// QStatusBar's layout can shrink these fields before the window manager
// attempts to tile the window; no resize-event workaround or WM-specific
// behavior is needed. Keep full text for accessibility and tooltips.
class StatusFieldLabel final : public QLabel
{
public:
    using QLabel::QLabel;

    void setReservedWidths(int preferred, int compact = 0)
    {
        if (m_preferredWidth == preferred && m_compactWidth == compact)
            return;
        m_preferredWidth = preferred;
        m_compactWidth = compact;
        setMaximumWidth(preferred);
        updateGeometry();
        update();
    }

    QSize sizeHint() const override
    {
        QSize hint = QLabel::sizeHint();
        if (m_preferredWidth >= 0)
            hint.setWidth(m_preferredWidth);
        return hint;
    }

    QSize minimumSizeHint() const override
    {
        QSize hint = QLabel::minimumSizeHint();
        hint.setWidth(m_compactWidth);
        return hint;
    }

protected:
    void paintEvent(QPaintEvent *event) override
    {
        const QRect area = contentsRect().adjusted(margin(), margin(), -margin(), -margin());
        // Preserve QLabel's native selection and clipboard behavior for IP
        // addresses. The complete address is also available in its tooltip.
        if (textInteractionFlags() != Qt::NoTextInteraction
            || fontMetrics().horizontalAdvance(text()) <= area.width())
        {
            QLabel::paintEvent(event);
            return;
        }

        // At narrow widths, prioritize the current transfer rate over its
        // optional limit and cumulative total. Other fields elide naturally.
        const QString compact = property("compactStatusText").toString();
        const QString display = fontMetrics().elidedText(
            compact.isEmpty() ? text() : compact, Qt::ElideRight, qMax(0, area.width()));
        QFrame::paintEvent(event);
        QPainter painter(this);
        style()->drawItemText(&painter, area, int(alignment()) | Qt::TextSingleLine,
            palette(), isEnabled(), display, foregroundRole());
    }

private:
    int m_preferredWidth = -1;
    int m_compactWidth = 0;
};

// Application-wide policy: scrolling over a closed combo or numeric/date
// editor must not change its value, even if that editor has keyboard focus.
// Forward the complete wheel event to the nearest enclosing scroll area.
// Open combo popups, menus, sliders and ordinary item views retain native
// wheel behavior. No individual dialog needs to opt into this protection.
class EditorWheelGuard final : public QObject
{
public:
    explicit EditorWheelGuard(QObject *parent) : QObject(parent)
    {
        setObjectName(QStringLiteral("remoteEditorWheelGuard"));
    }

protected:
    bool eventFilter(QObject *receiver, QEvent *event) override
    {
        if (event->type() != QEvent::Wheel) return false;
        auto *widget = qobject_cast<QWidget *>(receiver);
        QWidget *editor = nullptr;
        // Include embedded line edits, but never walk from the popup's
        // item view back into the owning combo.
        for (auto *p = widget; p; p = p->parentWidget())
        {
            if (qobject_cast<QAbstractItemView *>(p) || p->isWindow()) break;
            if (qobject_cast<QComboBox *>(p) || qobject_cast<QAbstractSpinBox *>(p))
            {
                editor = p;
                break;
            }
        }
        if (!editor) return false;
        if (QApplication::activePopupWidget()) return false;
        auto *wheel = static_cast<QWheelEvent *>(event);
        for (auto *p = editor->parentWidget(); p; p = p->parentWidget())
        {
            if (auto *area = qobject_cast<QAbstractScrollArea *>(p))
            {
                auto *viewport = area->viewport();
                QWheelEvent forwarded(viewport->mapFromGlobal(wheel->globalPosition()),
                    wheel->globalPosition(), wheel->pixelDelta(), wheel->angleDelta(),
                    wheel->buttons(), wheel->modifiers(), wheel->phase(), wheel->inverted(),
                    wheel->source(), wheel->pointingDevice());
                forwarded.setTimestamp(wheel->timestamp());
                forwarded.setAccepted(false);
                QApplication::sendEvent(viewport, &forwarded);
                if (forwarded.isAccepted()) break;
            }
            if (p->isWindow()) break;
        }
        // Suppress the original event regardless of whether there was a
        // scrollable ancestor. Never fall back to changing the editor.
        wheel->accept();
        return true;
    }
};

struct DroppedTorrentSources
{
    QStringList files;
    QStringList links;
    bool valid() const { return !files.isEmpty() || !links.isEmpty(); }
};

DroppedTorrentSources droppedTorrentSources(const QMimeData *mime)
{
    DroppedTorrentSources sources;
    if (!mime) return sources;
    QStringList inputs;
    if (mime->hasUrls())
    {
        for (const QUrl &url : mime->urls())
            inputs.append(url.toString(QUrl::FullyEncoded));
    }
    else if (mime->hasText())
        inputs = mime->text().split(QRegularExpression(QStringLiteral("[\\r\\n]+")),
                                   Qt::SkipEmptyParts);
    if (inputs.isEmpty() || inputs.size() > 256) return {};
    QSet<QString> seen;
    for (const QString &input : inputs)
    {
        const QUrl url(input.trimmed(), QUrl::StrictMode);
        if (!url.isValid()) return {};
        if (url.isLocalFile())
        {
            const QString local = url.toLocalFile();
            if (!local.endsWith(QLatin1String(".torrent"), Qt::CaseInsensitive))
                return {};
            if (!seen.contains(local))
            {
                seen.insert(local);
                sources.files.append(local);
            }
        }
        else if (url.scheme().compare(QLatin1String("magnet"), Qt::CaseInsensitive) == 0)
        {
            const QString link = url.toString(QUrl::FullyEncoded);
            if (!seen.contains(link))
            {
                seen.insert(link);
                sources.links.append(link);
            }
        }
        else return {}; // Reject unrelated dropped web links and file types.
    }
    if (!sources.files.isEmpty() && !sources.links.isEmpty()) return {};
    return sources;
}

struct TorrentIdentity
{
    QStringList hashes;
    QStringList trackers;
    bool isPrivate = false;
};

QString base32Btih(const QString &raw)
{
    // Legacy magnet links may encode the 20-byte BTIH as 32 Base32 chars.
    // Decode only this exact bounded shape; malformed values cannot match.
    if (raw.size() != 32) return {};
    QByteArray decoded;
    quint32 bits = 0;
    int bitCount = 0;
    for (QChar c : raw.toUpper())
    {
        const ushort u = c.unicode();
        int value = -1;
        if (u >= 'A' && u <= 'Z') value = u - 'A';
        else if (u >= '2' && u <= '7') value = u - '2' + 26;
        if (value < 0) return {};
        bits = (bits << 5) | static_cast<quint32>(value);
        bitCount += 5;
        if (bitCount >= 8)
        {
            bitCount -= 8;
            decoded.append(static_cast<char>((bits >> bitCount) & 0xff));
        }
    }
    return decoded.size() == 20 ? QString::fromLatin1(decoded.toHex()) : QString();
}

TorrentIdentity magnetIdentity(const QString &links)
{
    TorrentIdentity result;
    const QStringList sources = links.split(QLatin1Char('\n'), Qt::SkipEmptyParts);
    if (sources.size() != 1)
        return result; // Avoid claiming a single duplicate for multiple links.
    const QUrl url(sources.first().trimmed(), QUrl::StrictMode);
    if (!url.isValid() || url.scheme().compare(QLatin1String("magnet"),
                                               Qt::CaseInsensitive) != 0)
        return result;
    const QUrlQuery query(url);
    static const QRegularExpression hex40(QStringLiteral("^[0-9a-fA-F]{40}$"));
    static const QRegularExpression hex64(QStringLiteral("^[0-9a-fA-F]{64}$"));
    QString v1Hash, v2Hash;
    for (const auto &part : query.queryItems(QUrl::FullyDecoded))
    {
        if (part.first.compare(QLatin1String("xt"), Qt::CaseInsensitive) == 0)
        {
            // Historical parsers do not all accept case-insensitive keys.
            if (part.first != QLatin1String("xt")) return {};
            const QString xt = part.second;
            // libtorrent generations differ in handling repeated xt keys.
            // Never merge trackers based on one of several conflicting
            // same-protocol hashes, or on a partially decoded identity.
            if (xt.startsWith(QLatin1String("urn:btih:")))
            {
                const QString raw = xt.mid(9);
                const QString hash = hex40.match(raw).hasMatch()
                    ? raw.toLower() : base32Btih(raw);
                if (hash.isEmpty() || (!v1Hash.isEmpty() && v1Hash != hash))
                    return {};
                v1Hash = hash;
            }
            else if (xt.startsWith(QLatin1String("urn:btmh:1220")))
            {
                const QString hash = xt.mid(13).toLower();
                if (!hex64.match(hash).hasMatch() || (!v2Hash.isEmpty() && v2Hash != hash))
                    return {};
                v2Hash = hash;
            }
            else
                return {}; // Let the daemon interpret unsupported exact topics.
        }
        else if (part.first == QLatin1String("tr") && result.trackers.size() < 256)
        {
            const QUrl tracker(part.second, QUrl::StrictMode);
            const QString scheme = tracker.scheme().toLower();
            if (tracker.isValid() && !tracker.host().isEmpty()
                && (scheme == QLatin1String("http") || scheme == QLatin1String("https")
                    || scheme == QLatin1String("udp"))
                && !part.second.contains(QLatin1Char('\n'))
                && !part.second.contains(QLatin1Char('\r'))
                && !result.trackers.contains(part.second))
                result.trackers.append(part.second);
        }
    }
    if (!v1Hash.isEmpty()) result.hashes.append(v1Hash);
    if (!v2Hash.isEmpty()) result.hashes.append(v2Hash);
    return result;
}

QString existingHash(const TorrentModel &model, const QStringList &candidateHashes)
{
    if (candidateHashes.isEmpty()) return {};
    const bool needsV1 = std::any_of(candidateHashes.cbegin(), candidateHashes.cend(),
        [](const QString &hash) { return hash.size() == 40; });
    const bool needsV2 = std::any_of(candidateHashes.cbegin(), candidateHashes.cend(),
        [](const QString &hash) { return hash.size() == 64; });
    QString matchedId;
    for (auto it = model.torrents().cbegin(); it != model.torrents().cend(); ++it)
    {
        // Reuse the per-server protocol identity policy. The canonical ID
        // can be a truncated v2 hash rather than the SHA-1 protocol hash.
        const QString v1 = model.protocolHash(it.key(), false);
        const QString v2 = model.protocolHash(it.key(), true);
        const bool matchV1 = !v1.isEmpty() && candidateHashes.contains(v1, Qt::CaseInsensitive);
        const bool matchV2 = !v2.isEmpty() && candidateHashes.contains(v2, Qt::CaseInsensitive);
        if (matchV1 || matchV2)
        {
            // Upstream's best/alternate-ID selection varies by release
            // and libtorrent build. A partial hybrid match is insufficient
            // to authorize a client-side tracker write or file deletion.
            if (needsV1 && needsV2 && !(matchV1 && matchV2))
                return {};
            if (!matchedId.isEmpty())
                return {}; // Ambiguous: leave resolution to the daemon.
            matchedId = it.key();
        }
    }
    return matchedId;
}

// A duplicate .torrent file can supply metadata to an existing magnet
// starting with qBittorrent 4.5.0. The remote session must perform that
// operation; addTrackers alone cannot attach metadata.
bool needsMetadataAttachment(const QJsonObject &record,
                             const Remote::ServerCapabilities &capabilities)
{
    if (capabilities.duplicateMetadataAttachment() == Remote::ServerCapabilities::Status::Unsupported)
        return false;
    const QJsonValue hasMetadata = record.value(QStringLiteral("has_metadata"));
    if (hasMetadata.isBool())
        return !hasMetadata.toBool();
    // has_metadata is not serialized before 5.0.0. Only use positive
    // evidence of a metadata download, never guess from size or progress.
    const QString state = record.value(QStringLiteral("state")).toString();
    return state == QLatin1String("metaDL") || state == QLatin1String("forcedMetaDL");
}

bool knownAbsentForDeletion(const TorrentModel &model, const QStringList &hashes)
{
    if (hashes.isEmpty() || !model.hasFullSync())
        return false;
    for (auto it = model.torrents().cbegin(); it != model.torrents().cend(); ++it)
    {
        for (const QString &hash : hashes)
        {
            const bool v2 = hash.size() == 64;
            const QString known = model.protocolHash(it.key(), v2);
            // A missing protocol hash is not evidence of absence. Keep the
            // original file if any pre-upload row cannot be compared.
            if (known.isEmpty() || known.compare(hash, Qt::CaseInsensitive) == 0)
                return false;
        }
    }
    return true;
}

// Local metadata paths never cross the remote API boundary. Capture the
// exact bytes and file identity information before any modal interaction.
struct OriginalTorrentFile
{
    QString path;
    QString canonicalPath;
    QDateTime modified;
    qint64 size = 0;
    QByteArray digest;
    QStringList hashes;
};

struct PendingOriginalDeletion
{
    QList<OriginalTorrentFile> originals;
    QDeadlineTimer deadline{30000};
};

bool removeUnchangedOriginal(const OriginalTorrentFile &original)
{
    // Refuse symlinks, non-torrent files, changed paths or replaced contents.
    // A missing/changed file is retained; no recursive or remote deletion.
    if (original.hashes.isEmpty() || original.canonicalPath.isEmpty()
        || !original.path.endsWith(QLatin1String(".torrent"), Qt::CaseInsensitive))
        return false;
    const QFileInfo info(original.path);
    if (!info.isFile() || info.isSymLink()
        || info.canonicalFilePath() != original.canonicalPath
        || info.lastModified() != original.modified || info.size() != original.size)
        return false;
    QFile file(original.path);
    if (!file.open(QIODevice::ReadOnly))
        return false;
    QCryptographicHash hash(QCryptographicHash::Sha256);
    if (!hash.addData(&file) || hash.result() != original.digest)
        return false;
    file.close();
    const QFileInfo current(original.path);
    if (!current.isFile() || current.isSymLink() || current.canonicalFilePath() != original.canonicalPath
        || current.lastModified() != original.modified || current.size() != original.size)
        return false;
    return QFile::remove(original.path);
}

QIcon upstreamIcon(const char *name)
{
    return QIcon(QStringLiteral(":/icons/") + QString::fromLatin1(name) + QStringLiteral(".svg"));
}

// Capture the original system Qt font once, before an application-level
// preference can overwrite QApplication::font(). Both the initial floor
// and Reset always refer to this original torrent-list baseline.
const QFont &originalSystemFont()
{
    static const QFont font = QApplication::font();
    return font;
}

int defaultFontPointSize()
{
    const QFontInfo info(originalSystemFont());
    if (info.pointSize() > 0)
        return info.pointSize();

    // Qt styles may specify fonts in physical pixels rather than points.
    // Round *up* to prevent a new point-size preference from reducing
    // the perceived baseline on any desktop DPI setting.
    const QScreen *screen = QGuiApplication::primaryScreen();
    const qreal dpi = screen ? screen->logicalDotsPerInchY() : 96.0;
    return qMax(1, qCeil(info.pixelSize() * 72.0 / dpi));
}

constexpr int reconnectIntervalMs = 30000;
constexpr int maxFontSize = 28;
constexpr auto fontSettingsKey = "Appearance/FontPointSize";

} // namespace

struct MainWindow::SessionContext
{
    Remote::ServerProfile profile;
    Remote::RemoteSession *session = nullptr;
    ServerPane *pane = nullptr;
    QString version;
    QString apiVersion;
    bool connected = false;
    bool blankLoginVerified = false;
    bool loginUsedBlank = false;
    bool credentialsRejected = false;
    QString disconnectReason;
    QTimer *retryTimer = nullptr; // owned by this tab's pane
    bool recovering = false;
    // In-memory only, for the lifetime of this open session. Never persist
    // unremembered credentials or pass them to a different server identity.
    std::optional<QString> retryPassword;
    QList<QNetworkCookie> retryCookies;
    bool altSpeedModeKnown = false;
    QJsonValue dhtEnabled;
    bool dhtPreferenceRequested = false;
    bool altSpeedMode = false;
    QPointer<RemoteStatisticsDialog> statistics;
    QList<PendingOriginalDeletion> pendingOriginalDeletions;
    QHash<QString, qint64> incompleteCompletionTimes;
};

MainWindow::MainWindow(QWidget *parent, QSettings *settings,
                       Remote::CredentialVault *vault)
    : QMainWindow(parent)
    , m_ui(std::make_unique<Ui::MainWindow>())
    , m_settings(settings ? settings : &m_defaultSettings)
    , m_vault(vault ? vault : &m_defaultVault)
{
    // Install once per application, including all later modal dialogs.
    if (!qApp->findChild<QObject *>(QStringLiteral("remoteEditorWheelGuard"), Qt::FindDirectChildrenOnly))
        qApp->installEventFilter(new EditorWheelGuard(qApp));

    // Required when SVG resources live in a linked static library.
    Q_INIT_RESOURCE(qbittorrent_icons);

    // Preserve the existing torrent-list font as the smallest permitted
    // point size. All widgets share the Qt application font, never a
    // per-table stylesheet or a smaller imitation of upstream's text.
    m_baseFontPointSize = defaultFontPointSize();
    const int configured = m_settings->value(
        QLatin1String(fontSettingsKey), m_baseFontPointSize).toInt();
    applyFontPointSize(configured);

    // Actual, unchanged upstream Qt Designer layout: menus, actions,
    // original toolbar and status bar, not a visual imitation.
    m_ui->setupUi(this);
    setWindowTitle(tr("qBittorrent Remote"));
    const QIcon applicationIcon = upstreamIcon("qbittorrent-tray");
    QApplication::setWindowIcon(applicationIcon);
    setWindowIcon(applicationIcon);
    resize(1280, 800);

    setupMainArea();
    setupActions();
    setupTray();
    m_completionNotifier = new CompletionNotifier(m_trayIcon, this);
    updateFontActionStates();

    // Retain server identity/version as the default left-hand status text.
    // Qt briefly replaces status messages with hovered action tips or
    // time-limited connection errors; restore the default when they expire.
    connect(m_ui->statusBar, &QStatusBar::messageChanged, this,
            [this](const QString &message) {
        if (!message.isEmpty())
            return;
        QTimer::singleShot(0, this, [this]() {
            if (m_ui->statusBar->currentMessage().isEmpty())
                updateActiveUi();
        });
    });
    m_ui->statusBar->showMessage(tr("Not connected to a server"));
    connect(m_ui->statusBar, &QStatusBar::messageChanged, m_ui->statusBar,
        [this](const QString &message) { m_ui->statusBar->setToolTip(message.toHtmlEscaped()); });
    // Keep the two native status indicators together, before our remote
    // torrent count and the existing transfer rates.
    const auto separator = [this](const char *name) {
        auto *label = new QLabel(QStringLiteral("|"), m_ui->statusBar);
        label->setObjectName(QString::fromLatin1(name));
        m_ui->statusBar->addPermanentWidget(label);
        return label;
    };
    // Delimit the normal status message even when Qt clips it to make
    // room for the permanent server fields.
    separator("statusMessageSeparator");
    m_externalIpLabel = new StatusFieldLabel(tr("External IP: N/A"), m_ui->statusBar);
    m_externalIpLabel->setObjectName(QStringLiteral("remoteExternalIP"));
    m_externalIpLabel->setTextFormat(Qt::PlainText);
    m_externalIpLabel->setTextInteractionFlags(Qt::TextSelectableByMouse);
    m_externalIpLabel->setToolTip(tr("Last external addresses reported by the selected server, not this computer."));
    m_ui->statusBar->addPermanentWidget(m_externalIpLabel);
    m_externalIpSeparator = separator("externalIPSeparator");
    m_dhtLabel = new StatusFieldLabel(tr("DHT: —"), m_ui->statusBar);
    m_dhtLabel->setObjectName(QStringLiteral("remoteDhtNodes"));
    m_dhtLabel->setToolTip(tr("DHT nodes reported by the selected server."));
    m_ui->statusBar->addPermanentWidget(m_dhtLabel);
    m_dhtSeparator = separator("dhtSeparator");
    m_dhtLabel->hide();
    m_dhtSeparator->hide();
    m_externalIpLabel->hide();
    m_externalIpSeparator->hide();
    // The globe/flame reports the selected daemon's BitTorrent connectivity,
    // not whether the desktop can reach the authenticated Web API.
    m_connectionStatusLabel = new QLabel(m_ui->statusBar);
    m_connectionStatusLabel->setObjectName(QStringLiteral("remoteConnectionStatus"));
    m_connectionStatusLabel->setAccessibleName(tr("BitTorrent connection status"));
    m_connectionStatusLabel->setAlignment(Qt::AlignCenter);
    m_ui->statusBar->addPermanentWidget(m_connectionStatusLabel);
    separator("connectionStatusSeparator");

    m_alternativeSpeedButton = new QPushButton(m_ui->statusBar);
    m_alternativeSpeedButton->setObjectName(QStringLiteral("remoteAlternativeSpeedLimits"));
    m_alternativeSpeedButton->setAccessibleName(tr("Alternative speed limits"));
    m_alternativeSpeedButton->setFlat(true);
    m_alternativeSpeedButton->setFocusPolicy(Qt::NoFocus);
    m_alternativeSpeedButton->setCursor(Qt::PointingHandCursor);
    m_alternativeSpeedButton->setCheckable(true);
    m_ui->statusBar->addPermanentWidget(m_alternativeSpeedButton);
    connect(m_alternativeSpeedButton, &QPushButton::clicked, this, [this]() {
        // Both entry points use the same authenticated selected-server action.
        m_ui->actionUseAlternativeSpeedLimits->trigger();
        updateTrayActionState();
    });
    separator("alternativeSpeedSeparator");
    m_torrentCountLabel = new StatusFieldLabel(tr("Torrents: —"), m_ui->statusBar);
    m_torrentCountLabel->setObjectName(QStringLiteral("visibleTorrentCount"));
    m_torrentCountLabel->setToolTip(tr("Torrents visible after all filters / total on the selected server"));
    m_ui->statusBar->addPermanentWidget(m_torrentCountLabel);
    separator("torrentCountSeparator");
    m_downloadRateLabel = new StatusFieldLabel(tr("D: —"), m_ui->statusBar);
    m_downloadRateLabel->setObjectName(QStringLiteral("remoteDownloadRate"));
    m_ui->statusBar->addPermanentWidget(m_downloadRateLabel);
    separator("transferRateSeparator");
    m_uploadRateLabel = new StatusFieldLabel(tr("U: —"), m_ui->statusBar);
    m_uploadRateLabel->setObjectName(QStringLiteral("remoteUploadRate"));
    m_ui->statusBar->addPermanentWidget(m_uploadRateLabel);
    m_freeSpaceSeparator = separator("freeSpaceSeparator");
    m_serverFreeSpaceLabel = new StatusFieldLabel(tr("Free: —"), m_ui->statusBar);
    m_serverFreeSpaceLabel->setObjectName(QStringLiteral("remoteServerFreeSpace"));
    m_serverFreeSpaceLabel->setToolTip(tr(
        "Free space on the selected server's default save drive, not this computer."));
    m_ui->statusBar->addPermanentWidget(m_serverFreeSpaceLabel);
    for (auto *label : {m_downloadRateLabel, m_uploadRateLabel, m_serverFreeSpaceLabel, m_dhtLabel})
        label->installEventFilter(this);
    updateStatusBarFieldWidths();
    updateTrayActionState();
    restoreWindowLayout();
    applyLocalBehaviorPreferences();
    restoreInterfaceLock();

    // Opt-in startup connections run after the event loop begins. Each
    // profile independently uses a blank-password login or secure vault
    // retrieval; failures never prevent other selected profiles from opening.
    QTimer::singleShot(0, this, [this]() {
        m_restoringStartup = true;
        Remote::ProfileStore store(*m_settings);
        auto profiles = store.profiles();
        const QStringList order = m_settings->value(QStringLiteral("Layout/ServerTabOrder")).toStringList();
        const auto rank = [&order](const Remote::ServerProfile &profile) {
            const qsizetype index = order.indexOf(profile.id);
            return index < 0 ? order.size() : index;
        };
        std::stable_sort(profiles.begin(), profiles.end(), [&rank](const auto &a, const auto &b) {
            return rank(a) < rank(b);
        });
        for (const auto &profile : profiles)
            if (profile.autoConnect)
                connectToProfile(profile, QString());
        m_restoringStartup = false;
        for (const auto &connection : m_connections)
            if (connection->profile.id == m_preferredServerId)
            {
                // Switching tabs is allowed. Starting a connection just
                // because it was selected last session is NOT allowed.
                m_views->setCurrentWidget(connection->pane);
                break;
            }
        m_startupComplete = true;
        updateActiveUi();
    });
}

MainWindow::~MainWindow()
{
    if (m_interfaceLocked)
    {
        qApp->removeEventFilter(this);
        if (m_trayIcon) m_trayIcon->setContextMenu(m_trayMenu);
    }
}

void MainWindow::showEmptyPane()
{
    if (!m_emptyPane && m_views && m_connections.isEmpty())
    {
        m_emptyPane = new ServerPane(m_views);
        m_emptyPane->setSpeedGraphsEnabled(m_settings->value(QStringLiteral("Preferences/Advanced/EnableSpeedGraphs"), true).toBool());
        m_emptyPane->setContentDragEnabled(m_settings->value(
            QStringLiteral("Preferences/Behavior/TorrentContentDragEnabled"), true).toBool());
        m_emptyPane->setContentInteraction(
            m_settings->value(QStringLiteral("Preferences/Behavior/ContentDoubleClick"), QStringLiteral("open")).toString() == QLatin1String("rename"),
            m_settings->value(QStringLiteral("Preferences/Behavior/ContentOpenByEnter"), true).toBool());
        m_views->addTab(m_emptyPane, upstreamIcon("folder-remote"), tr("Transfers"));
        m_views->setCurrentWidget(m_emptyPane);
        enableTorrentDrops(m_emptyPane);
        enableTorrentDrops(m_emptyPane->table()->viewport());
    }
}

void MainWindow::setupMainArea()
{
    m_views = new HidableTabWidget(m_ui->centralWidget);
    m_views->setObjectName(QStringLiteral("serverTabs"));
    m_ui->centralWidgetLayout->addWidget(m_views);
    enableTorrentDrops(m_ui->centralWidget);
    enableTorrentDrops(m_views);
    showEmptyPane();
    if (m_emptyPane)
        m_emptyPane->restoreLayout(*m_settings, QStringLiteral("empty-pane"));

    connect(m_views, &QTabWidget::currentChanged, this,
            [this](int index) {
                Diagnostics::record(QStringLiteral("gui.server_tab index=%1").arg(index));
                updateActiveUi();
            });

    auto *tabBar = m_views->tabBar();
    m_views->setMovable(true);
    connect(tabBar, &QTabBar::tabMoved, this, [this](int, int) {
        // QTabWidget moves its pages with the tab. Derive session ordering
        // by identity, not by the old index; callbacks retain their session.
        QList<std::shared_ptr<SessionContext>> ordered;
        QStringList ids;
        for (int i = 0; i < m_views->count(); ++i)
            for (const auto &connection : m_connections)
                if (connection->pane == m_views->widget(i))
                {
                    ordered.append(connection);
                    ids.append(connection->profile.id);
                    break;
                }
        if (ordered.size() != m_connections.size()) return;
        m_connections = ordered;
        const auto previous = m_settings->value(QStringLiteral("Layout/ServerTabOrder")).toStringList();
        for (const auto &id : previous)
            if (!ids.contains(id)) ids.append(id);
        m_settings->setValue(QStringLiteral("Layout/ServerTabOrder"), ids);
        updateActiveUi();
    });
    tabBar->setContextMenuPolicy(Qt::CustomContextMenu);
    connect(tabBar, &QTabBar::customContextMenuRequested, this,
        [this, tabBar](const QPoint &position) {
            const int index = tabBar->tabAt(position);
            if (index < 0)
                return;
            const auto *pane = m_views->widget(index);
            const auto it = std::find_if(m_connections.cbegin(), m_connections.cend(),
                [pane](const auto &connection) { return connection->pane == pane; });
            if (it == m_connections.cend())
                return;
            // Capture the actual clicked connection, not its tab index or
            // the active server. Sync/disconnect events can run in the menu.
            const auto connection = *it;
            QMenu menu(this);
            menu.setObjectName(QStringLiteral("serverTabContextMenu"));
            QString serverName = connection->profile.name;
            serverName.replace(QLatin1Char('&'), QStringLiteral("&&"));
            auto *preferences = menu.addAction(upstreamIcon("configure"),
                tr("%1 Preferences...").arg(serverName));
            preferences->setObjectName(QStringLiteral("serverTabPreferences"));
            preferences->setEnabled(connection->connected);
            connect(preferences, &QAction::triggered, this, [this, connection]() {
                if (containsConnection(connection) && connection->connected)
                    openPreferences(connection);
            });
            menu.addSeparator();
            auto *disconnect = menu.addAction(upstreamIcon("disconnected"), tr("Disconnect"));
            disconnect->setObjectName(QStringLiteral("serverTabDisconnect"));
            disconnect->setEnabled(connection->session || connection->retryTimer->isActive());
            connect(disconnect, &QAction::triggered, this, [this, connection]() {
                disconnectConnection(connection, tr("Disconnected manually."));
            });
            auto *reconnect = menu.addAction(tr("Reconnect"));
            reconnect->setObjectName(QStringLiteral("serverTabReconnect"));
            reconnect->setEnabled(!connection->session);
            connect(reconnect, &QAction::triggered, this, [this, connection]() {
                if (containsConnection(connection) && !connection->session)
                    reconnectConnection(connection);
            });
            auto *close = menu.addAction(tr("Close Tab"));
            close->setObjectName(QStringLiteral("serverTabClose"));
            connect(close, &QAction::triggered, this, [this, connection]() {
                removeConnection(connection);
            });
            menu.exec(tabBar->mapToGlobal(position));
        });

    // Keep the original, shared native qBittorrent toolbar search.
    // Each server pane keeps its own search string and filter column.
    auto *filterPanel = new QWidget(m_ui->toolBar);
    auto *filterLayout = new QHBoxLayout(filterPanel);
    filterLayout->setContentsMargins(0, 0, 0, 0);
    filterLayout->addStretch();

    m_searchEdit = new QLineEdit(filterPanel);
    m_searchEdit->setObjectName(QStringLiteral("torrentSearch"));
    m_searchEdit->setPlaceholderText(tr("Filter torrents..."));
    m_searchEdit->setFixedWidth(200);
    m_searchEdit->setEnabled(false);
    filterLayout->addWidget(m_searchEdit);
    filterLayout->addWidget(new QLabel(tr("Filter by:"), filterPanel));

    m_searchBy = new QComboBox(filterPanel);
    m_searchBy->addItems({tr("Name"), tr("Save Path"), tr("Info Hash v1")});
    m_searchBy->setEnabled(false);
    filterLayout->addWidget(m_searchBy);

    connect(m_searchEdit, &QLineEdit::textChanged, this,
            [this](const QString &text) {
                if (auto *pane = activePane())
                {
                    if (pane->isRssSelected()) pane->setRssSearchTerm(text);
                    else if (pane->isTransfersSelected()) pane->setSearchTerm(text);
                }
            });
    connect(m_searchBy, &QComboBox::currentIndexChanged, this,
            [this](int index) {
                if (auto *pane = activePane())
                    pane->setSearchColumn(index);
            });

    filterPanel->setSizePolicy(QSizePolicy::Expanding, QSizePolicy::Preferred);
    m_ui->toolBar->insertWidget(m_ui->actionLock, filterPanel);
}

void MainWindow::setupActions()
{
    const struct
    {
        QAction *action;
        const char *iconName;
    } iconAssignments[] = {
        {m_ui->actionOpen, "list-add"},
        {m_ui->actionDownloadFromURL, "insert-link"},
        {m_ui->actionDelete, "list-remove"},
        {m_ui->actionStart, "torrent-start"},
        {m_ui->actionStop, "torrent-stop"},
        {m_ui->actionOpenDestinationFolder, "directory"},
        {m_ui->actionTopQueuePos, "go-top"},
        {m_ui->actionIncreaseQueuePos, "go-up"},
        {m_ui->actionDecreaseQueuePos, "go-down"},
        {m_ui->actionBottomQueuePos, "go-bottom"},
        {m_ui->actionCreateTorrent, "torrent-creator"},
        {m_ui->actionStatistics, "view-statistics"},
        {m_ui->actionPauseSession, "pause-session"},
        {m_ui->actionResumeSession, "torrent-start"},
        {m_ui->actionDocumentation, "help-contents"},
        {m_ui->actionOptions, "configure"},
        {m_ui->actionLock, "object-locked"},
        {m_ui->actionSetGlobalSpeedLimits, "speedometer"},
        {m_ui->actionExit, "application-exit"},
        {m_ui->actionAbout, "help-about"}
    };
    for (const auto &assignment : iconAssignments)
        assignment.action->setIcon(upstreamIcon(assignment.iconName));

    // Match native qBittorrent's toolbar sizing: let the active Qt style
    // choose icon dimensions instead of imposing a fixed smaller size.

    // Preserve the original actions but never offer a misleading, working
    // control before the remote backend and its safety checks exist.
    for (QAction *action : {
        m_ui->actionOpen, m_ui->actionDownloadFromURL,
        m_ui->actionDelete, m_ui->actionStart, m_ui->actionStop,
        m_ui->actionOpenDestinationFolder, m_ui->actionTopQueuePos,
        m_ui->actionIncreaseQueuePos, m_ui->actionDecreaseQueuePos,
        m_ui->actionBottomQueuePos, m_ui->actionCreateTorrent, m_ui->actionStatistics,
        m_ui->actionOptions, m_ui->actionUseAlternativeSpeedLimits,
        m_ui->actionSetGlobalSpeedLimits
    })
        action->setEnabled(false);

    // Independent toolbar proxies keep the original Edit menu actions visible.
    const QList<QAction *> queueActions{m_ui->actionTopQueuePos, m_ui->actionIncreaseQueuePos,
        m_ui->actionDecreaseQueuePos, m_ui->actionBottomQueuePos};
    m_queueToolbarSeparator = m_ui->toolBar->insertSeparator(queueActions.first());
    m_queueToolbarSeparator->setObjectName("queueToolbarSeparator");
    m_queueToolbarSeparator->setVisible(false);
    for (auto *action : queueActions)
    {
        auto *proxy = new QAction(action->icon(), action->text(), this);
        proxy->setObjectName(action->objectName() + QStringLiteral("Toolbar"));
        proxy->setToolTip(action->toolTip());
        proxy->setEnabled(false);
        proxy->setVisible(false);
        m_ui->toolBar->insertAction(action, proxy);
        m_ui->toolBar->removeAction(action);
        connect(proxy, &QAction::triggered, action, &QAction::trigger);
        m_queueToolbarActions.append(proxy);
    }
    setupInterfaceLock();
    m_ui->actionPauseSession->setVisible(true);
    m_ui->actionResumeSession->setVisible(false);
    m_ui->actionPauseSession->setEnabled(false);
    m_ui->actionResumeSession->setEnabled(false);
    m_ui->actionOpen->setShortcut(QKeySequence::Open);
    m_ui->actionDownloadFromURL->setShortcut(QKeySequence(Qt::CTRL | Qt::SHIFT | Qt::Key_O));
    m_ui->actionExit->setShortcut(QKeySequence(Qt::CTRL | Qt::Key_Q));
    m_ui->actionCreateTorrent->setShortcut(QKeySequence(Qt::CTRL | Qt::Key_N));
    m_ui->actionOptions->setShortcut(QKeySequence(Qt::ALT | Qt::Key_O));
    m_ui->actionStart->setShortcut(QKeySequence(Qt::CTRL | Qt::Key_S));
    m_ui->actionStop->setShortcut(QKeySequence(Qt::CTRL | Qt::Key_P));
    m_ui->actionDelete->setShortcut(QKeySequence::Delete);
    m_ui->actionDelete->setShortcutContext(Qt::WidgetShortcut);
    m_ui->actionIncreaseQueuePos->setShortcut(QKeySequence(Qt::CTRL | Qt::Key_Plus));
    m_ui->actionDecreaseQueuePos->setShortcut(QKeySequence(Qt::CTRL | Qt::Key_Minus));
    m_ui->actionTopQueuePos->setShortcut(QKeySequence(Qt::CTRL | Qt::SHIFT | Qt::Key_Plus));
    m_ui->actionBottomQueuePos->setShortcut(QKeySequence(Qt::CTRL | Qt::SHIFT | Qt::Key_Minus));
    m_ui->actionPauseSession->setShortcut(QKeySequence(Qt::CTRL | Qt::SHIFT | Qt::Key_P));
    m_ui->actionResumeSession->setShortcut(QKeySequence(Qt::CTRL | Qt::SHIFT | Qt::Key_S));
    m_ui->actionDocumentation->setShortcut(QKeySequence::HelpContents);
    const auto bindPause = [this](QAction *action, bool paused) {
        connect(action, &QAction::triggered, this, [this, paused] {
            const auto server = activeConnection();
            if (!server || !server->connected || !server->session) return;
            const auto state = server->pane->serverState().value("session_state");
            if (!state.isBool() || state.toBool() == paused) return;
            server->session->setSessionPaused(paused);
        });
    };
    bindPause(m_ui->actionPauseSession, true);
    bindPause(m_ui->actionResumeSession, false);
    // The original native tray actions are scoped to the currently selected
    // connected server. They are not local torrent-engine actions.
    connect(m_ui->actionUseAlternativeSpeedLimits, &QAction::triggered, this,
            [this](bool enabled) {
                const auto server = activeConnection();
                if (!server || !server->connected || !server->altSpeedModeKnown)
                {
                    updateTrayActionState();
                    return;
                }
                server->session->setAlternativeSpeedLimitsEnabled(enabled);
                // A command acceptance is not authoritative state. Keep
                // both entry points on the last synchronized value.
                updateTrayActionState();
            });
    connect(m_ui->actionSetGlobalSpeedLimits, &QAction::triggered, this, [this]() {
        const auto server = activeConnection();
        if (!server || !server->connected)
            return;
        RemoteSpeedLimitsDialog dialog(server->session, this);
        trackDialogGeometry(dialog, QStringLiteral("GlobalSpeedLimits"));
        dialog.exec();
    });

    // The original toolbar action and the native context menu share the same
    // selected-server behavior. Never open raw remote POSIX paths locally.
    connect(m_ui->actionOpenDestinationFolder, &QAction::triggered,
            this, [this]() { openSelectedTorrentDestinations(); });

    // Keep the relevant original menus; remove local-engine-only and
    // otherwise unimplemented actions until the remote features exist.
    m_ui->menuPlugins->menuAction()->setVisible(false);

    m_ui->menuFile->clear();
    m_connectAction = m_ui->menuFile->addAction(tr("Connect to Server..."));
    m_connectAction->setObjectName(QStringLiteral("connectToServer"));
    m_disconnectAction = m_ui->menuFile->addAction(tr("Disconnect"));
    m_disconnectAction->setObjectName(QStringLiteral("disconnectServer"));
    m_disconnectAction->setEnabled(false);
    m_reconnectAction = m_ui->menuFile->addAction(tr("Reconnect"));
    m_reconnectAction->setObjectName(QStringLiteral("reconnectServer"));
    m_reconnectAction->setEnabled(false);
    m_closeTabAction = m_ui->menuFile->addAction(tr("Close Tab"));
    m_closeTabAction->setObjectName(QStringLiteral("closeServerTab"));
    m_closeTabAction->setEnabled(false);
    m_ui->menuFile->addSeparator();
    m_ui->menuFile->addAction(m_ui->actionOpen);
    m_ui->menuFile->addAction(m_ui->actionDownloadFromURL);
    m_ui->menuFile->addSeparator();
    m_ui->menuFile->addAction(m_ui->actionExit);

    m_ui->menuEdit->clear();
    m_ui->menuEdit->addActions({m_ui->actionStart, m_ui->actionStop});
    m_ui->menuEdit->addSeparator();
    m_ui->menuEdit->addAction(m_ui->actionDelete);
    m_ui->menuEdit->addSeparator();
    m_ui->menuEdit->addActions({m_ui->actionTopQueuePos, m_ui->actionIncreaseQueuePos,
        m_ui->actionDecreaseQueuePos, m_ui->actionBottomQueuePos});
    m_ui->menuEdit->addSeparator();
    m_ui->menuEdit->addActions({m_ui->actionPauseSession, m_ui->actionResumeSession});

    m_ui->menuView->clear();
    m_ui->menuView->addAction(m_ui->actionTopToolBar);
    m_ui->menuView->addAction(m_ui->actionShowStatusbar);
    m_ui->menuView->addAction(m_ui->actionShowFiltersSidebar);
    m_ui->menuView->addAction(m_ui->actionSpeedInTitleBar);
    m_ui->actionSpeedInTitleBar->setChecked(m_settings->value("Layout/SpeedInTitleBar", false).toBool());
    connect(m_ui->actionSpeedInTitleBar, &QAction::toggled, this, [this](bool enabled) {
        m_settings->setValue("Layout/SpeedInTitleBar", enabled);
        refreshWindowTitle();
    });
    m_ui->menuView->addSeparator();
    m_fileTransferMenu = m_ui->menuView->addMenu(tr("File Transfers"));
    m_fileTransferMenu->setObjectName(QStringLiteral("remoteFileTransfersMenu"));
    m_fileTransferMenu->setEnabled(false);
    m_rssAction = m_ui->menuView->addAction(tr("RSS Reader"));
    m_rssAction->setObjectName(QStringLiteral("actionRemoteRSS"));
    m_rssAction->setCheckable(true);
    m_rssAction->setChecked(m_settings->value(QStringLiteral("Layout/ShowRSSReader"), false).toBool());
    connect(m_rssAction, &QAction::toggled, this, [this](bool visible) {
        m_settings->setValue(QStringLiteral("Layout/ShowRSSReader"), visible);
        for (const auto &connection : m_connections)
            connection->pane->setRssAvailable(connection->connected ? connection->session : nullptr, visible);
        if (visible)
            if (const auto server = activeConnection(); server && server->connected)
                server->pane->showRss();
        updateActiveUi();
    });
    m_ui->menuLog->setIcon(upstreamIcon("help-contents"));
    m_ui->menuView->addMenu(m_ui->menuLog);
    m_ui->actionExecutionLogs->setChecked(m_settings->value("Layout/ShowExecutionLog", false).toBool());
    const QList<QAction *> logTypes{m_ui->actionNormalMessages, m_ui->actionInformationMessages,
        m_ui->actionWarningMessages, m_ui->actionCriticalMessages};
    const auto applyLog = [this, logTypes] {
        int mask = 0;
        for (int i = 0; i < logTypes.size(); ++i)
        {
            if (logTypes[i]->isChecked()) mask |= (1 << i);
            logTypes[i]->setEnabled(m_ui->actionExecutionLogs->isChecked());
        }
        m_settings->setValue("Layout/ExecutionLogTypes", mask);
        for (const auto &server : m_connections)
            server->pane->setLogAvailable(server->connected ? server->session : nullptr,
                m_ui->actionExecutionLogs->isChecked(), mask);
    };
    const int logMask = m_settings->value("Layout/ExecutionLogTypes", 15).toInt();
    for (int i = 0; i < logTypes.size(); ++i)
        logTypes[i]->setChecked(logMask & (1 << i));
    for (auto *action : logTypes)
        connect(action, &QAction::toggled, this, applyLog);
    connect(m_ui->actionExecutionLogs, &QAction::toggled, this, [this, applyLog](bool visible) {
        m_settings->setValue("Layout/ShowExecutionLog", visible);
        applyLog();
        if (visible)
            if (const auto server = activeConnection(); server && server->connected)
                server->pane->showLog();
        updateActiveUi();
    });
    applyLog();
    auto *logShortcut = new QShortcut(QKeySequence(Qt::ALT | Qt::Key_4), this);
    connect(logShortcut, &QShortcut::activated, this, [this] {
        if (!m_ui->actionExecutionLogs->isChecked()) m_ui->actionExecutionLogs->setChecked(true);
        if (const auto server = activeConnection(); server && server->connected) server->pane->showLog();
    });
    auto *transferShortcut = new QShortcut(QKeySequence(Qt::ALT | Qt::Key_1), this);
    connect(transferShortcut, &QShortcut::activated, this, [this] {
        if (const auto server = activeConnection()) server->pane->showTransfers();
    });
    auto *rssShortcut = new QShortcut(QKeySequence(Qt::ALT | Qt::Key_3), this);
    connect(rssShortcut, &QShortcut::activated, this, [this] {
        if (!m_rssAction->isChecked()) m_rssAction->setChecked(true);
        if (const auto server = activeConnection(); server && server->connected) server->pane->showRss();
    });
    // Match upstream filter focus cycling; on RSS the shared toolbar
    // filters feed items, while Execution Log has no toolbar filter.
    const auto focusFilter = [this] {
        if (m_interfaceLocked || !m_searchEdit->isEnabled() || !m_searchEdit->isVisible()) return;
        if (auto *pane = activePane(); pane && pane->isTransfersSelected() && m_searchEdit->hasFocus())
        {
            auto *content = pane->findChild<QLineEdit *>(QStringLiteral("torrentFileFilter"));
            if (content && content->isVisible() && content->isEnabled())
            {
                content->setFocus(Qt::ShortcutFocusReason);
                content->selectAll();
                return;
            }
        }
        m_searchEdit->setFocus(Qt::ShortcutFocusReason);
        m_searchEdit->selectAll();
    };
    auto *findShortcut = new QShortcut(QKeySequence::Find, this);
    findShortcut->setObjectName(QStringLiteral("focusTorrentFilterShortcut"));
    connect(findShortcut, &QShortcut::activated, this, focusFilter);
    auto *alternateFind = new QShortcut(QKeySequence(Qt::CTRL | Qt::Key_E), this);
    alternateFind->setObjectName(QStringLiteral("focusTorrentFilterAlternativeShortcut"));
    connect(alternateFind, &QShortcut::activated, this, focusFilter);
    m_ui->menuView->addSeparator();

    // Native modeless Statistics, one dialog bound to each authenticated session.
    m_ui->menuView->addAction(m_ui->actionStatistics);
    m_ui->actionStatistics->setShortcut(QKeySequence(Qt::CTRL | Qt::Key_I));
    connect(m_ui->actionStatistics, &QAction::triggered, this, [this] {
        const auto server = activeConnection();
        if (!server || !server->connected || !server->session) return;
        if (server->statistics)
        {
            server->statistics->showNormal();
            server->statistics->raise();
            server->statistics->activateWindow();
            return;
        }
        auto *dialog = new RemoteStatisticsDialog(server->profile.name, server->session,
            server->pane->serverState(), server->version, server->apiVersion, this);
        server->statistics = dialog;
        dialog->setAttribute(Qt::WA_DeleteOnClose);
        trackDialogGeometry(*dialog, QStringLiteral("Statistics"));
        dialog->show();
    });
    m_ui->menuView->addSeparator();

    // Local usability enhancement, absent from upstream qBittorrent.
    // Native Qt fonts retain the active desktop theme and DPI scaling.
    QMenu *fontMenu = m_ui->menuView->addMenu(tr("Font Size"));
    fontMenu->setObjectName(QStringLiteral("fontSizeMenu"));
    m_increaseFontAction = fontMenu->addAction(tr("Increase Font Size"));
    m_increaseFontAction->setObjectName(QStringLiteral("fontSizeIncrease"));
    m_increaseFontAction->setShortcuts({
        QKeySequence(Qt::CTRL | Qt::ALT | Qt::Key_Plus),
        QKeySequence(Qt::CTRL | Qt::ALT | Qt::Key_Equal)
    });
    m_decreaseFontAction = fontMenu->addAction(tr("Decrease Font Size"));
    m_decreaseFontAction->setObjectName(QStringLiteral("fontSizeDecrease"));
    m_decreaseFontAction->setShortcut(QKeySequence(Qt::CTRL | Qt::ALT | Qt::Key_Minus));
    fontMenu->addSeparator();
    m_resetFontAction = fontMenu->addAction(tr("Reset Font Size"));
    m_resetFontAction->setObjectName(QStringLiteral("fontSizeReset"));
    m_resetFontAction->setShortcut(QKeySequence(Qt::CTRL | Qt::ALT | Qt::Key_0));

    connect(m_increaseFontAction, &QAction::triggered, this,
            [this]() { applyFontPointSize(m_fontPointSize + 1); });
    connect(m_decreaseFontAction, &QAction::triggered, this,
            [this]() { applyFontPointSize(m_fontPointSize - 1); });
    connect(m_resetFontAction, &QAction::triggered, this,
            [this]() { applyFontPointSize(m_baseFontPointSize); });

    m_ui->menuOptions->clear();
    m_ui->menuOptions->addAction(m_ui->actionCreateTorrent);
    connect(m_ui->actionCreateTorrent, &QAction::triggered, this, [this] {
        const auto server = activeConnection();
        if (!server || !server->connected || !server->session) return;
        QList<RemoteTorrentCreatorDialog::SeedTarget> seedTargets;
        for (const auto &candidate : m_connections)
            if (candidate != server && candidate->connected && candidate->session)
                seedTargets.append({candidate->profile, candidate->session});
        RemoteTorrentCreatorDialog dialog(*m_settings, server->profile, server->session, server->version, this, seedTargets);
        trackDialogGeometry(dialog, QStringLiteral("TorrentCreator"));
        dialog.exec();
    });
    m_ui->menuOptions->addSeparator();
    m_ui->menuOptions->addAction(m_ui->actionManageCookies);
    m_ui->actionManageCookies->setEnabled(false);
    m_ui->actionManageCookies->setIcon(upstreamIcon("browser-cookies"));
    connect(m_ui->actionManageCookies, &QAction::triggered, this, [this] {
        const auto server = activeConnection();
        if (!server || !server->connected || !server->session) return;
        RemoteCookiesDialog dialog(server->session, server->profile.name, *m_settings, this);
        trackDialogGeometry(dialog, QStringLiteral("Cookies"));
        dialog.exec();
    });
    m_ui->menuOptions->addAction(m_ui->actionOptions);
    m_ui->actionOptions->setEnabled(true);
    m_ui->actionOptions->setText(tr("Preferences..."));

    // Native vertical Preferences pages are always reachable, even without
    // a currently connected server: local path mappings belong to saved
    // server profiles and never require an authenticated session.
    connect(m_ui->actionOptions, &QAction::triggered, this, [this]() {
        openPreferences(activeConnection());
    });

    m_ui->menuHelp->clear();
    m_ui->menuHelp->addAction(m_ui->actionDocumentation);
    connect(m_ui->actionDocumentation, &QAction::triggered, this, [] {
        QDesktopServices::openUrl(QUrl(QStringLiteral("https://github.com/username227/qBittorrent-remote#readme")));
    });
#ifdef Q_OS_WIN
    m_ui->actionCheckForUpdates->setText(tr("Check for Updates..."));
    m_ui->actionCheckForUpdates->setVisible(true);
    m_ui->actionCheckForUpdates->setEnabled(true);
    m_ui->menuHelp->addAction(m_ui->actionCheckForUpdates);
    connect(m_ui->actionCheckForUpdates, &QAction::triggered, this, [this] {
        if (m_interfaceLocked || m_updateBusy || m_additionBusy || !m_additionQueue.isEmpty()
            || !canLockInterface()) return;
        const QString scope = WindowsUpdate::installedScope();
        if (scope.isEmpty())
        {
            QMessageBox::information(this, tr("Check for Updates"),
                tr("Install qBittorrent Remote with its Windows installer before using integrated updates."));
            return;
        }
        m_updateBusy = true;
        QNetworkAccessManager network;
        const bool launched = WindowsUpdate::check(this, QStringLiteral(QBT_REMOTE_DISPLAY_VERSION), network,
            [this, scope](const QString &path, QString &error) {
                if (m_interfaceLocked || m_additionBusy || !m_additionQueue.isEmpty())
                {
                    error = tr("Another operation is pending. Finish it before installing an update.");
                    return false;
                }
                return WindowsUpdate::launchInstaller(path, scope, error);
            });
        m_updateBusy = false;
        if (launched)
        {
            m_updateExit = true;
            quitCompletely();
            m_updateExit = false;
        }
    });
#endif
    m_ui->menuHelp->addSeparator();
    m_ui->menuHelp->addAction(m_ui->actionAbout);

    m_ui->actionTopToolBar->setChecked(true);
    m_ui->actionShowStatusbar->setChecked(true);
    m_ui->actionShowFiltersSidebar->setChecked(true);
    connect(m_ui->actionTopToolBar, &QAction::toggled,
        m_ui->toolBar, &QWidget::setVisible);
    connect(m_ui->actionShowStatusbar, &QAction::toggled,
        m_ui->statusBar, &QWidget::setVisible);
    connect(m_ui->actionShowFiltersSidebar, &QAction::toggled, this,
        [this](bool visible) {
            if (auto *pane = activePane())
                pane->sidebar()->setVisible(visible);
        });

    connect(m_connectAction, &QAction::triggered, this, [this]() {
        showConnectionDialog();
    });
    connect(m_reconnectAction, &QAction::triggered, this, [this]() {
        if (const auto connection = activeConnection(); connection && !connection->session)
            reconnectConnection(connection);
    });
    connect(m_closeTabAction, &QAction::triggered, this, [this]() {
        if (const auto connection = activeConnection())
            removeConnection(connection);
    });
    connect(m_disconnectAction, &QAction::triggered, this,
        &MainWindow::disconnectCurrentServer);
    connect(m_ui->actionExit, &QAction::triggered, this, &MainWindow::quitCompletely);
    connect(m_ui->actionAbout, &QAction::triggered, this, [this]()
    {
        QMessageBox dialog(QMessageBox::Information, tr("About qBittorrent Remote"),
            QString(), QMessageBox::Ok, this);
        dialog.setObjectName(QStringLiteral("aboutDialog"));
        dialog.setIconPixmap(upstreamIcon("qbittorrent-tray").pixmap(64, 64));
        dialog.setTextFormat(Qt::RichText);
        dialog.setTextInteractionFlags(Qt::TextSelectableByMouse | Qt::LinksAccessibleByMouse | Qt::LinksAccessibleByKeyboard);
        dialog.setText(tr("<h2>qBittorrent Remote</h2><p>Version %1</p>"
                          "<p>A native Qt desktop client for remote qBittorrent servers.</p>"
                          "<p>Built with Qt %2 (runtime %3).</p>"
                          "<p>Licensed under GPL-3.0-or-later. Based on the upstream "
                          "qBittorrent interface; original copyright and license terms are retained.</p>"
                          "<p><a href='https://github.com/username227/qBittorrent-remote'>Project repository</a>"
                          " · <a href='https://github.com/username227/qBittorrent-remote/blob/master/LICENSE'>License</a>"
                          "<br><a href='https://www.qbittorrent.org/'>Upstream qBittorrent</a>"
                          " · <a href='https://wiki.qbittorrent.org/'>Upstream documentation</a></p>")
            .arg(QStringLiteral(QBT_REMOTE_DISPLAY_VERSION), QStringLiteral(QT_VERSION_STR),
                 QString::fromLatin1(qVersion())));
        trackDialogGeometry(dialog, QStringLiteral("About"));
        dialog.exec();
    });
    const auto bindCommand = [this](QAction *action,
                                   Remote::RemoteSession::TorrentCommand command)
    {
        connect(action, &QAction::triggered, this, [this, command]() {
            if (const auto server = activeConnection(); server && server->connected)
                server->session->commandTorrents(command, selectedTorrentHashes());
        });
    };
    bindCommand(m_ui->actionStart, Remote::RemoteSession::TorrentCommand::Start);
    bindCommand(m_ui->actionStop, Remote::RemoteSession::TorrentCommand::Stop);
    bindCommand(m_ui->actionTopQueuePos, Remote::RemoteSession::TorrentCommand::TopPriority);
    bindCommand(m_ui->actionIncreaseQueuePos, Remote::RemoteSession::TorrentCommand::IncreasePriority);
    bindCommand(m_ui->actionDecreaseQueuePos, Remote::RemoteSession::TorrentCommand::DecreasePriority);
    bindCommand(m_ui->actionBottomQueuePos, Remote::RemoteSession::TorrentCommand::BottomPriority);

    connect(m_ui->actionDelete, &QAction::triggered, this, [this]() {
        removeRemoteTorrents(activeConnection(), selectedTorrentHashes());
    });

    // A duplicate is identified by its actual infohash in the chosen
    // server's synchronized model. Never mistake an arbitrary Web API failure
    // for a duplicate, and never route tracker changes to another server.
    const auto offerTrackerMerge = [this](const std::shared_ptr<SessionContext> &server,
                                          const TorrentIdentity &identity,
                                          bool confirm, const QJsonValue &mergeDefault) {
        if (!server || !server->connected) return false;
        const QString hash = existingHash(*server->pane->model(), identity.hashes);
        if (hash.isEmpty()) return false;

        const QJsonObject record = server->pane->model()->torrents().value(hash);
        const QJsonValue privateValue = record.value(QStringLiteral("private"));
        const QJsonValue legacyPrivate = record.value(QStringLiteral("is_private"));
        if (identity.isPrivate || privateValue.toBool() || legacyPrivate.toBool())
        {
            QMessageBox::information(this, tr("Torrent already exists"),
                tr("This torrent is already present on %1. "
                   "Trackers cannot be merged because it is a private torrent.")
                    .arg(server->profile.name));
            return true;
        }
        // A magnet's privacy is unknown until its metadata arrives.
        // Never send a tracker-changing request unless the selected server
        // explicitly reports that its existing torrent is non-private.
        if (!privateValue.isBool() && !legacyPrivate.isBool())
        {
            QMessageBox::information(this, tr("Torrent already exists"),
                tr("This torrent is already present on %1, but its private status "
                   "is not available. Trackers were not merged.")
                    .arg(server->profile.name));
            return true;
        }

        if (identity.trackers.isEmpty())
        {
            QMessageBox::information(this, tr("Torrent already exists"),
                tr("This torrent is already present on %1. "
                   "No trackers were provided to merge.").arg(server->profile.name));
            return true;
        }

        // Automatic merging is allowed only by a known true server default.
        // Recheck the selected connection and privacy after any modal prompt
        // or asynchronous preference read.
        const QPointer<MainWindow> owner(this);
        const auto merge = [owner, server, hash, identity]() {
            if (!owner || !owner->containsConnection(server) || !server->connected)
                return;
            if (existingHash(*server->pane->model(), identity.hashes) != hash)
                return; // Identity may have changed while the dialog was open.
            const auto record = server->pane->model()->torrents().value(hash);
            const auto privacy = record.value(QStringLiteral("private"));
            const auto legacy = record.value(QStringLiteral("is_private"));
            if (identity.isPrivate || privacy.toBool() || legacy.toBool()
                || (!privacy.isBool() && !legacy.isBool()))
                return;
            server->session->addTorrentTrackers(hash, identity.trackers);
        };
        if (!confirm)
        {
            if (mergeDefault.isBool())
            {
                if (mergeDefault.toBool()) merge();
            }
            else
            {
                // Direct additions have no options dialog to read defaults.
                server->session->requestPreferences(
                    [merge](const QJsonObject &values) {
                        const auto setting = values.value(QStringLiteral("merge_trackers"));
                        if (setting.isBool() && setting.toBool()) merge();
                    }, [](const QString &) {});
            }
            return true;
        }

        QMessageBox prompt(QMessageBox::Question, tr("Torrent already exists"),
            tr("This torrent is already present on %1. "
               "Do you want to merge its trackers?").arg(server->profile.name),
            QMessageBox::Yes | QMessageBox::No, this);
        prompt.setObjectName(QStringLiteral("duplicateTorrentTrackersDialog"));
        prompt.setInformativeText(tr(
            "Tracker URLs from the new torrent will be added to the existing "
            "torrent on this server. The torrent will not be added again."));
        prompt.setDefaultButton(mergeDefault.isBool() && mergeDefault.toBool()
            ? QMessageBox::Yes : QMessageBox::No);
        if (prompt.exec() == QMessageBox::Yes)
            merge();
        return true; // Duplicate was handled even when the user declined.
    };

    // Menu and desktop drops share the actual server-selecting Add Torrent
    // dialog, duplicate safeguards and authenticated remote Web API workflow.
    m_addLinks = [this, offerTrackerMerge](const QString &initialLinks,
            const std::shared_ptr<SessionContext> &server, bool forceDialog) {
        if (!containsConnection(server) || !server->connected)
            return;
        const bool showOptions = forceDialog || m_settings->value(
            QStringLiteral("Preferences/Downloads/ShowAdditionDialog"), true).toBool();
        if (!showOptions)
        {
            QString links = initialLinks;
            if (links.trimmed().isEmpty())
            {
                bool accepted = false;
                links = WideInputDialog::getMultiLineText(this, tr("Download from URLs — %1").arg(server->profile.name),
                    tr("Torrent links (one per line):"), {}, &accepted);
                if (!accepted || links.trimmed().isEmpty()) return;
            }
            if (!containsConnection(server) || !server->connected) return;
            // Filter known magnet duplicates individually even in direct
            // multi-link additions; unknown URL metadata stays server-side.
            QStringList pending;
            for (const auto &source : links.split(QLatin1Char('\n'), Qt::SkipEmptyParts))
                if (!source.trimmed().isEmpty()
                    && !offerTrackerMerge(server, magnetIdentity(source.trimmed()), false, {}))
                    pending.append(source.trimmed());
            if (!pending.isEmpty() && containsConnection(server) && server->connected)
            {
                Remote::AddTorrentOptions defaults;
                defaults.useServerDefaults = true;
                server->session->addTorrentUrls(pending.join(QLatin1Char('\n')), defaults);
            }
            return;
        }
        RemoteAddTorrentDialog dialog(*m_settings, server->profile,
            RemoteAddTorrentDialog::Source::Links, initialLinks, {}, {}, this,
            connectedServerProfiles(),
            [this](const QString &id) { return static_cast<bool>(connectedById(id)); }, {},
            [this](const QString &id) -> Remote::RemoteSession * {
                const auto target = connectedById(id);
                return target ? target->session : nullptr;
            }, {}, [this](const QString &id) -> QStringList {
                const auto target = connectedById(id);
                return target ? target->pane->categories() : QStringList{};
            }, [this](const QString &id) -> QStringList {
                const auto target = connectedById(id);
                return target ? target->pane->tagDefinitions().values() : QStringList{};
            });
        trackDialogGeometry(dialog, QStringLiteral("AddTorrent"));
        if (dialog.exec() != QDialog::Accepted)
            return;
        const auto target = connectedById(dialog.selectedServerId());
        if (!target)
        {
            QMessageBox::warning(this, tr("Server disconnected"),
                                 tr("The selected server disconnected before the torrent "
                                    "could be submitted. Nothing was added."));
            return;
        }
        const auto options = dialog.options();
        if (!options.filePriorities.isEmpty())
        {
            // Explicit pre-add selection must never be repurposed as a duplicate tracker merge.
            const auto hashes = dialog.previewHashes();
            for (const auto &hash : hashes)
                if (!existingHash(*target->pane->model(), {hash}).isEmpty())
                {
                    QMessageBox::warning(this, tr("Torrent already exists"), tr("Change file priorities in the existing torrent's Content tab. Nothing was added."));
                    return;
                }
            target->session->addTorrentUrls(dialog.links(), options);
            return;
        }
        const bool confirm = m_settings->value(
            QStringLiteral("Preferences/Downloads/ConfirmMergeTrackers"), true).toBool();
        QStringList pending;
        for (const auto &source : dialog.links().split(QLatin1Char('\n'), Qt::SkipEmptyParts))
            if (!source.trimmed().isEmpty()
                && !offerTrackerMerge(target, magnetIdentity(source.trimmed()), confirm,
                                      dialog.mergeTrackersDefault()))
                pending.append(source.trimmed());
        if (!pending.isEmpty() && containsConnection(target) && target->connected)
            target->session->addTorrentUrls(pending.join(QLatin1Char('\n')), dialog.options());
    };
    connect(m_ui->actionDownloadFromURL, &QAction::triggered,
            this, [this]() { queueTorrentAddition({}, true); });

    m_addTorrentFiles = [this, offerTrackerMerge](const QStringList &filenames,
            const std::shared_ptr<SessionContext> &server, bool forceDialog) {
        if (!containsConnection(server) || !server->connected || filenames.isEmpty()) return;

        QList<Remote::TorrentUpload> uploads;
        uploads.reserve(filenames.size());
        QList<OriginalTorrentFile> originals;
        originals.reserve(filenames.size());
        const bool deleteOriginal = m_settings->value(
            QStringLiteral("Preferences/Downloads/DeleteOriginalTorrent"), false).toBool();
        const bool deleteCancelled = deleteOriginal && m_settings->value(
            QStringLiteral("Preferences/Downloads/DeleteCancelledTorrent"), false).toBool();
        constexpr qint64 maxSingleBytes = 32LL * 1024 * 1024;
        constexpr qint64 maxBatchBytes = 128LL * 1024 * 1024;
        qint64 totalBytes = 0;
        for (const QString &filename : filenames)
        {
            QFileInfo before(filename);
            if (deleteOriginal) before.stat();
            QFile file(filename);
            if (!file.open(QIODevice::ReadOnly))
            {
                QMessageBox::warning(this, tr("Cannot open torrent file"),
                    tr("Cannot read %1: %2").arg(filename, file.errorString()));
                return;
            }
            const qint64 size = file.size();
            if (size <= 0 || size > maxSingleBytes
                || totalBytes > maxBatchBytes - size)
            {
                QMessageBox::warning(this, tr("Invalid torrent metadata"),
                    tr("%1 is empty, exceeds 32 MiB, or exceeds the 128 MiB batch limit.")
                        .arg(filename));
                return; // Reject the whole batch, no partial submissions.
            }
            const QByteArray contents = file.readAll();
            if (contents.size() != size)
            {
                QMessageBox::warning(this, tr("Cannot read torrent file"),
                    tr("Could not read all the metadata in %1.").arg(filename));
                return;
            }
            totalBytes += size;
            uploads.append({QFileInfo(filename).fileName(), contents});
            OriginalTorrentFile original;
            if (deleteOriginal && before.isFile() && !before.isSymLink())
            {
                original.path = before.absoluteFilePath();
                original.canonicalPath = before.canonicalFilePath();
                original.modified = before.lastModified();
                original.size = contents.size();
                original.digest = QCryptographicHash::hash(contents, QCryptographicHash::Sha256);
                Remote::TorrentMetadata metadata;
                if (Remote::TorrentMetadataReader::read(contents, metadata))
                {
                    if (!metadata.infoHashV1.isEmpty()) original.hashes.append(metadata.infoHashV1);
                    if (!metadata.infoHashV2.isEmpty()) original.hashes.append(metadata.infoHashV2);
                }
            }
            originals.append(original);
        }
        if (uploads.size() > 256)
        {
            QMessageBox::warning(this, tr("Too many torrent files"),
                tr("Select no more than 256 .torrent files at once."));
            return;
        }

        if (!containsConnection(server) || !server->connected) return;
        const bool batch = uploads.size() > 1;
        const bool showOptions = forceDialog || m_settings->value(
            QStringLiteral("Preferences/Downloads/ShowAdditionDialog"), true).toBool();
        const bool confirm = showOptions && m_settings->value(
            QStringLiteral("Preferences/Downloads/ConfirmMergeTrackers"), true).toBool();
        auto target = server;
        Remote::AddTorrentOptions options;
        QJsonValue mergeDefault(QJsonValue::Undefined);
        bool removeAfterAdd = deleteOriginal;
        if (showOptions)
        {
            RemoteAddTorrentDialog dialog(*m_settings, server->profile,
                batch ? RemoteAddTorrentDialog::Source::TorrentFiles
                      : RemoteAddTorrentDialog::Source::TorrentFile,
                {}, batch ? QString() : uploads.first().filename,
                batch ? QByteArray() : uploads.first().contents,
                this, connectedServerProfiles(),
                [this](const QString &id) { return static_cast<bool>(connectedById(id)); },
                batch ? uploads : QList<Remote::TorrentUpload>{},
                [this](const QString &id) -> Remote::RemoteSession * {
                    const auto target = connectedById(id);
                    return target ? target->session : nullptr;
                }, {}, [this](const QString &id) -> QStringList {
                    const auto target = connectedById(id);
                    return target ? target->pane->categories() : QStringList{};
                }, [this](const QString &id) -> QStringList {
                    const auto target = connectedById(id);
                    return target ? target->pane->tagDefinitions().values() : QStringList{};
                });
            trackDialogGeometry(dialog, QStringLiteral("AddTorrent"));
            if (dialog.exec() != QDialog::Accepted)
            {
                // Programmatic rejection, window close, and shutdown are
                // not explicit permission to delete unsubmitted metadata.
                if (deleteCancelled && dialog.explicitlyCancelled()
                    && !dialog.keepOriginalTorrentFiles())
                {
                    int retained = 0;
                    for (const auto &original : originals)
                        if (!removeUnchangedOriginal(original)) ++retained;
                    if (retained)
                        statusBar()->showMessage(tr("%1 original .torrent file(s) retained because they changed or could not be deleted.").arg(retained), 8000);
                }
                return;
            }
            removeAfterAdd = deleteOriginal && !dialog.keepOriginalTorrentFiles();
            target = connectedById(dialog.selectedServerId());
            if (!target)
            {
                QMessageBox::warning(this, tr("Server disconnected"),
                    tr("The selected server disconnected before the torrents could be submitted. Nothing was added."));
                return;
            }
            options = dialog.options();
            mergeDefault = dialog.mergeTrackersDefault();
        }
        else
            options.useServerDefaults = true;

        // HTTP success alone does not identify which files were accepted.
        // Only queue deletion after acceptance, with a complete pre-upload
        // model showing that each candidate was absent. Subsequent sync on
        // this exact session must show every submitted infohash.
        const auto submit = [this, target, options, removeAfterAdd](
            const QList<Remote::TorrentUpload> &files,
            const QList<OriginalTorrentFile> &candidates) {
            if (!containsConnection(target) || !target->connected) return;
            bool verify = removeAfterAdd && !candidates.isEmpty()
                && candidates.size() == files.size() && target->pane->model()->hasFullSync();
            for (const auto &original : candidates)
                if (!knownAbsentForDeletion(*target->pane->model(), original.hashes))
                    verify = false;
            if (!verify)
            {
                target->session->addTorrentFiles(files, options);
                return;
            }
            const QPointer<MainWindow> owner(this);
            const std::weak_ptr<SessionContext> weakTarget(target);
            target->session->addTorrentFiles(files, options, [owner, weakTarget, candidates]() {
                const auto live = weakTarget.lock();
                if (!owner || !live || !owner->containsConnection(live) || !live->connected)
                    return;
                live->pendingOriginalDeletions.append(PendingOriginalDeletion{candidates});
            });
        };

        if (!batch)
        {
            // Preserve the single-file duplicate tracker-merge workflow.
            Remote::TorrentMetadata metadata;
            if (Remote::TorrentMetadataReader::read(uploads.first().contents, metadata))
            {
                TorrentIdentity identity;
                if (!metadata.infoHashV1.isEmpty()) identity.hashes.append(metadata.infoHashV1);
                if (!metadata.infoHashV2.isEmpty()) identity.hashes.append(metadata.infoHashV2);
                identity.trackers = metadata.trackers;
                identity.isPrivate = metadata.isPrivate;
                const QString existing = existingHash(*target->pane->model(), identity.hashes);
                const bool attachMetadata = !existing.isEmpty()
                    && needsMetadataAttachment(target->pane->model()->torrents().value(existing),
                                               target->session->capabilities());
                if (!options.filePriorities.isEmpty() && !existing.isEmpty())
                {
                    QMessageBox::warning(this, tr("Torrent already exists"),
                        tr("Change file priorities in the existing torrent's Content tab. Nothing was added."));
                    return;
                }
                if (!attachMetadata && offerTrackerMerge(target, identity, confirm, mergeDefault))
                    return;
            }
            submit(uploads, originals);
            return;
        }

        // Batch submission is one request with shared options. Validate all
        // metadata first so one malformed file cannot reject the entire POST.
        // The server can change in the dialog, so detect duplicates only
        // against the *chosen* remote session after the user accepts.
        QList<Remote::TorrentUpload> toUpload;
        QList<OriginalTorrentFile> submittedOriginals;
        QSet<QString> hashesSeen;
        QStringList skipped;
        for (qsizetype index = 0; index < uploads.size(); ++index)
        {
            const Remote::TorrentUpload &upload = uploads.at(index);
            Remote::TorrentMetadata metadata;
            QString error;
            if (!Remote::TorrentMetadataReader::read(upload.contents, metadata, &error)
                || (metadata.infoHashV1.isEmpty() && metadata.infoHashV2.isEmpty()))
            {
                QMessageBox::warning(this, tr("Invalid torrent file"),
                    tr("%1 could not be decoded: %2. No files were uploaded.")
                        .arg(upload.filename, error));
                return;
            }
            TorrentIdentity identity;
            if (!metadata.infoHashV1.isEmpty()) identity.hashes.append(metadata.infoHashV1);
            if (!metadata.infoHashV2.isEmpty()) identity.hashes.append(metadata.infoHashV2);
            const QString existing = existingHash(*target->pane->model(), identity.hashes);
            bool duplicate = !existing.isEmpty()
                && !needsMetadataAttachment(target->pane->model()->torrents().value(existing),
                                            target->session->capabilities());
            for (const QString &hash : identity.hashes)
                duplicate = duplicate || hashesSeen.contains(hash);
            if (duplicate)
            {
                skipped.append(upload.filename);
                continue;
            }
            for (const QString &hash : identity.hashes)
                hashesSeen.insert(hash);
            toUpload.append(upload);
            submittedOriginals.append(originals.at(index));
        }
        if (!skipped.isEmpty())
        {
            const QString explanation = tr(
                "%1 torrent(s) already exist on %2 or are duplicates in this batch. "
                "They will not be uploaded or have trackers modified.")
                .arg(skipped.size()).arg(target->profile.name);
            if (toUpload.isEmpty())
            {
                QMessageBox::information(this, tr("No new torrents"), explanation);
                return;
            }
            QMessageBox::information(this, tr("Skipping duplicate torrents"),
                explanation + tr("\n\nUploading the remaining %1 torrent(s).")
                    .arg(toUpload.size()));
        }
        if (!containsConnection(target) || !target->connected)
            return;
        submit(toUpload, submittedOriginals);
    };
    connect(m_ui->actionOpen, &QAction::triggered, this, [this]() {
        if (!activeConnection()) return;
        QFileDialog picker(this, tr("Select local .torrent metadata"));
        picker.setObjectName(QStringLiteral("addTorrentFileDialog"));
        picker.setFileMode(QFileDialog::ExistingFiles);
        picker.setNameFilters({tr("Torrent files (*.torrent)"), tr("All files (*)")});
        trackDialogGeometry(picker, QStringLiteral("SelectTorrentFile"));
        if (picker.exec() == QDialog::Accepted)
            queueTorrentAddition(picker.selectedFiles(), false);
    });
}



void MainWindow::enableTorrentDrops(QWidget *widget)
{
    widget->setAcceptDrops(true);
    widget->installEventFilter(this);
}

bool MainWindow::eventFilter(QObject *watched, QEvent *event)
{
    if (m_interfaceLocked)
        return filterLockedEvent(watched, event);
    if ((watched == m_downloadRateLabel || watched == m_uploadRateLabel
            || watched == m_serverFreeSpaceLabel || watched == m_dhtLabel)
        && (event->type() == QEvent::FontChange
            || event->type() == QEvent::StyleChange
            || event->type() == QEvent::LocaleChange))
    {
        // Parent font events can arrive before propagation to child labels.
        // Measure after the labels have processed their own change events.
        QTimer::singleShot(0, this, [this]() { updateStatusBarFieldWidths(); });
    }
    if (event->type() == QEvent::DragEnter || event->type() == QEvent::DragMove
        || event->type() == QEvent::Drop)
    {
        const QMimeData *mime = nullptr;
        if (event->type() == QEvent::DragEnter)
            mime = static_cast<QDragEnterEvent *>(event)->mimeData();
        else if (event->type() == QEvent::DragMove)
            mime = static_cast<QDragMoveEvent *>(event)->mimeData();
        else
            mime = static_cast<QDropEvent *>(event)->mimeData();
        const DroppedTorrentSources sources = droppedTorrentSources(mime);
        const auto server = activeConnection();
        if (server && server->connected && sources.valid())
        {
            if (event->type() == QEvent::DragEnter)
                static_cast<QDragEnterEvent *>(event)->acceptProposedAction();
            else if (event->type() == QEvent::DragMove)
                static_cast<QDragMoveEvent *>(event)->acceptProposedAction();
            else
            {
                auto *drop = static_cast<QDropEvent *>(event);
                drop->setDropAction(Qt::CopyAction);
                drop->accept();
                if (!sources.files.isEmpty())
                    queueTorrentAddition(sources.files, false);
                else if (!sources.links.isEmpty())
                    queueTorrentAddition(sources.links, true);
            }
            return true;
        }
    }
    return QMainWindow::eventFilter(watched, event);
}

void MainWindow::openPreferences(const std::shared_ptr<SessionContext> &server)
{
    if (server && !containsConnection(server))
        return;
    const QString profileId = server ? server->profile.id : m_preferredServerId;
    RemotePreferencesDialog dialog(*m_settings, profileId, this,
                                  server && server->connected ? server->session : nullptr,
                                  server && server->connected ? server->pane->model() : nullptr,
                                  server && server->connected ? server->version : QString(),
                                  [this](const QString &id) -> Remote::RemoteSession * {
        for (const auto &candidate : m_connections)
            if (candidate->profile.id == id && candidate->connected)
                return candidate->session;
        return nullptr;
    });
    connect(&dialog, &RemotePreferencesDialog::localBehaviorApplied,
            this, &MainWindow::applyLocalBehaviorPreferences);
    QString newUrl, newUsername, newPassword, fingerprint;
    bool securityOnly = false;
    connect(&dialog, &RemotePreferencesDialog::webUITransitionVerified, this,
        [&](const QString &url, const QString &username, const QString &password, const QString &pin, bool policyOnly) {
            newUrl = url; newUsername = username; newPassword = password; fingerprint = pin;
            securityOnly = policyOnly;
        });
    trackDialogGeometry(dialog, QStringLiteral("Preferences"));
    const int result = dialog.exec();
    if (result == QDialog::Accepted && server && containsConnection(server) && !newUrl.isEmpty())
    {
        const auto previous = server->profile;
        auto profile = previous;
        profile.url = newUrl;
        profile.username = newUsername;
        Remote::ProfileStore store(*m_settings);
        if (!securityOnly && !store.saveVerifiedWebUITransition(profile, previous))
            QMessageBox::warning(this, tr("Cannot save changed connection"),
                tr("The new connection was verified, but the local profile could not be updated. Use Reconnect to enter the new settings."));
        else if (!fingerprint.isEmpty() && !store.trustCertificate(profile, fingerprint))
            QMessageBox::warning(this, tr("Cannot save certificate trust"),
                tr("The new profile was saved, but certificate trust could not be saved. Use Reconnect and verify the certificate again."));
        else
        {
            // Even a password-only change must create a fresh login.
            disconnectConnection(server, tr("WebUI connection settings changed."));
            connectToProfile(profile, newPassword, previous, securityOnly);
        }
        newPassword.clear();
    }
    refreshContentPathMappings();
}

void MainWindow::refreshContentPathMappings()
{
    const Remote::PathMappingStore store(*m_settings);
    for (const auto &connection : m_connections)
        connection->pane->setContentPathMappings(store.mappings(connection->profile.id));
}

void MainWindow::setSelectedTorrentLocation()
{
    const auto connection = activeConnection();
    if (!connection || !connection->connected)
        return;
    const QStringList hashes = selectedTorrentHashes();
    if (hashes.isEmpty())
        return;

    // Present only a destination belonging to this server. Several torrents
    // with different old paths intentionally have no misleading default.
    QString previousPath;
    bool first = true;
    for (const QString &hash : hashes)
    {
        const QString path = connection->pane->model()->torrents().value(hash)
            .value(QStringLiteral("save_path")).toString();
        if (first)
        {
            previousPath = path;
            first = false;
        }
        else if (previousPath != path)
        {
            previousPath.clear();
            break;
        }
    }

    const Remote::PathMappingStore store(*m_settings);
    const auto mappings = store.mappings(connection->profile.id);

    // Browse the owning server directly or translate a configured local mount.
    QDialog dialog(this);
    dialog.setObjectName(QStringLiteral("setTorrentLocationDialog"));
    dialog.setWindowTitle(tr("Set Location"));
    dialog.setMinimumWidth(480);
    auto *layout = new QVBoxLayout(&dialog);
    auto *label = new QLabel(tr("New save path on %1:")
        .arg(connection->profile.name), &dialog);
    layout->addWidget(label);
    auto *destination = new RemoteFileSystemPathComboEdit(&dialog);
    destination->setObjectName(QStringLiteral("setTorrentLocationSelector"));
    destination->comboBox()->setObjectName(QStringLiteral("remoteSetLocationPath"));
    destination->setInsertPolicy(QComboBox::NoInsert);
    destination->setToolTip(tr("Enter an absolute path on the remote server "
        "(for example /share/Downloads), or use remote or mapped local browsing."));
    for (const auto &mapping : mappings)
        destination->addItem(mapping.remoteRoot);
    destination->setCurrentIndex(-1);
    destination->setEditText(previousPath);
    destination->setProperty("explicitRemotePath", previousPath);
    destination->configureDirectoryBrowse(*m_settings, connection->profile.id,
        connection->profile.name, connection->session, mappings, true);
    layout->addWidget(destination);
    auto *warning = new QLabel(tr(
        "qBittorrent will move the selected torrents' data on the remote "
        "server. The destination must be writable on that server."), &dialog);
    warning->setWordWrap(true);
    layout->addWidget(warning);

    auto *buttons = new QDialogButtonBox(
        QDialogButtonBox::Ok | QDialogButtonBox::Cancel, &dialog);
    buttons->setObjectName(QStringLiteral("setTorrentLocationButtons"));
    layout->addWidget(buttons);
    connect(buttons, &QDialogButtonBox::rejected, &dialog, &QDialog::reject);
    QString chosenLocation;
    connect(buttons, &QDialogButtonBox::accepted, &dialog, [&, this]() {
        const QString input = destination->currentText().trimmed();
        const QString mapped = Remote::PathMappingStore::toRemote(input, mappings);
        const QString remote = destination->property("explicitRemotePath").toString() == input
            || mapped.isEmpty() ? input : mapped;
        if (!Remote::ServerPath::isNonRootAbsolute(remote))
        {
            QMessageBox::warning(&dialog, tr("Invalid remote location"),
                tr("Enter a non-root absolute server path on %1, or browse a mapped "
                   "local NAS folder.").arg(connection->profile.name));
            return;
        }
        chosenLocation = remote;
        dialog.accept();
    });
    DialogSizing::widen(dialog);
    if (dialog.exec() != QDialog::Accepted || chosenLocation == previousPath)
        return;

    // The user may have changed tabs or disconnected while the modal dialog
    // was open. Never relocate torrents on a different remote server.
    if (!containsConnection(connection) || !connection->connected
        || activeConnection() != connection || selectedTorrentHashes() != hashes)
        return;
    connection->session->setTorrentLocation(hashes, chosenLocation);
}

void MainWindow::openSelectedTorrentDestinations()
{
    const auto connection = activeConnection();
    if (!connection || !connection->connected)
        return;
    const QStringList hashes = selectedTorrentHashes();
    if (hashes.isEmpty())
        return;

    const Remote::PathMappingStore store(*m_settings);
    const auto mappings = store.mappings(connection->profile.id);
    QSet<QString> opened;
    QStringList unavailable;

    // A qBittorrent remote path is not directly accessible on the desktop.
    // Open only an existing local mount covered by this server's mappings.
    for (const QString &hash : hashes)
    {
        const QJsonObject record = connection->pane->model()->torrents().value(hash);
        if (record.isEmpty())
            continue;

        const QString content = record.value(QStringLiteral("content_path")).toString();
        const QString save = record.value(QStringLiteral("save_path")).toString();
        QStringList candidates;
        if (!content.isEmpty()) candidates.append(content);
        if (!save.isEmpty() && save != content) candidates.append(save);

        QString destination;
        for (const QString &remote : candidates)
        {
            const QString local = Remote::PathMappingStore::toLocal(remote, mappings);
            if (local.isEmpty())
                continue;
            const QFileInfo localInfo(local);
            if (localInfo.isDir())
                destination = localInfo.absoluteFilePath();
            else if (localInfo.isFile())
                destination = localInfo.absolutePath(); // Reveal single-file location.
            if (!destination.isEmpty())
                break;
        }

        if (destination.isEmpty())
        {
            unavailable.append(record.value(QStringLiteral("name")).toString(hash));
            continue;
        }
        const QString normalized = QDir::cleanPath(destination);
        if (opened.contains(normalized))
            continue;
        opened.insert(normalized);
        if (!QDesktopServices::openUrl(QUrl::fromLocalFile(normalized)))
            unavailable.append(record.value(QStringLiteral("name")).toString(hash));
    }

    if (!unavailable.isEmpty())
        QMessageBox::information(this, tr("Cannot open destination folder"),
            tr("No accessible local mapped folder was found for:\n%1\n\n"
               "Check the mounted NAS share and its mapping under "
               "Preferences → Servers. The remote torrent location was not changed.")
                .arg(unavailable.join(QLatin1Char('\n'))));
}

QStringList MainWindow::selectedTorrentHashes() const
{
    const auto server = activeConnection();
    if (!server || !server->connected)
        return {};

    const ServerPane *pane = server->pane;
    if (!pane->isTransfersSelected()) return {};
    auto *selection = pane->table()->selectionModel();
    if (!selection)
        return {};

    QSet<QString> seen;
    QStringList hashes;
    for (const QModelIndex &selected : selection->selectedRows())
    {
        const QModelIndex source = pane->proxy()->mapToSource(selected);
        const QString hash = pane->model()->hashForRow(source.row());
        if (!hash.isEmpty() && !seen.contains(hash))
        {
            seen.insert(hash);
            hashes.append(hash);
        }
    }
    return hashes;
}

void MainWindow::updateTorrentActionState()
{
    const auto server = activeConnection();
    const bool ready = server && server->connected;
    const bool selected = ready && !selectedTorrentHashes().isEmpty();

    m_ui->actionOpen->setEnabled(ready);
    m_ui->actionDownloadFromURL->setEnabled(ready);
    using Feature = Remote::ServerCapabilities::Feature;
    const auto gate = [ready, &server](QAction *action, Feature feature) {
        action->setEnabled(ready && server->session->capabilities().status(feature)
            == Remote::ServerCapabilities::Status::Supported);
        action->setToolTip(ready ? server->session->capabilities().unavailableReason(feature) : QString());
    };
    gate(m_ui->actionCreateTorrent, Feature::TorrentCreator);
    m_ui->actionStatistics->setEnabled(ready);
    gate(m_ui->actionManageCookies, Feature::DownloadCookies);
    const auto sessionState = ready ? server->pane->serverState().value("session_state") : QJsonValue();
    const bool sessionSupported = ready && sessionState.isBool()
        && server->session->capabilities().status(Remote::ServerCapabilities::Feature::SessionPause)
            == Remote::ServerCapabilities::Status::Supported;
    QString sessionReason = ready ? server->session->capabilities().unavailableReason(
        Remote::ServerCapabilities::Feature::SessionPause) : QString();
    if (ready && sessionReason.isEmpty() && !sessionState.isBool())
        sessionReason = tr("The server has not reported its session pause state.");
    m_ui->actionPauseSession->setToolTip(sessionReason);
    m_ui->actionResumeSession->setToolTip(sessionReason);
    const bool paused = sessionSupported && sessionState.toBool();
    // Preserve the native menu location even when this server cannot
    // provide session control. Unknown state is not a running session.
    m_ui->actionPauseSession->setVisible(!paused);
    m_ui->actionPauseSession->setEnabled(sessionSupported && !paused);
    m_ui->actionResumeSession->setVisible(paused);
    m_ui->actionResumeSession->setEnabled(sessionSupported && paused);
    m_ui->actionOpenDestinationFolder->setEnabled(selected);
    m_ui->actionDelete->setEnabled(selected);
    const bool startStopSupported = ready && server->session->capabilities().status(
        Remote::ServerCapabilities::Feature::TorrentStartStop) == Remote::ServerCapabilities::Status::Supported;
    for (QAction *action : {m_ui->actionStart, m_ui->actionStop})
    {
        action->setEnabled(selected && startStopSupported);
        action->setToolTip(ready ? server->session->capabilities().unavailableReason(
            Feature::TorrentStartStop) : QString());
    }
    const bool queueing = ready && server->pane->queueingEnabled();
    bool incomplete = false;
    if (queueing && selected)
        for (const auto &hash : selectedTorrentHashes())
        {
            const auto progress = server->pane->model()->torrents().value(hash).value("progress");
            if (progress.isDouble() && progress.toDouble() < 1.0) { incomplete = true; break; }
        }
    for (auto *action : {m_ui->actionTopQueuePos, m_ui->actionIncreaseQueuePos,
                         m_ui->actionDecreaseQueuePos, m_ui->actionBottomQueuePos})
        action->setEnabled(queueing && incomplete);
    for (auto *action : m_queueToolbarActions)
    {
        action->setVisible(queueing);
        action->setEnabled(queueing && incomplete);
    }
    if (m_queueToolbarSeparator) m_queueToolbarSeparator->setVisible(queueing);
}

std::shared_ptr<MainWindow::SessionContext> MainWindow::activeConnection() const
{
    if (!m_views)
        return {};
    QWidget *current = m_views->currentWidget();
    for (const auto &connection : m_connections)
    {
        if (connection->pane == current)
            return connection;
    }
    return {};
}

bool MainWindow::containsConnection(const std::shared_ptr<SessionContext> &connection) const
{
    return m_connections.contains(connection);
}

std::shared_ptr<MainWindow::SessionContext> MainWindow::connectedById(const QString &id) const
{
    for (const auto &connection : m_connections)
        if (connection->connected && connection->profile.id == id)
            return connection;
    return {};
}

QList<Remote::ServerProfile> MainWindow::connectedServerProfiles() const
{
    QList<Remote::ServerProfile> profiles;
    for (const auto &connection : m_connections)
        if (connection->connected)
            profiles.append(connection->profile);
    return profiles;
}

ServerPane *MainWindow::activePane() const
{
    return m_views ? static_cast<ServerPane *>(m_views->currentWidget()) : nullptr;
}

void MainWindow::updateTorrentCount()
{
    if (!m_torrentCountLabel)
        return;
    const auto connection = activeConnection();
    if (!connection || !connection->connected || !connection->pane)
    {
        m_torrentCountLabel->setText(tr("Torrents: —"));
        m_torrentCountLabel->setToolTip(tr("Torrents visible after all filters / total on the selected server"));
        return;
    }
    const auto *pane = connection->pane;
    // The proxy applies directory/status/category/tag/tracker/search filters;
    // the source owns every synchronized torrent, even if currently hidden.
    m_torrentCountLabel->setText(tr("Torrents: %1 / %2")
        .arg(pane->proxy()->rowCount())
        .arg(pane->model()->rowCount()));
    m_torrentCountLabel->setToolTip(m_torrentCountLabel->text() + QLatin1Char('\n')
        + tr("Torrents visible after all filters / total on the selected server"));
}

void MainWindow::applyLocalBehaviorPreferences()
{
    updateTraySettings();
    const bool decimal = m_settings->value(QStringLiteral("Preferences/Behavior/DecimalUnits"), false).toBool();
    const bool unitsChanged = BytePresentation::decimalUnits != decimal;
    BytePresentation::decimalUnits = decimal;
    const int refreshInterval = m_settings->value(QStringLiteral("Preferences/Advanced/RefreshInterval"), 2000).toInt();
    const bool speedGraphs = m_settings->value(QStringLiteral("Preferences/Advanced/EnableSpeedGraphs"), true).toBool();
    const bool menuIcons = m_settings->value(QStringLiteral("Preferences/Advanced/EnableMenuIcons"), true).toBool();
    QCoreApplication::setAttribute(Qt::AA_DontShowIconsInMenus, !menuIcons);
    for (auto *menu : findChildren<QMenu *>()) menu->updateGeometry();
    if (m_completionNotifier)
        m_completionNotifier->setTimeout(m_settings->value(QStringLiteral("Preferences/Advanced/NotificationTimeout"), -1).toInt());
    const bool contentDrag = m_settings->value(
        QStringLiteral("Preferences/Behavior/TorrentContentDragEnabled"), true).toBool();
    const bool contentDoubleClickRename = m_settings->value(
        QStringLiteral("Preferences/Behavior/ContentDoubleClick"), QStringLiteral("open")).toString() == QLatin1String("rename");
    const bool contentOpenByEnter = m_settings->value(
        QStringLiteral("Preferences/Behavior/ContentOpenByEnter"), true).toBool();
    const bool stateColors = m_settings->value(
        QStringLiteral("Preferences/Behavior/StateColors"), true).toBool();
    const bool progressColor = m_settings->value(
        QStringLiteral("Preferences/Behavior/ProgressFollowsState"), false).toBool();
    const bool separateTracker = m_settings->value(
        QStringLiteral("Preferences/Behavior/SeparateTrackerStatus"), false).toBool();
    const bool alternating = m_settings->value(
        QStringLiteral("Preferences/Behavior/AlternatingRows"), true).toBool();
    const bool hideZero = m_settings->value(
        QStringLiteral("Preferences/Behavior/HideZero"), false).toBool();
    const int mode = m_settings->value(
        QStringLiteral("Preferences/Behavior/HideZeroMode"), 0).toInt();

    const bool hideZeroStatus = m_settings->value(
        QStringLiteral("Preferences/Behavior/HideZeroStatusFilters"), false).toBool();
    const bool rssImages = m_settings->value(QStringLiteral("Preferences/RSS/LoadExternalImages"), false).toBool();
    const bool fullTrackerUrl = m_settings->value(QStringLiteral("Preferences/Behavior/FullTrackerURL"), false).toBool();
    const QString dateFormat = m_settings->value(QStringLiteral("Preferences/Behavior/DateFormat")).toString();
    const auto apply = [alternating, hideZero, mode, hideZeroStatus,
                        stateColors, progressColor, separateTracker, contentDrag, contentDoubleClickRename,
                        contentOpenByEnter, rssImages, speedGraphs,
                        fullTrackerUrl, dateFormat, unitsChanged](ServerPane *pane) {
        if (!pane)
            return;
        pane->table()->setAlternatingRowColors(alternating);
        pane->model()->setHideZeroValues(hideZero, mode);
        pane->setPresentation(fullTrackerUrl, dateFormat);
        if (unitsChanged) pane->refreshBytePresentation();
        pane->sidebar()->setHideZeroStatusFilters(hideZeroStatus);
        pane->model()->setUseStateColors(stateColors);
        pane->setProgressFollowsStateColors(progressColor);
        pane->setContentDragEnabled(contentDrag);
        pane->setContentInteraction(contentDoubleClickRename, contentOpenByEnter);
        pane->setRssLoadExternalImages(rssImages);
        pane->setSpeedGraphsEnabled(speedGraphs);
        pane->setSeparateTrackerStatusFilter(separateTracker);
    };
    apply(m_emptyPane);
    for (const auto &connection : m_connections)
    {
        apply(connection->pane);
        if (connection->session) connection->session->setRefreshInterval(refreshInterval);
        if (unitsChanged && connection->statistics)
            connection->statistics->updateStatistics(connection->pane->serverState());
    }
    if (unitsChanged)
    {
        const auto connection = activeConnection();
        updateTransferRates(connection && connection->connected ? connection->pane : nullptr);
        updateStatusBarFieldWidths();
    }
    updateServerFreeSpace();
}

void MainWindow::setupTray()
{
    m_trayIcon = new QSystemTrayIcon(this);
    m_trayIcon->setObjectName(QStringLiteral("remoteTrayIcon"));
    m_trayMenu = new QMenu(this);
    m_trayMenu->setObjectName(QStringLiteral("remoteTrayMenu"));
    // This is the upstream 5.3.0 tray layout, using the exact native
    // .ui QActions and their icons. The active remote profile supplies each
    // session operation; a hidden window must still be able to use the menu.
    m_trayToggleAction = m_trayMenu->addAction(tr("Show"));
    m_trayToggleAction->setObjectName(QStringLiteral("trayShowWindow"));
    connect(m_trayToggleAction, &QAction::triggered, this, [this]() {
        if (m_interfaceLocked) { showUnlockScreen(); return; }
        if (!isVisible() || isMinimized())
        {
            if (m_wasMaximizedBeforeTray) showMaximized();
            else showNormal();
        }
        raise();
        activateWindow();
    });
    m_trayMenu->addSeparator();
    m_trayMenu->addAction(m_ui->actionOpen);
    m_trayMenu->addAction(m_ui->actionDownloadFromURL);
    m_trayMenu->addSeparator();
    m_trayMenu->addAction(m_ui->actionUseAlternativeSpeedLimits);
    m_trayMenu->addAction(m_ui->actionSetGlobalSpeedLimits);
    m_trayMenu->addSeparator();
    // Remote-safe substitute for upstream Pause Session: close one desktop
    // connection without pausing or altering any torrent on the NAS.
    m_trayDisconnectMenu = m_trayMenu->addMenu(
        upstreamIcon("disconnected"), tr("Disconnect from Server"));
    m_trayDisconnectMenu->setObjectName(QStringLiteral("trayDisconnectMenu"));
    connect(m_trayDisconnectMenu, &QMenu::aboutToShow,
            this, &MainWindow::refreshTrayDisconnectMenu);
    m_trayMenu->addSeparator();
    m_trayMenu->addAction(m_ui->actionLock);
    m_trayMenu->addAction(m_ui->actionExit);
    m_trayIcon->setContextMenu(m_trayMenu);
    updateTrayActionState();
    m_trayIcon->setToolTip(tr("qBittorrent Remote"));
    connect(m_trayIcon, &QSystemTrayIcon::activated, this,
            [this](QSystemTrayIcon::ActivationReason reason) {
                if (reason == QSystemTrayIcon::Trigger
                    || reason == QSystemTrayIcon::DoubleClick)
                    toggleWindowFromTray();
            });
}

void MainWindow::updateTrayActionState()
{
    if (!m_ui || !m_ui->actionUseAlternativeSpeedLimits)
        return;
    const auto server = activeConnection();
    const bool ready = server && server->connected;
    const bool altKnown = ready && server->altSpeedModeKnown;
    m_ui->actionSetGlobalSpeedLimits->setEnabled(ready);
    const QString altReason = ready ? server->session->capabilities().unavailableReason(
        Remote::ServerCapabilities::Feature::AlternativeSpeedMode) : QString();
    m_ui->actionUseAlternativeSpeedLimits->setEnabled(altKnown && altReason.isEmpty());
    m_ui->actionUseAlternativeSpeedLimits->setToolTip(altReason);
    {
        QSignalBlocker blocker(m_ui->actionUseAlternativeSpeedLimits);
        m_ui->actionUseAlternativeSpeedLimits->setChecked(
            altKnown && server->altSpeedMode);
    }
    updateStatusBarIndicators();
    if (m_trayDisconnectMenu)
    {
        const bool anyConnected = std::any_of(m_connections.cbegin(), m_connections.cend(),
            [](const auto &connection) { return connection && (connection->session || connection->retryTimer->isActive()); });
        m_trayDisconnectMenu->setEnabled(anyConnected);
    }
}

void MainWindow::updateStatusBarIndicators()
{
    if (!m_connectionStatusLabel || !m_alternativeSpeedButton)
        return;
    const auto server = activeConnection();
    const bool ready = server && server->connected;
    const QString status = ready ? server->pane->connectionStatus() : QString();
    const char *connectionIcon = "disconnected";
    QString explanation;
    if (!ready)
        explanation = server && server->session
            ? (server->recovering ? tr("Reconnecting to %1...") : tr("Connecting to %1...")).arg(server->profile.name)
            : server ? disconnectedStatus(*server) : tr("Not connected to a server");
    else if (status == QLatin1String("connected"))
    {
        connectionIcon = "connected";
        explanation = tr("Online");
    }
    else if (status == QLatin1String("firewalled"))
    {
        connectionIcon = "firewalled";
        explanation = tr("No direct connections. This may indicate network configuration problems.");
    }
    else if (status == QLatin1String("disconnected"))
        explanation = tr("Offline. This usually means that qBittorrent failed to listen on the selected port for incoming connections.");
    else
        explanation = tr("BitTorrent connectivity has not been reported by the selected server.");
    m_connectionStatusLabel->setPixmap(upstreamIcon(connectionIcon).pixmap(
        m_alternativeSpeedButton->iconSize(), devicePixelRatioF()));
    m_connectionStatusLabel->setToolTip(tr("<b>Connection Status:</b><br>%1").arg(explanation.toHtmlEscaped()));
    m_connectionStatusLabel->setAccessibleDescription(explanation);

    const bool known = ready && server->altSpeedModeKnown;
    const bool alternative = known && server->altSpeedMode;
    const auto altReason = ready ? server->session->capabilities().unavailableReason(
        Remote::ServerCapabilities::Feature::AlternativeSpeedMode) : QString();
    m_alternativeSpeedButton->setEnabled(known && altReason.isEmpty());
    m_alternativeSpeedButton->setChecked(alternative);
    m_alternativeSpeedButton->setIcon(upstreamIcon(alternative ? "slow" : "slow_off"));
    m_alternativeSpeedButton->setToolTip(!altReason.isEmpty() ? altReason : !known
        ? tr("Alternative speed limit mode is unavailable from the selected server.")
        : alternative ? tr("Click to switch to regular speed limits")
                      : tr("Click to switch to alternative speed limits"));
}

void MainWindow::refreshTrayDisconnectMenu()
{
    if (m_interfaceLocked || !m_trayDisconnectMenu)
        return;
    // Populate on submenu open, not during QAction::triggered. Destroying the
    // triggered action while Qt is dispatching it would be unsafe.
    m_trayDisconnectMenu->clear();
    for (const auto &connection : m_connections)
    {
        if (!connection || (!connection->session && !connection->retryTimer->isActive()))
            continue;
        const QString profileId = connection->profile.id;
        auto *action = m_trayDisconnectMenu->addAction(connection->profile.name);
        action->setData(profileId);
        connect(action, &QAction::triggered, this, [this, profileId]() {
            if (m_interfaceLocked) return;
            for (const auto &live : m_connections)
                if (live->profile.id == profileId)
                {
                    disconnectConnection(live, tr("Disconnected manually."));
                    break;
                }
            // This is strictly a client-side disconnect + Web API logout;
            // downloading and seeding on the server keep running.
        });
    }
}

void MainWindow::updateTraySettings()
{
    if (!m_trayIcon)
        return;
    // Use upstream's transparent symbolic artwork, not an opaque disc.
    const bool monochrome = m_settings->value(
        QStringLiteral("Preferences/Behavior/TrayIconStyle"), 0).toInt() == 1;
    const bool dark = palette().color(QPalette::Window).lightness() < 128;
    m_trayIcon->setIcon(monochrome
        ? upstreamIcon(dark ? "dark/qbittorrent-tray-mono" : "qbittorrent-tray-mono")
        : windowIcon());
    const bool enabled = m_settings->value(
        QStringLiteral("Preferences/Behavior/EnableTray"), true).toBool()
        && QSystemTrayIcon::isSystemTrayAvailable();
    if (!enabled)
    {
        // Never strand a hidden application after its tray icon is disabled.
        if (!m_interfaceLocked && !isVisible() && m_trayIcon->isVisible())
            showNormal();
        m_trayIcon->hide();
        return;
    }
    m_trayIcon->show();
}

void MainWindow::toggleWindowFromTray()
{
    if (m_interfaceLocked) { showUnlockScreen(); return; }
    if (isVisible() && !isMinimized())
    {
        m_wasMaximizedBeforeTray = isMaximized();
        hide();
        return;
    }
    if (m_wasMaximizedBeforeTray)
        showMaximized();
    else
        showNormal();
    raise();
    activateWindow();
}

void MainWindow::quitCompletely()
{
    // Explicit Quit is permitted while locked, but does not authenticate
    // the user or clear the persistent lock. A normal Close is still blocked.
    if (m_interfaceLocked) showUnlockScreen();
    m_forceExit = true;
    // closeEvent() may reject exit when the user declines confirmation.
    // QApplication::quit() must never bypass that decision.
    const bool accepted = close();
    m_forceExit = false;
    if (accepted)
    {
        if (m_interfaceLocked && m_unlockDialog)
            m_unlockDialog->hide();
        QApplication::quit();
    }
}

void MainWindow::showForStartup()
{
    if (m_interfaceLocked) { showUnlockScreen(); return; }
    const QString state = m_settings->value(
        QStringLiteral("Preferences/Behavior/StartupWindowState"),
        QStringLiteral("normal")).toString();
    const bool trayAvailable = m_trayIcon && m_trayIcon->isVisible();
    if (state == QLatin1String("hidden") && trayAvailable)
    {
        hide();
        return;
    }
    if (state == QLatin1String("minimized"))
        showMinimized();
    else
        show();
}

void MainWindow::enqueueExternalOpen(const QStringList &arguments)
{
    // Launching the application again restores the existing window, even
    // when it was hidden in the tray. Never create another MainWindow.
    if (m_interfaceLocked)
        showUnlockScreen();
    else
    {
        if (!isVisible() || isMinimized())
        {
            if (m_wasMaximizedBeforeTray || windowState().testFlag(Qt::WindowMaximized))
                showMaximized();
            else
                showNormal();
        }
        raise();
        activateWindow();
    }

    // Preserve homogeneous batches in the order supplied by the launcher.
    // The existing Add Torrent workflows retain metadata limits, server
    // selection, duplicate safeguards and original-file deletion policy.
    QStringList batch;
    bool links = false;
    for (const auto &argument : arguments)
    {
        const bool link = argument.startsWith(QStringLiteral("magnet:"), Qt::CaseInsensitive);
        if (!batch.isEmpty() && link != links)
        {
            queueTorrentAddition(batch, links, true);
            batch.clear();
        }
        if (batch.isEmpty()) links = link;
        batch.append(argument);
    }
    if (!batch.isEmpty()) queueTorrentAddition(batch, links, true);
}

void MainWindow::queueTorrentAddition(const QStringList &sources, bool links, bool external)
{
    if ((!links && sources.isEmpty()) || m_forceExit || (m_interfaceLocked && !external))
        return;
    auto server = activeConnection();
    if (!server || !server->connected)
    {
        if (!external) return;
        // External launches may arrive before startup authentication.
        server.reset();
    }
    // Retain the exact initial server for a queued request. Never silently
    // send queued metadata to a different server when the active tab changes.
    m_additionQueue.append({sources, links, server});
    if (!m_additionTimer)
    {
        m_additionTimer = new QTimer(this);
        m_additionTimer->setInterval(200);
        connect(m_additionTimer, &QTimer::timeout, this, &MainWindow::processTorrentAdditions);
    }
    if (!m_additionTimer->isActive()) m_additionTimer->start();
    // Keep the usual immediate toolbar/drop workflow when idle. Reentrant
    // requests simply append to the same FIFO and run after the current one.
    if (!external && m_additionQueue.size() == 1)
        processTorrentAdditions();
}

void MainWindow::processTorrentAdditions()
{
    if (m_additionQueue.isEmpty())
    {
        if (m_additionTimer) m_additionTimer->stop();
        return;
    }
    if (m_interfaceLocked || m_updateBusy || !m_startupComplete || m_additionBusy || QApplication::activeModalWidget()
        || QApplication::activePopupWidget() || m_forceExit)
        return;
    QScopedValueRollback<bool> busy(m_additionBusy, true);
    const auto request = m_additionQueue.first();
    if (request.server && (!containsConnection(request.server) || !request.server->connected))
    {
        m_additionQueue.removeFirst();
        QMessageBox::warning(this, tr("Server disconnected"),
            tr("The queued torrent's server disconnected before the Add Torrent dialog could open. Nothing was added."));
        return;
    }
    auto server = request.server ? request.server : activeConnection();
    bool fallback = false;
    if (!server || !server->connected)
    {
        // Wait for the selected server's login rather than silently routing
        // a file to a different instance during startup.
        if (server && server->session) return;
        for (const auto &candidate : m_connections)
        {
            if (candidate->connected)
            {
                server = candidate;
                fallback = true;
                break;
            }
        }
        if (!server || !server->connected)
        {
            for (const auto &candidate : m_connections)
                if (candidate->session) return;
            if (m_externalConnectionPrompted)
            {
                statusBar()->showMessage(tr("Torrent opening is waiting for a server connection."));
                return;
            }
            m_externalConnectionPrompted = true;
            if (!showConnectionDialog())
            {
                // The user explicitly cancelled this batch, not the other
                // requests that may have arrived while the dialog was open.
                m_additionQueue.removeFirst();
                m_externalConnectionPrompted = false;
            }
            return;
        }
    }
    m_externalConnectionPrompted = false;
    if (fallback) m_views->setCurrentWidget(server->pane);
    m_additionQueue.removeFirst();
    // Construct the dialog only now, after the previous one has completed
    // and written its remembered path. Preserve explicit multi-file batches.
    // An offline selected server must not silently redirect an addition.
    if (request.links)
        m_addLinks(request.sources.join(QLatin1Char('\n')), server, fallback);
    else
        m_addTorrentFiles(request.sources, server, fallback);
}

void MainWindow::changeEvent(QEvent *event)
{
    if (event->type() == QEvent::WindowStateChange
        && isMinimized() && m_trayIcon && m_trayIcon->isVisible()
        && m_settings->value(
            QStringLiteral("Preferences/Behavior/MinimizeToTray"), false).toBool())
    {
        const auto *state = static_cast<QWindowStateChangeEvent *>(event);
        m_wasMaximizedBeforeTray = state->oldState().testFlag(Qt::WindowMaximized);
        QTimer::singleShot(0, this, [this]() {
            if (isMinimized() && m_trayIcon && m_trayIcon->isVisible())
                hide();
        });
    }
    QMainWindow::changeEvent(event);
    if (event->type() == QEvent::PaletteChange
        || event->type() == QEvent::ApplicationPaletteChange)
        updateTraySettings();
    if (event->type() == QEvent::FontChange
        || event->type() == QEvent::ApplicationFontChange
        || event->type() == QEvent::StyleChange)
        updateStatusBarFieldWidths();
}

void MainWindow::updateStatusBarFieldWidths()
{
    if (!m_downloadRateLabel || !m_uploadRateLabel || !m_serverFreeSpaceLabel)
        return;

    if (m_connectionStatusLabel && m_alternativeSpeedButton)
    {
        const int small = style()->pixelMetric(QStyle::PM_SmallIconSize, nullptr, this);
        m_alternativeSpeedButton->setIconSize(QSize(small, small));
        updateStatusBarIndicators();
        // The clickable button needs native style padding. Reserve the same
        // compartment for the informational icon and center its pixmap,
        // without forcing a particular pixel width on different Qt styles.
        const QSize compartment = m_alternativeSpeedButton->sizeHint();
        m_alternativeSpeedButton->setFixedSize(compartment);
        m_connectionStatusLabel->setFixedSize(compartment);
        // Use the spare interior space for the SVG artwork instead of
        // growing either compartment or the status bar itself. Re-measure
        // from the original small icon metric on every font/style change.
        const int artwork = qMax(small, qMin(compartment.width(), compartment.height()) - 2);
        m_alternativeSpeedButton->setIconSize(QSize(artwork, artwork));
        updateStatusBarIndicators();
    }

    // Reserve space using the actual label font and locale, not padded
    // strings (which shift with proportional fonts) or hard-coded pixels.
    // All rates have at most four integer digits before unit promotion.
    // The free-space PiB unit also covers the entire signed 64-bit range.
    const QLocale locale;
    const auto reserve = [&locale](QLabel *label, const QString &pattern,
                                 const QStringList &units) {
        const QFontMetrics metrics = label->fontMetrics();
        int width = metrics.horizontalAdvance(label->text());
        for (int digit = 1; digit <= 9; ++digit)
        {
            const QString number = locale.toString(digit * 1111.1, 'f', 1);
            for (const QString &unit : units)
                width = qMax(width, metrics.horizontalAdvance(
                    pattern.arg(number + QLatin1Char(' ') + unit)));
        }
        // QLabel's own margins are normally zero; allow for its style/frame.
        static_cast<StatusFieldLabel *>(label)->setReservedWidths(
            width + 2 * label->margin() + 2 * label->frameWidth() + 2);
        label->setAlignment(Qt::AlignLeft | Qt::AlignVCenter);
    };
    const QStringList speedUnits{QStringLiteral("B/s"), QStringLiteral("KiB/s"),
        QStringLiteral("MiB/s"), QStringLiteral("GiB/s"), QStringLiteral("TiB/s"),
        QStringLiteral("PiB/s"), QStringLiteral("EiB/s")};
    // Keep the entire rate compartment stable across speed-limit modes.
    // A modest session-total allowance is shared by the optional text;
    // do not reserve a second, maximum-width slot for an absent limit.
    // Full values are retained in the label and tooltip when space is tight.
    const auto reserveTransfer = [&](QLabel *label, const QString &prefix) {
        const QFontMetrics metrics = label->fontMetrics();
        int width = 0;
        for (int digit = 1; digit <= 9; ++digit)
            for (const QString &unit : speedUnits)
                width = qMax(width, metrics.horizontalAdvance(prefix.arg(
                    locale.toString(digit * 1111.1, 'f', 1) + ' ' + unit)));
        width += 2 * label->margin() + 2 * label->frameWidth() + 2;
        const int compactWidth = width;
        if (label->property("hasTransferTotal").toBool())
        {
            int totalWidth = 0;
            for (int digit = 1; digit <= 9; ++digit)
                for (const QString &unit : speedUnits)
                    totalWidth = qMax(totalWidth, metrics.horizontalAdvance(
                        QStringLiteral(" (") + locale.toString(digit * 111.1, 'f', 1)
                        + ' ' + unit.chopped(2) + ')'));
            width += totalWidth + 4;
        }
        static_cast<StatusFieldLabel *>(label)->setReservedWidths(width, compactWidth);
        label->setAlignment(Qt::AlignLeft | Qt::AlignVCenter);
    };
    reserveTransfer(m_downloadRateLabel, tr("D: %1"));
    reserveTransfer(m_uploadRateLabel, tr("U: %1"));
    if (m_dhtLabel)
    {
        const QFontMetrics metrics = m_dhtLabel->fontMetrics();
        static_cast<StatusFieldLabel *>(m_dhtLabel)->setReservedWidths(qMax(metrics.horizontalAdvance(tr("DHT: %1 nodes").arg(locale.toString(999999))),
            metrics.horizontalAdvance(m_dhtLabel->text())) + 4);
    }
    reserve(m_serverFreeSpaceLabel, tr("Free: %1"),
        {QStringLiteral("B"), QStringLiteral("KiB"), QStringLiteral("MiB"),
         QStringLiteral("GiB"), QStringLiteral("TiB"), QStringLiteral("PiB")});
}

void MainWindow::updateTransferRates(const ServerPane *pane)
{
    const auto state = pane ? pane->serverState() : QJsonObject{};
    const auto format = [](double value, bool rate) {
        return BytePresentation::format(value, 1, rate);
    };
    bool resize = false;
    const auto update = [&](QLabel *label, const QString &base, const char *limitKey, const char *totalKey) {
        const auto limit = state.value(QLatin1String(limitKey));
        const auto total = state.value(QLatin1String(totalKey));
        const bool knownLimit = limit.isDouble() && limit.toDouble() >= 0;
        const bool hasLimit = knownLimit && limit.toDouble() > 0;
        const bool hasTotal = total.isDouble() && total.toDouble() >= 0;
        const QString limitText = hasLimit
            ? QStringLiteral(" [") + format(limit.toDouble(), true) + ']' : QString();
        const QString totalText = hasTotal
            ? QStringLiteral(" (") + format(total.toDouble(), false) + ')' : QString();
        const QString text = base + limitText + totalText;
        resize |= label->property("hasTransferTotal").toBool() != hasTotal;
        label->setProperty("hasTransferTotal", hasTotal);
        // If the complete field does not fit, keep the live rate and
        // as much of its limit as possible; the tooltip contains all data.
        label->setProperty("compactStatusText", base + limitText);
        label->setText(text);
        label->setToolTip(tr("Current transfer speed: %1\nRate limit: %2\nSession transferred: %3")
            .arg(base, hasLimit ? format(limit.toDouble(), true)
                : limit.isDouble() && limit.toDouble() == 0 ? tr("Unlimited") : tr("Unavailable"),
                hasTotal ? format(total.toDouble(), false) : tr("Unavailable")));
    };
    update(m_downloadRateLabel, tr("D: %1").arg(pane ? pane->downloadRateText() : QStringLiteral("—")),
        "dl_rate_limit", "dl_info_data");
    update(m_uploadRateLabel, tr("U: %1").arg(pane ? pane->uploadRateText() : QStringLiteral("—")),
        "up_rate_limit", "up_info_data");
    const auto nodes = state.value(QStringLiteral("dht_nodes"));
    const bool knownNodes = nodes.isDouble() && nodes.toDouble() >= 0;
    const auto connection = activeConnection();
    const bool disabled = pane && connection && connection->pane == pane
        && connection->dhtEnabled.isBool() && !connection->dhtEnabled.toBool();
    const bool showDht = knownNodes && !disabled;
    m_dhtLabel->setText(showDht ? tr("DHT: %1 nodes").arg(QLocale().toString(nodes.toInteger())) : tr("DHT: —"));
    m_dhtLabel->setToolTip(m_dhtLabel->text() + QLatin1Char('\n')
        + tr("DHT nodes reported by the selected server."));
    m_dhtLabel->setVisible(showDht);
    m_dhtSeparator->setVisible(showDht);
    // Only availability of a session total warrants remeasurement;
    // neither a speed sample nor a speed-limit mode changes field widths.
    if (resize)
        updateStatusBarFieldWidths();
    refreshWindowTitle();
}

void MainWindow::refreshWindowTitle()
{
    QString title = tr("qBittorrent Remote");
    const auto server = activeConnection();
    if (server)
    {
        title += QStringLiteral(" — ") + server->profile.name;
        if (!server->session)
            title += tr(" (Disconnected)");
        else if (server->connected)
        {
            if (server->pane->serverState().value("session_state").toBool())
                title = tr("[PAUSED] %1").arg(title);
            else if (m_ui->actionSpeedInTitleBar->isChecked())
                title = tr("[D: %1, U: %2] %3").arg(server->pane->downloadRateText(),
                    server->pane->uploadRateText(), title);
        }
    }
    setWindowTitle(title);
}

void MainWindow::updateServerFreeSpace()
{
    if (!m_serverFreeSpaceLabel)
        return;
    const bool show = m_settings->value(
        QStringLiteral("Preferences/Behavior/ShowServerFreeSpace"), false).toBool();
    m_serverFreeSpaceLabel->setVisible(show);
    m_freeSpaceSeparator->setVisible(show);
    const auto connection = activeConnection();
    const bool connected = connection && connection->connected;
    m_serverFreeSpaceLabel->setText(connected ? connection->pane->freeSpaceText() : tr("Free: —"));
    m_serverFreeSpaceLabel->setToolTip(m_serverFreeSpaceLabel->text() + QLatin1Char('\n')
        + tr("Free space on the selected server\'s default save drive, not this computer."));
    if (!m_externalIpLabel) return;
    const auto state = connected ? connection->pane->serverState() : QJsonObject{};
    const QString ipv4 = state.value(QStringLiteral("last_external_address_v4")).toString();
    const QString ipv6 = state.value(QStringLiteral("last_external_address_v6")).toString();
    const QString text = !ipv4.isEmpty() && !ipv6.isEmpty() ? tr("External IPs: %1, %2").arg(ipv4, ipv6)
        : !ipv4.isEmpty() || !ipv6.isEmpty() ? tr("External IP: %1").arg(ipv4 + ipv6)
        : tr("External IP: N/A");
    m_externalIpLabel->setText(text);
    m_externalIpLabel->setToolTip(text + QLatin1Char('\n')
        + tr("Last external addresses reported by the selected server, not this computer."));
    const bool showIp = m_settings->value(QStringLiteral("Preferences/Behavior/ShowExternalIP"), false).toBool();
    m_externalIpLabel->setVisible(showIp);
    m_externalIpSeparator->setVisible(showIp);
}

void MainWindow::updateActiveUi()
{
    if (!m_searchEdit || !m_searchBy || !m_disconnectAction
        || !m_downloadRateLabel || !m_uploadRateLabel || !m_torrentCountLabel)
        return;

    const auto connection = activeConnection();
    auto *pane = activePane();

    // Separate filters for each server and section; switching sections must
    // not change the other section's filter or the torrent filter column.
    const bool ready = connection && connection->connected;
    const bool transfers = ready && pane && pane->isTransfersSelected();
    const bool rss = pane && pane->isRssSelected();
    {
        QSignalBlocker searchBlocker(m_searchEdit);
        QSignalBlocker fieldBlocker(m_searchBy);
        m_searchEdit->setText(pane ? (rss ? pane->rssSearchTerm() : pane->searchTerm()) : QString());
        m_searchEdit->setPlaceholderText(rss ? tr("Filter feed items...") : tr("Filter torrents..."));
        m_searchBy->setCurrentIndex(pane ? pane->searchColumn() : 0);
    }
    m_searchEdit->setEnabled(transfers || (ready && rss));
    m_searchBy->setEnabled(transfers);
    m_disconnectAction->setEnabled(connection && (connection->session || connection->retryTimer->isActive()));
    m_reconnectAction->setEnabled(connection && !connection->session);
    m_closeTabAction->setEnabled(static_cast<bool>(connection));
    if (pane)
        pane->sidebar()->setVisible(m_ui->actionShowFiltersSidebar->isChecked());
    updateTorrentActionState();
    updateTrayActionState();
    updateTorrentCount();
    updateTransferRates(connection && ready ? pane : nullptr);
    updateServerFreeSpace();

    if (connection && !m_restoringStartup && !connection->profile.id.isEmpty())
    {
        m_preferredServerId = connection->profile.id;
        m_settings->setValue(QStringLiteral("Layout/ActiveServer"), m_preferredServerId);
    }

    if (!connection)
    {
        m_ui->statusBar->showMessage(tr("Not connected to a server"));
    }
    else
    {
        if (ready)
        {
            QString message = tr("Connected to %1 — qBittorrent %2 (Web API %3).")
                .arg(connection->profile.name, connection->version, connection->apiVersion);
            const auto warning = connection->session->capabilities().versionWarning();
            if (!warning.isEmpty()) message += QLatin1Char(' ') + warning;
            m_ui->statusBar->showMessage(message);
        }
        else if (connection->session)
            m_ui->statusBar->showMessage(
                (connection->recovering ? tr("Reconnecting to %1...") : tr("Connecting to %1..."))
                    .arg(connection->profile.name));
        else
        {
            m_ui->statusBar->showMessage(disconnectedStatus(*connection));
        }
    }
}

void MainWindow::removeRemoteTorrents(const std::shared_ptr<SessionContext> &server, const QStringList &hashes,
                                      bool preselectContent)
{
    if (m_interfaceLocked || !server || !server->connected || !server->session || hashes.isEmpty())
        return;

    const bool confirmDeletion = m_settings->value(
        QStringLiteral("Preferences/Behavior/ConfirmTorrentDeletion"), true).toBool();
    const QPointer<Remote::RemoteSession> origin(server->session);
    if (!confirmDeletion && !preselectContent)
    {
        // With confirmations disabled, perform metadata-only deletion.
        // Never silently delete downloaded NAS content.
        server->session->commandTorrents(
            Remote::RemoteSession::TorrentCommand::Delete, hashes, false);
        return;
    }

    QMessageBox prompt(this);
    prompt.setObjectName(QStringLiteral("removeTorrentsDialog"));
    prompt.setIcon(QMessageBox::Warning);
    prompt.setWindowTitle(tr("Remove torrents"));
    prompt.setText(tr("Remove %1 selected torrent(s) from %2?")
                       .arg(hashes.size()).arg(server->profile.name));
    prompt.setInformativeText(tr("Review whether to remove the downloaded files on the selected server before confirming."));
    auto *deleteFiles = new QCheckBox(
        tr("Also delete downloaded files from the REMOTE server"), &prompt);
    deleteFiles->setObjectName(QStringLiteral("deleteRemoteTorrentContent"));
    // Shift+Delete explicitly requests content removal, but always requires
    // confirmation on a remote server, even with ordinary confirmation off.
    deleteFiles->setChecked(preselectContent || m_settings->value(
        QStringLiteral("Preferences/Behavior/DefaultDeleteTorrentContent"), false).toBool());
    prompt.setCheckBox(deleteFiles);
    prompt.setStandardButtons(QMessageBox::Yes | QMessageBox::Cancel);
    const auto updateChoice = [&prompt](bool removeContent) {
        prompt.button(QMessageBox::Yes)->setText(removeContent
            ? QObject::tr("Remove torrent and content") : QObject::tr("Remove torrent"));
    };
    connect(deleteFiles, &QCheckBox::toggled, &prompt, updateChoice);
    updateChoice(deleteFiles->isChecked());
    prompt.setDefaultButton(QMessageBox::Cancel);
    if (prompt.exec() != QMessageBox::Yes || m_interfaceLocked || !origin
        || !containsConnection(server) || !server->connected || server->session != origin.data())
        return;

    server->session->commandTorrents(
        Remote::RemoteSession::TorrentCommand::Delete,
        hashes, deleteFiles->isChecked());
}

QString MainWindow::disconnectedStatus(const SessionContext &connection) const
{
    QString message = tr("Not connected to %1: %2")
        .arg(connection.profile.name, connection.disconnectReason);
    if (connection.retryTimer->isActive())
        message += tr(" Retrying in 30 seconds.");
    return message;
}

void MainWindow::updateServerTab(const std::shared_ptr<SessionContext> &connection)
{
    const int index = m_views->indexOf(connection->pane);
    if (index < 0)
        return;
    m_views->setTabText(index, connection->profile.name);
    if (connection->statistics) connection->statistics->setServerName(connection->profile.name);
    const bool offline = !connection->connected;
    m_views->setTabIcon(index, upstreamIcon(offline ? "disconnected" : "folder-remote"));
    QString tooltip = connection->session && !connection->connected
        ? (connection->recovering ? tr("Reconnecting to %1...") : tr("Connecting to %1..."))
            .arg(connection->profile.name)
        : offline ? disconnectedStatus(*connection) : connection->profile.name;
    if (!offline && connection->connected)
    {
        const auto warning = connection->session->capabilities().versionWarning();
        if (!warning.isEmpty()) tooltip += QLatin1Char('\n') + warning;
    }
    m_views->setTabToolTip(index, tooltip.toHtmlEscaped());
    if (auto *button = m_views->tabBar()->tabButton(index, QTabBar::RightSide))
        button->setToolTip(offline ? tr("Close tab") : tr("Disconnect and close tab"));
}

void MainWindow::disconnectConnection(const std::shared_ptr<SessionContext> &connection,
                                      const QString &reason, bool retry)
{
    if (!containsConnection(connection))
        return;
    connection->retryTimer->stop();
    if (!retry)
    {
        connection->retryPassword.reset();
        connection->retryCookies.clear();
        connection->recovering = false;
    }
    auto *session = connection->session;
    // Clear readiness BEFORE abort/logout: pending callbacks and modal
    // operations must never treat a stale connection as authenticated.
    connection->session = nullptr;
    connection->connected = false;
    if (session)
    {
        QObject::disconnect(session, nullptr, this, nullptr);
        QObject::disconnect(session, nullptr, connection->pane, nullptr);
        QObject::disconnect(connection->pane, nullptr, session, nullptr);
    }
    connection->disconnectReason = reason;
    connection->pane->setRssAvailable(nullptr, false);
    connection->pane->setLogAvailable(nullptr, false, 15);
    if (connection->statistics) connection->statistics->close();
    connection->altSpeedModeKnown = false;
    connection->dhtEnabled = QJsonValue();
    connection->dhtPreferenceRequested = false;
    connection->pendingOriginalDeletions.clear();
    connection->incompleteCompletionTimes.clear();
    connection->pane->setEnabled(false);
    connection->pane->clearRemoteData();
    Diagnostics::record(QStringLiteral("gui.pane_disabled index=%1").arg(m_views->indexOf(connection->pane)));
    if (session)
    {
        session->cancelFileDownloads();
        session->disconnectFromServer(); // session owns its asynchronous logout/deletion
    }
    if (retry)
        connection->retryTimer->start();
    updateServerTab(connection);
    updateActiveUi();
}

void MainWindow::removeConnection(const std::shared_ptr<SessionContext> &connection,
                                  bool showPlaceholder)
{
    if (!containsConnection(connection))
        return;

    disconnectConnection(connection, tr("Disconnected manually."));
    connection->pane->saveLayout(*m_settings, connection->profile.id);
    const int tabIndex = m_views->indexOf(connection->pane);
    m_connections.removeOne(connection);
    if (tabIndex >= 0)
        m_views->removeTab(tabIndex);
    connection->pane->deleteLater();

    if (showPlaceholder)
        showEmptyPane();
    updateActiveUi();
}

void MainWindow::observeTorrentCompletions(SessionContext &connection,
                                           const QJsonObject &payload)
{
    auto &incomplete = connection.incompleteCompletionTimes;
    const auto *model = connection.pane->model();
    const bool full = payload.value(QStringLiteral("full_update")).toBool();
    // An initial or replacement snapshot establishes a baseline only.
    // Never replay old completions after connecting or recovering sync.
    if (full || !model->hasFullSync())
        incomplete.clear();
    if (!model->hasFullSync())
        return;
    for (const auto &removed : payload.value(QStringLiteral("torrents_removed")).toArray())
        incomplete.remove(removed.toString());

    QStringList completed;
    const auto patches = payload.value(QStringLiteral("torrents")).toObject();
    for (auto it = patches.constBegin(); it != patches.constEnd(); ++it)
    {
        const auto &records = model->torrents();
        const auto found = records.constFind(it.key());
        if (found == records.constEnd())
            continue;
        const QJsonObject &torrent = found.value();
        const auto state = torrent.value(QStringLiteral("state")).toString();
        // In checking states qBittorrent reports check progress, not
        // download progress. Rechecking an existing seed is not a download.
        if (state.startsWith(QLatin1String("checking")))
            continue;
        const auto progress = torrent.value(QStringLiteral("progress"));
        const auto time = torrent.value(QStringLiteral("completion_on"));
        const qint64 stamp = time.toInteger(-1);
        if (!progress.isDouble() || !time.isDouble()
            || time.toDouble() != stamp || progress.toDouble() < 0
            || progress.toDouble() > 1)
            continue;
        const auto left = torrent.value(QStringLiteral("amount_left"));
        if (progress.toDouble() < 1.0)
        {
            if ((!left.isDouble() || left.toDouble() > 0)
                && !incomplete.contains(it.key()))
                incomplete.insert(it.key(), stamp);
            continue;
        }
        if (full || (left.isDouble() && left.toDouble() != 0))
            continue;
        const auto previous = incomplete.constFind(it.key());
        // Require a new positive completion timestamp. Progress and time
        // may arrive in separate deltas; keep the baseline until both agree.
        if (previous == incomplete.constEnd() || stamp <= 0 || stamp <= previous.value())
            continue;
        incomplete.remove(it.key());
        const QString name = torrent.value(QStringLiteral("name")).toString();
        completed.append(name.isEmpty() ? it.key() : name);
    }
    if (!completed.isEmpty())
        m_completionNotifier->deliver(connection.profile.name, completed,
            m_settings->value(QStringLiteral("Preferences/Advanced/DisplayNotifications"), true).toBool()
                && m_settings->value(QStringLiteral("Preferences/Behavior/NotifyTorrentCompletion"), true).toBool(),
            m_settings->value(QStringLiteral("Preferences/Behavior/SoundTorrentCompletion"), false).toBool());
}

bool MainWindow::showConnectionDialog(const QString &profileId)
{
    if (m_interfaceLocked) return false;
    ConnectionDialog dialog(*m_settings, this, m_vault);
    if (!profileId.isEmpty())
        dialog.selectProfile(profileId);
    connect(&dialog, &ConnectionDialog::profileSaved, this,
        [this](const Remote::ServerProfile &profile) {
            for (const auto &connection : m_connections)
            {
                if (connection->profile.id != profile.id)
                    continue;
                // Save-only rename updates presentation immediately. A
                // changed endpoint must not relabel the session's identity.
                connection->profile.name = profile.name;
                if (connection->profile.url == profile.url
                    && connection->profile.username == profile.username)
                    connection->profile = profile;
                updateServerTab(connection);
                if (activeConnection() == connection)
                    updateActiveUi();
                break;
            }
        });
    if (dialog.exec() != QDialog::Accepted)
        return false;
    connectToProfile(dialog.selectedProfile(), dialog.password());
    return true;
}

void MainWindow::retryConnection(const std::shared_ptr<SessionContext> &connection)
{
    if (!containsConnection(connection) || connection->session || !connection->retryPassword)
        return;
    // Never send a cached credential or cookie to an edited or removed
    // profile. Require the user to explicitly reconnect in that case.
    for (const auto &profile : Remote::ProfileStore(*m_settings).profiles())
    {
        if (profile.id == connection->profile.id && profile.url == connection->profile.url
            && profile.username == connection->profile.username)
        {
            const QString password = *connection->retryPassword;
            const auto cookies = connection->retryCookies;
            connectToProfile(profile, password, {}, true, true, true, cookies);
            return;
        }
    }
    disconnectConnection(connection, tr("Server profile changed. Reconnect manually."));
}

void MainWindow::reconnectConnection(const std::shared_ptr<SessionContext> &connection)
{
    if (!containsConnection(connection) || connection->session)
        return;
    if (connection->retryTimer->isActive())
    {
        retryConnection(connection);
        return;
    }
    // Read current saved metadata, not stale endpoints or remember flags
    // from a disconnected tab. Edited identities require explicit review.
    for (const auto &profile : Remote::ProfileStore(*m_settings).profiles())
    {
        if (profile.id != connection->profile.id)
            continue;
        if (profile.url == connection->profile.url
            && profile.username == connection->profile.username
            && !connection->credentialsRejected
            && (connection->blankLoginVerified || (profile.rememberPassword && m_vault->available())))
        {
            connectToProfile(profile, {}, {}, false, true);
            return;
        }
        break;
    }
    showConnectionDialog(connection->profile.id);
}

void MainWindow::connectToProfile(const Remote::ServerProfile &profile,
                                  const QString &password,
                                  const Remote::ServerProfile &previousWebUIProfile,
                                  bool preserveCredential, bool silentReconnect,
                                  bool automaticReconnect, const QList<QNetworkCookie> &recoveryCookies)
{
    // A live profile keeps its session; an offline profile or edited
    // endpoint receives a fresh session/model at the same tab position.
    int insertionIndex = m_views->count();
    QPointer<QWidget> previouslySelected(m_views->currentWidget());
    bool verifiedBlank = false;
    for (const auto existing : m_connections)
    {
        if (existing->profile.id != profile.id)
            continue;
        if (existing->session && existing->profile.url == profile.url
            && existing->profile.username == profile.username)
        {
            existing->profile = profile;
            updateServerTab(existing);
            m_views->setCurrentWidget(existing->pane);
            updateActiveUi();
            return;
        }
        insertionIndex = m_views->indexOf(existing->pane);
        if (silentReconnect && existing->profile.url == profile.url
            && existing->profile.username == profile.username)
            verifiedBlank = existing->blankLoginVerified;
        if (previouslySelected == existing->pane)
            previouslySelected.clear();
        removeConnection(existing, false);
        break;
    }

    if (m_emptyPane)
    {
        const int index = m_views->indexOf(m_emptyPane);
        if (index >= 0)
            m_views->removeTab(index);
        m_emptyPane->saveLayout(*m_settings, QStringLiteral("empty-pane"));
        delete m_emptyPane;
        m_emptyPane = nullptr;
    }

    auto connection = std::make_shared<SessionContext>();
    connection->profile = profile;
    connection->blankLoginVerified = verifiedBlank;
    connection->loginUsedBlank = password.isEmpty();
    connection->recovering = automaticReconnect;
    connection->retryPassword = password;
    connection->pane = new ServerPane(m_views);
    connection->retryTimer = new QTimer(connection->pane);
    connection->retryTimer->setObjectName(QStringLiteral("serverReconnectTimer"));
    connection->retryTimer->setSingleShot(true);
    connection->retryTimer->setInterval(reconnectIntervalMs);
    connection->retryTimer->setTimerType(Qt::PreciseTimer);
    connect(connection->retryTimer, &QTimer::timeout, this,
        [this, weakConnection = std::weak_ptr<SessionContext>(connection)] {
            if (const auto live = weakConnection.lock()) retryConnection(live);
        });
    connection->pane->setPresentation(
        m_settings->value(QStringLiteral("Preferences/Behavior/FullTrackerURL"), false).toBool(),
        m_settings->value(QStringLiteral("Preferences/Behavior/DateFormat")).toString());
    connection->pane->setSpeedGraphsEnabled(m_settings->value(QStringLiteral("Preferences/Advanced/EnableSpeedGraphs"), true).toBool());
    connection->pane->setRssLoadExternalImages(m_settings->value(QStringLiteral("Preferences/RSS/LoadExternalImages"), false).toBool());
    connection->pane->setContentDragEnabled(m_settings->value(
        QStringLiteral("Preferences/Behavior/TorrentContentDragEnabled"), true).toBool());
    connection->pane->setContentInteraction(
        m_settings->value(QStringLiteral("Preferences/Behavior/ContentDoubleClick"), QStringLiteral("open")).toString() == QLatin1String("rename"),
        m_settings->value(QStringLiteral("Preferences/Behavior/ContentOpenByEnter"), true).toBool());
    connection->pane->setContentPathMappings(
        Remote::PathMappingStore(*m_settings).mappings(profile.id));
    enableTorrentDrops(connection->pane);
    enableTorrentDrops(connection->pane->table()->viewport());
    connection->pane->restoreLayout(*m_settings, profile.id);
    connection->pane->table()->setAlternatingRowColors(m_settings->value(
        QStringLiteral("Preferences/Behavior/AlternatingRows"), true).toBool());
    connection->pane->model()->setHideZeroValues(m_settings->value(
        QStringLiteral("Preferences/Behavior/HideZero"), false).toBool(),
        m_settings->value(QStringLiteral("Preferences/Behavior/HideZeroMode"), 0).toInt());
    connection->pane->sidebar()->setHideZeroStatusFilters(m_settings->value(
        QStringLiteral("Preferences/Behavior/HideZeroStatusFilters"), false).toBool());
    connection->pane->model()->setUseStateColors(m_settings->value(
        QStringLiteral("Preferences/Behavior/StateColors"), true).toBool());
    connection->pane->setProgressFollowsStateColors(m_settings->value(
        QStringLiteral("Preferences/Behavior/ProgressFollowsState"), false).toBool());
    connection->pane->setSeparateTrackerStatusFilter(m_settings->value(
        QStringLiteral("Preferences/Behavior/SeparateTrackerStatus"), false).toBool());
    connection->session = new Remote::RemoteSession(this);
    auto *session = connection->session;
    session->setRefreshInterval(m_settings->value(QStringLiteral("Preferences/Advanced/RefreshInterval"), 2000).toInt());
    m_connections.append(connection);
    connect(connection->pane, &ServerPane::sectionChanged, this, [this, connection]() {
        if (activeConnection() == connection) updateActiveUi();
    });
    connect(connection->pane, &ServerPane::rssCloseRequested, this, [this] {
        m_rssAction->setChecked(false);
    });
    // Defer removal of the log page/button until its clicked signal returns.
    connect(connection->pane, &ServerPane::logCloseRequested, this, [this] {
        m_ui->actionExecutionLogs->setChecked(false);
    }, Qt::QueuedConnection);

    // The user may choose separate double-click actions for downloads and
    // completed torrents. All actions use this exact remote session.
    connect(connection->pane, &ServerPane::torrentActivationRequested,
            this, [this, connection](const QModelIndex &index) {
        if (m_interfaceLocked || !index.isValid() || !containsConnection(connection)
            || !connection->connected || activeConnection() != connection
            || !connection->pane->isTransfersSelected())
            return;
        const QStringList selected = selectedTorrentHashes();
        if (selected.size() != 1)
            return;
        const QJsonObject torrent = connection->pane->model()->torrents()
            .value(selected.first());
        if (torrent.isEmpty())
            return;
        // The clicked row must still be the selected torrent. Missing
        // progress cannot select one of the two configured double-click actions.
        const auto source = connection->pane->proxy()->mapToSource(index);
        if (!source.isValid() || connection->pane->model()->hashForRow(source.row()) != selected.first())
            return;
        const auto progress = torrent.value(QStringLiteral("progress"));
        if (!progress.isDouble() || !(progress.toDouble() >= 0.0 && progress.toDouble() <= 1.0))
            return;
        const bool complete = progress.toDouble() >= 1.0;
        const QString key = complete
            ? QStringLiteral("Preferences/Behavior/DoubleClickCompleted")
            : QStringLiteral("Preferences/Behavior/DoubleClickDownloading");
        const QString action = m_settings->value(key,
            complete ? QStringLiteral("folder") : QStringLiteral("toggle")).toString();
        if (action == QLatin1String("folder"))
            openSelectedTorrentDestinations();
        else if (action == QLatin1String("options"))
            emit connection->pane->torrentContextActionRequested(
                ServerPane::TorrentContextAction::TorrentOptions);
        else if (action == QLatin1String("toggle"))
        {
            const QString state = torrent.value(QStringLiteral("state")).toString();
            // Unlike an explicit Start or Stop, a toggle needs a known
            // current state. Do not treat missing or future states as running.
            static const QSet<QString> stoppedStates{
                QStringLiteral("pausedDL"), QStringLiteral("pausedUP"),
                QStringLiteral("stoppedDL"), QStringLiteral("stoppedUP")};
            static const QSet<QString> runningStates{
                QStringLiteral("downloading"), QStringLiteral("uploading"),
                QStringLiteral("metaDL"), QStringLiteral("forcedMetaDL"),
                QStringLiteral("forcedDL"), QStringLiteral("forcedUP"),
                QStringLiteral("stalledDL"), QStringLiteral("stalledUP"),
                QStringLiteral("queuedDL"), QStringLiteral("queuedUP"),
                QStringLiteral("allocating"), QStringLiteral("queuedForChecking"),
                QStringLiteral("checkingDL"), QStringLiteral("checkingUP"),
                QStringLiteral("checkingResumeData"), QStringLiteral("moving"),
                QStringLiteral("error"), QStringLiteral("missingFiles")};
            const bool stopped = stoppedStates.contains(state);
            if (!stopped && !runningStates.contains(state))
                return;
            connection->session->commandTorrents(
                stopped ? Remote::RemoteSession::TorrentCommand::Start
                        : Remote::RemoteSession::TorrentCommand::Stop, selected);
        }
        // "none" deliberately does nothing; the preview choice is absent.
    });

    // Properties always use the selected server's own authenticated session,
    // certificate pin and cookie jar. Inactive tabs remain independent.
    connect(connection->pane, &ServerPane::torrentDetailsRequested,
            session, &Remote::RemoteSession::requestTorrentDetails);
    connect(connection->pane, &ServerPane::contentDownloadRequested, this,
        [this, connection](const QString &hash, const QJsonArray &files, bool directory, quint64 generation) {
            QPointer<Remote::RemoteSession> origin(connection->session);
            const auto valid = [&]() {
                return origin && containsConnection(connection) && connection->connected
                    && connection->session == origin && activeConnection() == connection
                    && connection->pane->contentBatchSelectionValid(hash, generation)
                    && connection->pane->selectedDownloadFiles() == files
                    && origin->capabilities().status(Remote::ServerCapabilities::Feature::TorrentFileDownload)
                        == Remote::ServerCapabilities::Status::Supported;
            };
            if (files.isEmpty() || !valid()) return;
            QList<QJsonObject> completed;
            int skipped = 0;
            for (const auto &entry : files)
            {
                const auto file = entry.toObject();
                if (file.value("progress").toDouble(-1) == 1.0 && file.value("size").toInteger(-1) >= 0)
                    completed.append(file);
                else ++skipped;
            }
            if (completed.isEmpty()) return;
            // Validate untrusted torrent-relative paths before using them as
            // local filenames. Reject rather than silently rewrite collisions.
            const auto safeRelative = [](const QString &path) {
                static const QRegularExpression invalid(QStringLiteral(R"([<>:"|?*\\\p{C}])"));
                static const QRegularExpression device(QStringLiteral(
                    "^(?:CON|PRN|AUX|NUL|COM[0-9¹²³]|LPT[0-9¹²³])(?:\\.|$)"),
                    QRegularExpression::CaseInsensitiveOption);
                for (const auto &part : path.split(QLatin1Char('/')))
                    if (part.isEmpty() || part == "." || part == ".." || part.endsWith('.')
                        || part.endsWith(' ') || part.contains(invalid) || part.contains(device)) return false;
                return !path.isEmpty();
            };
            for (const auto &file : std::as_const(completed))
                if (!safeRelative(file.value("name").toString()))
                {
                    QMessageBox::warning(this, tr("Save files locally"), tr("A selected file has an unsafe local path."));
                    return;
                }
            if (skipped && QMessageBox::question(this, tr("Save files locally"),
                tr("%1 selected file(s) are incomplete and cannot be retrieved. Save the %2 completed file(s)?")
                    .arg(skipped).arg(completed.size())) != QMessageBox::Yes) return;
            if (!valid()) return;
            QFileDialog picker(this, tr("Save files locally"));
            picker.setObjectName(QStringLiteral("remoteContentDestinationDialog"));
            picker.setDirectory(QStandardPaths::writableLocation(QStandardPaths::DownloadLocation));
            const bool preserveStructure = m_settings->value(
                QStringLiteral("Preferences/Downloads/PreserveRetrievalStructure"), true).toBool();
            const bool multiple = directory || completed.size() > 1;
            const bool chooseDirectory = multiple || (preserveStructure
                && completed.first().value("name").toString().contains(QLatin1Char('/')));
            if (chooseDirectory)
            {
                picker.setFileMode(QFileDialog::Directory);
                picker.setOption(QFileDialog::ShowDirsOnly);
            }
            else
            {
                picker.setAcceptMode(QFileDialog::AcceptSave);
                picker.setFileMode(QFileDialog::AnyFile);
                picker.setOption(QFileDialog::DontConfirmOverwrite);
                picker.selectFile(completed.first().value("name").toString().section('/', -1));
            }
            if (picker.exec() != QDialog::Accepted || !valid() || picker.selectedFiles().size() != 1) return;
            const QString chosen = picker.selectedFiles().first();
            const QString root = chooseDirectory ? QFileInfo(chosen).canonicalFilePath()
                : QFileInfo(QFileInfo(chosen).absolutePath()).canonicalFilePath();
            if (root.isEmpty() || !QFileInfo(root).isDir()) return;
            QList<Remote::RemoteSession::FileDownload> jobs;
            QStringList issues;
            QSet<QString> destinations;
            bool replaceAll = false, skipAll = false;
            for (const auto &file : std::as_const(completed))
            {
                const auto relative = file.value("name").toString();
                const auto parts = (chooseDirectory
                    ? (preserveStructure ? relative : relative.section('/', -1))
                    : QFileInfo(chosen).fileName()).split('/');
                QString parent = root;
                bool safe = safeRelative(parts.join('/'));
                for (qsizetype i = 0; safe && i + 1 < parts.size(); ++i)
                {
                    const QString sub = QDir(parent).filePath(parts.at(i));
                    QFileInfo info(sub);
                    if (info.isSymLink() || (!info.exists() && !QDir(parent).mkdir(parts.at(i))))
                        safe = false;
                    else if (!QFileInfo(sub).isDir() || QFileInfo(sub).isSymLink())
                        safe = false;
                    parent = sub;
                }
                const QString destination = QDir(parent).filePath(parts.last());
                const QString key = destination.toCaseFolded();
                const QFileInfo target(destination);
                if (!safe || target.isSymLink() || (target.exists() && !target.isFile()) || destinations.contains(key))
                {
                    issues.append(tr("%1: unsafe or duplicate destination").arg(relative));
                    continue;
                }
                destinations.insert(key);
                bool replace = false;
                if (target.exists())
                {
                    if (!replaceAll && !skipAll)
                    {
                        QMessageBox prompt(QMessageBox::Question, tr("Replace existing file?"),
                            tr("A file already exists at:\n%1\nReplace it after the new file has been fully downloaded?")
                                .arg(destination), QMessageBox::NoButton, this);
                        prompt.setTextFormat(Qt::PlainText);
                        auto *replaceButton = prompt.addButton(tr("Replace"), QMessageBox::AcceptRole);
                        auto *skipButton = multiple ? prompt.addButton(tr("Skip"), QMessageBox::DestructiveRole) : nullptr;
                        auto *allButton = multiple ? prompt.addButton(tr("Replace All"), QMessageBox::AcceptRole) : nullptr;
                        auto *skipAllButton = multiple ? prompt.addButton(tr("Skip All"), QMessageBox::DestructiveRole) : nullptr;
                        auto *cancelButton = prompt.addButton(QMessageBox::Cancel);
                        prompt.setDefaultButton(cancelButton);
                        prompt.setEscapeButton(cancelButton);
                        prompt.exec();
                        if (!valid()) return;
                        auto *clicked = prompt.clickedButton();
                        if (!clicked || clicked == cancelButton) return;
                        if (allButton && clicked == allButton) replaceAll = true;
                        if (skipAllButton && clicked == skipAllButton) skipAll = true;
                        replace = clicked == replaceButton || replaceAll;
                        if (skipButton && clicked == skipButton) replace = false;
                    }
                    else replace = replaceAll;
                    if (!replace)
                    {
                        issues.append(tr("%1: existing file skipped").arg(relative));
                        continue;
                    }
                }
                jobs.append({hash, file.value("index").toInt(-1), file.value("size").toInteger(-1), destination, {}, replace});
            }
            if (!valid()) return;
            startFileRetrievalBatch(connection, origin.data(), jobs, issues);
        });
    connect(connection->pane, &ServerPane::filePriorityRequested,
            session, &Remote::RemoteSession::setFilePriority);
    connect(connection->pane, &ServerPane::contentRenameRequested, session, &Remote::RemoteSession::renameTorrentContentItem);
    connect(connection->pane, &ServerPane::contentBatchRenameRequested, this,
        [this, connection](const QString &hash, const QList<int> &ids, quint64 generation) {
            const auto valid = [this, connection, hash, generation]() {
                return containsConnection(connection) && connection->connected
                    && activeConnection() == connection
                    && selectedTorrentHashes() == QStringList{hash}
                    && connection->pane->model()->torrents().contains(hash)
                    && connection->pane->contentBatchSelectionValid(hash, generation);
            };
            if (ids.isEmpty() || !valid() || connection->session->capabilities().status(
                Remote::ServerCapabilities::Feature::ContentPathRename) != Remote::ServerCapabilities::Status::Supported) return;
            RemoteTorrentContentLayoutDialog dialog(connection->session, hash, valid, this,
                QSet<int>(ids.cbegin(), ids.cend()));
            trackDialogGeometry(dialog, QStringLiteral("ManageTorrentContent"));
            dialog.exec();
        });
    connect(session, &Remote::RemoteSession::torrentContentRenameFinished, connection->pane, &ServerPane::finishContentRename);
    connect(connection->pane, &ServerPane::addPeersRequested, session, &Remote::RemoteSession::addTorrentPeers);
    connect(connection->pane, &ServerPane::banPeersRequested, session, &Remote::RemoteSession::banTorrentPeers);
    connect(session, &Remote::RemoteSession::torrentPeerActionFinished, connection->pane, &ServerPane::finishPeerAction);
    connect(connection->pane, &ServerPane::webSeedActionRequested, session, &Remote::RemoteSession::changeWebSeeds);
    connect(session, &Remote::RemoteSession::webSeedActionFinished, connection->pane, &ServerPane::finishWebSeedAction);
    connect(connection->pane, &ServerPane::commentEditRequested,
            session, &Remote::RemoteSession::setTorrentComment);
    connect(session, &Remote::RemoteSession::torrentCommentEditFinished,
            connection->pane, &ServerPane::finishCommentEdit);
    connect(connection->pane, &ServerPane::trackerDetailActionRequested, session, &Remote::RemoteSession::changeDetailTrackers);
    connect(connection->pane, &ServerPane::trackerEditDialogOpening, this,
        [this](QDialog *dialog) {
            if (dialog) trackDialogGeometry(*dialog, QStringLiteral("EditTrackerUrl"));
        });
    connect(connection->pane, &ServerPane::trackerTiersRequested,
            session, &Remote::RemoteSession::setTrackerTiers);
    connect(session, &Remote::RemoteSession::trackerTierEditFinished,
            connection->pane, &ServerPane::finishTrackerTierEdit);
    connect(connection->pane, &ServerPane::torrentModeRequested,
            this, [this, connection](ServerPane::TorrentContextAction action, bool enabled) {
        if (!containsConnection(connection) || !connection->connected
            || activeConnection() != connection)
            return;
        const QStringList selected = selectedTorrentHashes();
        if (selected.isEmpty())
            return;
        QString property;
        switch (action)
        {
        case ServerPane::TorrentContextAction::SuperSeeding:
            property = QStringLiteral("super_seeding"); break;
        case ServerPane::TorrentContextAction::SequentialDownload:
            property = QStringLiteral("seq_dl"); break;
        case ServerPane::TorrentContextAction::FirstLastPieces:
            property = QStringLiteral("f_l_piece_prio"); break;
        default: return;
        }
        // Sync may change while the menu is open. Validate the entire
        // selection before applying either a setter or a stateful toggle.
        QStringList changed;
        const auto &torrents = connection->pane->model()->torrents();
        for (const QString &hash : selected)
        {
            const QJsonValue value = torrents.value(hash).value(property);
            if (!value.isBool())
                return;
            if (value.toBool() != enabled)
                changed.append(hash);
        }
        if (action == ServerPane::TorrentContextAction::SuperSeeding)
        {
            if (!changed.isEmpty())
                connection->session->setSuperSeeding(changed, enabled);
            return;
        }
        if (!changed.isEmpty())
            connection->session->toggleTorrentMode(
                changed, action == ServerPane::TorrentContextAction::SequentialDownload);
    });
    connect(connection->pane, &ServerPane::torrentContextActionRequested,
            this, [this, connection](ServerPane::TorrentContextAction action) {
        // Context-menu operations must never cross remote server tabs.
        // Reuse the existing toolbar QAction implementations, especially
        // the destructive Remove confirmation and delete-files checkbox.
        if (m_interfaceLocked || !containsConnection(connection) || !connection->connected
            || activeConnection() != connection || !connection->pane->isTransfersSelected())
            return;
        switch (action)
        {
        case ServerPane::TorrentContextAction::Start:
            m_ui->actionStart->trigger();
            break;
        case ServerPane::TorrentContextAction::Stop:
            m_ui->actionStop->trigger();
            break;
        case ServerPane::TorrentContextAction::ForceStart:
            connection->session->commandTorrents(
                Remote::RemoteSession::TorrentCommand::ForceStart, selectedTorrentHashes());
            break;
        case ServerPane::TorrentContextAction::ForceRecheck:
        {
            const QStringList hashes = selectedTorrentHashes();
            if (hashes.isEmpty()) break;
            if (m_settings->value(QStringLiteral("Preferences/Advanced/ConfirmTorrentRecheck"), false).toBool()
                && QMessageBox::question(this, tr("Confirm torrent recheck"),
                    tr("Force recheck of %1 selected torrent(s) on this server?").arg(hashes.size()),
                    QMessageBox::Yes | QMessageBox::No, QMessageBox::No) != QMessageBox::Yes)
                break;
            if (containsConnection(connection) && connection->connected && activeConnection() == connection
                && selectedTorrentHashes() == hashes)
                connection->session->commandTorrents(Remote::RemoteSession::TorrentCommand::ForceRecheck, hashes);
            break;
        }
        case ServerPane::TorrentContextAction::ForceReannounce:
            connection->session->commandTorrents(
                Remote::RemoteSession::TorrentCommand::ForceReannounce, selectedTorrentHashes());
            break;
        case ServerPane::TorrentContextAction::Remove:
            m_ui->actionDelete->trigger();
            break;
        case ServerPane::TorrentContextAction::RemoveWithContent:
            removeRemoteTorrents(connection, selectedTorrentHashes(), true);
            break;
        case ServerPane::TorrentContextAction::QueueTop:
            m_ui->actionTopQueuePos->trigger();
            break;
        case ServerPane::TorrentContextAction::QueueUp:
            m_ui->actionIncreaseQueuePos->trigger();
            break;
        case ServerPane::TorrentContextAction::QueueDown:
            m_ui->actionDecreaseQueuePos->trigger();
            break;
        case ServerPane::TorrentContextAction::QueueBottom:
            m_ui->actionBottomQueuePos->trigger();
            break;
        case ServerPane::TorrentContextAction::Rename:
        {
            const QStringList selected = selectedTorrentHashes();
            if (selected.size() != 1)
                break;
            const QString hash = selected.first();
            const QJsonObject record = connection->pane->model()->torrents().value(hash);
            if (record.isEmpty())
                break;
            const QString current = record.value(QStringLiteral("name")).toString();

            WideInputDialog dialog(this);
            dialog.setObjectName(QStringLiteral("renameTorrentDialog"));
            dialog.setWindowTitle(tr("Rename"));
            dialog.setLabelText(tr("New name:"));
            dialog.setInputMode(QInputDialog::TextInput);
            dialog.setTextValue(current);
            // Torrent names can be much longer than QInputDialog's compact
            // default width. Keep the user's chosen size and position using
            // the same geometry tracker as other native application dialogs.
            dialog.setMinimumWidth(480);
            dialog.resize(620, qMax(dialog.sizeHint().height(), 125));
            dialog.setSizeGripEnabled(true);
            trackDialogGeometry(dialog, QStringLiteral("RenameTorrent"));
            if (dialog.exec() != QDialog::Accepted)
                break;
            const QString name = dialog.textValue().replace(
                QRegularExpression(QStringLiteral("\\r?\\n|\\r")),
                QStringLiteral(" "));
            if (name.trimmed().isEmpty() || name == current)
                break;
            // A session or selection can change while the dialog is open.
            // Never rename a torrent from another connected server.
            if (!containsConnection(connection) || !connection->connected
                || activeConnection() != connection
                || !connection->pane->model()->torrents().contains(hash)
                || selectedTorrentHashes() != QStringList{hash})
                break;
            connection->session->renameTorrent(hash, name);
            break;
        }
        case ServerPane::TorrentContextAction::ManageContent:
        {
            if (connection->session->capabilities().status(Remote::ServerCapabilities::Feature::ContentPathRename)
                != Remote::ServerCapabilities::Status::Supported) break;
            const QStringList hashes = selectedTorrentHashes();
            if (hashes.size() != 1)
                break;
            const QString hash = hashes.first();
            const auto selectionValid = [this, connection, hash]() {
                return containsConnection(connection) && connection->connected
                    && activeConnection() == connection
                    && selectedTorrentHashes() == QStringList{hash}
                    && connection->pane->model()->torrents().contains(hash);
            };
            if (!selectionValid())
                break;
            RemoteTorrentContentLayoutDialog dialog(
                connection->session, hash, selectionValid, this);
            trackDialogGeometry(dialog, QStringLiteral("ManageTorrentContent"));
            dialog.exec();
            break;
        }
        case ServerPane::TorrentContextAction::TorrentOptions:
        {
            const QStringList selected = selectedTorrentHashes();
            if (selected.isEmpty())
                break;
            const auto valid = [this, connection, selected]() {
                if (!containsConnection(connection) || !connection->connected
                    || activeConnection() != connection
                    || selectedTorrentHashes() != selected)
                    return false;
                const auto &all = connection->pane->model()->torrents();
                return std::all_of(selected.cbegin(), selected.cend(),
                    [&all](const QString &hash) { return all.contains(hash); });
            };
            if (!valid())
                break;
            QVector<QPair<QString, QJsonObject>> torrents;
            const auto &all = connection->pane->model()->torrents();
            for (const QString &hash : selected)
                torrents.append({hash, all.value(hash)});
            const Remote::PathMappingStore paths(*m_settings);
            RemoteTorrentOptionsDialog dialog(connection->session, torrents,
                connection->pane->categories(), paths.mappings(connection->profile.id),
                valid, this);
            trackDialogGeometry(dialog, QStringLiteral("TorrentOptions"));
            dialog.exec();
            break;
        }
        case ServerPane::TorrentContextAction::ExportTorrent:
        {
            const QStringList selected = selectedTorrentHashes();
            if (selected.isEmpty())
                break;
            const QString folder = QFileDialog::getExistingDirectory(
                this, tr("Choose folder to save exported .torrent files"));
            if (folder.isEmpty() || !containsConnection(connection)
                || !connection->connected || activeConnection() != connection
                || selectedTorrentHashes() != selected)
                break;

            QHash<QString, QString> filenames;
            for (const QString &hash : selected)
            {
                QString name = connection->pane->model()->torrents().value(hash)
                    .value(QStringLiteral("name")).toString();
                name.replace(QRegularExpression(QStringLiteral(R"([<>:"/\\|?*\x00-\x1F])")),
                             QStringLiteral("_"));
                name = name.trimmed();
                if (name.isEmpty() || name == QLatin1String(".")
                    || name == QLatin1String(".."))
                    name = hash;
                filenames.insert(hash, name);
            }
            const auto remaining = std::make_shared<QSet<QString>>(
                selected.cbegin(), selected.cend());
            auto done = std::make_shared<QMetaObject::Connection>();
            auto failed = std::make_shared<QMetaObject::Connection>();
            const auto finish = [remaining, done, failed](const QString &hash) {
                remaining->remove(hash);
                if (remaining->isEmpty())
                {
                    QObject::disconnect(*done);
                    QObject::disconnect(*failed);
                }
            };
            *done = connect(connection->session, &Remote::RemoteSession::torrentExportReceived,
                this, [this, folder, filenames, remaining, finish](
                    const QString &hash, const QByteArray &data) {
                    if (!remaining->contains(hash))
                        return;
                    const QDir dir(folder);
                    const QString base = filenames.value(hash, hash);
                    QString name = base + QStringLiteral(".torrent");
                    int number = 0;
                    while (QFileInfo::exists(dir.filePath(name)))
                        name = QStringLiteral("%1 (%2).torrent").arg(base).arg(++number);
                    QSaveFile file(dir.filePath(name));
                    if (!file.open(QIODevice::WriteOnly)
                        || file.write(data) != data.size() || !file.commit())
                        QMessageBox::warning(this, tr("Export .torrent"),
                            tr("Could not save exported torrent: %1").arg(name));
                    finish(hash);
                });
            *failed = connect(connection->session, &Remote::RemoteSession::torrentExportFailed,
                this, [this, remaining, finish](const QString &hash, const QString &reason) {
                    if (!remaining->contains(hash))
                        return;
                    QMessageBox::warning(this, tr("Export .torrent"), reason);
                    finish(hash);
                });
            for (const QString &hash : selected)
                connection->session->requestTorrentExport(hash);
            break;
        }
        case ServerPane::TorrentContextAction::SuperSeeding:
        case ServerPane::TorrentContextAction::SequentialDownload:
        case ServerPane::TorrentContextAction::FirstLastPieces:
            // Completed in subsequent commits on this branch.
            break;
        case ServerPane::TorrentContextAction::EditTrackers:
        {
            const QStringList hashes = selectedTorrentHashes();
            if (hashes.isEmpty() || !containsConnection(connection)
                || !connection->connected || activeConnection() != connection)
                break;
            // Match qBittorrent's native Edit trackers dialog for one or
            // multiple torrents. Only the backing tracker data comes from
            // the authenticated remote server instead of local libtorrent.
            const auto selectionValid = [this, connection, hashes]() {
                if (!containsConnection(connection) || !connection->connected
                    || activeConnection() != connection
                    || selectedTorrentHashes() != hashes)
                    return false;
                const auto &all = connection->pane->model()->torrents();
                return std::all_of(hashes.cbegin(), hashes.cend(),
                    [&all](const QString &hash) { return all.contains(hash); });
            };
            if (!selectionValid())
                break;
            // The private flag comes from the authenticated server's sync
            // state, never from tracker URL heuristics. If the server has
            // not yet established a torrent's privacy, protect it too.
            QSet<QString> protectedHashes;
            for (const QString &hash : hashes)
            {
                const QJsonObject torrent = connection->pane->model()->torrents().value(hash);
                const QJsonValue privacy = torrent.value(QStringLiteral("private"));
                const QJsonValue legacy = torrent.value(QStringLiteral("is_private"));
                if (privacy.isBool())
                {
                    if (privacy.toBool())
                        protectedHashes.insert(hash);
                }
                else if (legacy.isBool())
                {
                    if (legacy.toBool())
                        protectedHashes.insert(hash);
                }
                else
                    protectedHashes.insert(hash); // unknown: fail closed
            }
            RemoteTrackerEntriesDialog dialog(connection->session, hashes,
                                              selectionValid, this, protectedHashes);
            trackDialogGeometry(dialog, QStringLiteral("EditTorrentTrackers"));
            dialog.exec();
            break;
        }
        case ServerPane::TorrentContextAction::OpenDestinationFolder:
            m_ui->actionOpenDestinationFolder->trigger();
            break;
        case ServerPane::TorrentContextAction::SetLocation:
            setSelectedTorrentLocation();
            break;
        }
    });

    // Category and tag menus operate only on the active server selection.
    // Never cache selected hashes across a modal dialog or use another tab.
    const auto selectedForContext = [this, connection]() -> QStringList {
        if (!containsConnection(connection) || !connection->connected
            || activeConnection() != connection)
            return {};
        return selectedTorrentHashes();
    };
    connect(connection->pane, &ServerPane::torrentCategoryRequested, this,
        [session, selectedForContext](const QString &category) {
            const QStringList hashes = selectedForContext();
            if (!hashes.isEmpty())
                session->setTorrentCategory(hashes, category);
        });
    const auto groupValid = [this, connection]() {
        return containsConnection(connection) && connection->connected && activeConnection() == connection
            && connection->pane->hasFullSync();
    };
    const auto categoryEditor = [this, connection, session, groupValid](QString name, bool edit, bool assign) {
        if (!groupValid()) return;
        if (edit && session->capabilities().status(Remote::ServerCapabilities::Feature::SafeCategoryEditing)
                != Remote::ServerCapabilities::Status::Supported)
            return;
        const auto &definitions = connection->pane->categoryDefinitions();
        QJsonObject definition = definitions.value(name).toObject();
        if (edit && !definition.value(QStringLiteral("savePath")).isString())
        {
            QMessageBox::information(this, tr("Category unavailable"), tr("The server has not supplied this category's save path."));
            return;
        }
        const QStringList initialSelection = assign ? selectedTorrentHashes() : QStringList();
        if (assign && initialSelection.isEmpty()) return;
        const auto names = connection->pane->categories();
        QSet<QString> existing(names.cbegin(), names.cend());
        QJsonObject capabilities;
        for (auto it = definitions.constBegin(); it != definitions.constEnd(); ++it)
        {
            const auto record = it.value().toObject();
            for (auto field = record.constBegin(); field != record.constEnd(); ++field)
                capabilities.insert(field.key(), field.value());
        }
        if (edit) capabilities = definition;
        else definition = {};
        Remote::PathMappingStore store(*m_settings);
        RemoteCategoryDialog dialog(name, edit, definition, capabilities, existing,
                                    store.mappings(connection->profile.id), this);
        dialog.configurePathBrowsing(*m_settings, connection->profile.id,
            connection->profile.name, session);
        trackDialogGeometry(dialog, QStringLiteral("TorrentCategory"));
        if (dialog.exec() != QDialog::Accepted || !groupValid()) return;
        const auto fields = dialog.fields();
        const auto &torrents = connection->pane->model()->torrents();
        if (assign && (selectedTorrentHashes() != initialSelection
            || std::any_of(initialSelection.cbegin(), initialSelection.cend(),
                [&torrents](const QString &hash) { return !torrents.contains(hash); })))
            return;
        if (edit && (fields.contains(QStringLiteral("savePath")) || fields.contains(QStringLiteral("downloadPathEnabled"))))
        {
            bool risk = false;
            for (const auto &torrent : torrents)
            {
                const auto cat = torrent.value(QStringLiteral("category"));
                const auto mode = torrent.value(QStringLiteral("auto_tmm"));
                if ((!cat.isString() || cat.toString() == name || cat.toString().startsWith(name + QLatin1Char('/')))
                    && (!mode.isBool() || mode.toBool()))
                {
                    risk = true;
                    break;
                }
            }
            if (risk && QMessageBox::question(this, tr("Change category save path"),
                tr("Automatically managed torrents may be relocated or switched to Manual Mode on the server. Continue?"),
                QMessageBox::Yes | QMessageBox::No, QMessageBox::No) != QMessageBox::Yes)
                return;
        }
        if (!groupValid()) return;
        if (edit && !fields.isEmpty() && session->capabilities().categoryEditReplacesPaths()
            && connection->pane->categoryDefinitions().value(name).toObject() != definition)
        {
            QMessageBox::warning(this, tr("Category changed"),
                tr("The server updated this category while the dialog was open. Reopen it to avoid overwriting current paths."));
            return;
        }
        session->saveCategory(dialog.categoryName(), fields, edit, initialSelection);
    };
    connect(connection->pane, &ServerPane::torrentNewCategoryRequested, this,
        [this, categoryEditor]() { categoryEditor(tr("New Category"), false, true); });

    connect(connection->pane->sidebar(), &FilterSidebar::groupActionRequested, this,
        [this, connection, session, groupValid, categoryEditor](FilterSidebar::Group group, const QString &key,
                                                              FilterSidebar::GroupAction action) {
        using Group = FilterSidebar::Group;
        using Action = FilterSidebar::GroupAction;
        using Command = Remote::RemoteSession::TorrentCommand;
        if (!groupValid()) return;
        const bool category = group == Group::Categories;
        const bool tagGroup = group == Group::Tags;
        const bool tracker = group == Group::Trackers;
        const bool named = category ? key.startsWith(QLatin1String("category:"))
            : tagGroup ? key.startsWith(QLatin1String("tag:"))
            : tracker && key.startsWith(QLatin1String("tracker:"));
        const QString name = named ? key.mid(category ? 9 : tagGroup ? 4 : 8) : QString();
        if (category && (action == Action::Add || action == Action::AddSubcategory || action == Action::Edit))
        {
            categoryEditor(action == Action::Edit ? name : action == Action::AddSubcategory
                ? name + QLatin1Char('/') + tr("New Category") : tr("New Category"),
                action == Action::Edit, false);
            return;
        }
        if (tagGroup && action == Action::Add)
        {
            bool ok = false;
            const QString tag = WideInputDialog::getText(this, tr("Add tag"), tr("Tag name:"),
                                                      QLineEdit::Normal, {}, &ok).trimmed();
            if (!ok || tag.isEmpty() || !groupValid()) return;
            if (tag.contains(QLatin1Char(',')) || tag.contains(QLatin1Char('\n')) || tag.contains(QLatin1Char('\r')))
            {
                QMessageBox::warning(this, tr("Invalid tag name"), tr("Tag names cannot contain commas or line breaks."));
                return;
            }
            if (connection->pane->tagDefinitions().contains(tag))
            {
                QMessageBox::warning(this, tr("Tag exists"), tr("Tag name already exists."));
                return;
            }
            session->manageTagDefinitions({tag}, true);
            return;
        }
        const auto &torrents = connection->pane->model()->torrents();
        if ((category || tagGroup) && (action == Action::Remove || action == Action::RemoveUnused))
        {
            QStringList definitions = category ? connection->pane->categories() : connection->pane->tagDefinitions().values();
            QStringList remove;
            if (action == Action::Remove)
            {
                if (named && definitions.contains(name)) remove.append(name);
            }
            else
            {
                QSet<QString> used;
                for (const auto &torrent : torrents)
                {
                    const auto membership = torrent.value(category ? QStringLiteral("category") : QStringLiteral("tags"));
                    if (!membership.isString())
                    {
                        QMessageBox::information(this, tr("Membership unavailable"), tr("The server has not supplied all torrent memberships."));
                        return;
                    }
                    if (category)
                    {
                        QString cat = membership.toString();
                        while (!cat.isEmpty())
                        {
                            used.insert(cat);
                            const auto slash = cat.lastIndexOf(QLatin1Char('/'));
                            if (slash < 0) break;
                            cat.truncate(slash);
                        }
                    }
                    else for (const auto &tag : membership.toString().split(QLatin1Char(','), Qt::SkipEmptyParts))
                        used.insert(tag.trimmed());
                }
                for (const auto &entry : definitions)
                    if (!used.contains(entry)) remove.append(entry);
            }
            if (remove.isEmpty()) return;
            if (category && action == Action::Remove
                && QMessageBox::question(this, tr("Remove category"),
                    tr("Remove this category and its subcategories? Existing torrents may change category or location on the server."),
                    QMessageBox::Yes | QMessageBox::No, QMessageBox::No) != QMessageBox::Yes)
                return;
            if (!groupValid()) return;
            if (category) session->removeCategories(remove);
            else for (qsizetype i = 0; i < remove.size(); i += 128)
                session->manageTagDefinitions(remove.mid(i, 128), false);
            return;
        }
        if (tracker && action == Action::Remove && named)
        {
            if (session->capabilities().status(Remote::ServerCapabilities::Feature::TrackerRemoval)
                != Remote::ServerCapabilities::Status::Supported) return;
            if (name == QLatin1String("(unknown tracker)")) return;
            if ((m_settings->value(QStringLiteral("Preferences/Advanced/ConfirmRemoveTrackerFromAllTorrents"), true).toBool()
                && QMessageBox::question(this, tr("Removal confirmation"),
                    tr("Are you sure you want to remove tracker \"%1\" from all torrents on %2?")
                        .arg(name, connection->profile.name),
                    QMessageBox::Yes | QMessageBox::No, QMessageBox::No) != QMessageBox::Yes)
                || !groupValid())
                return;
            QHash<QString, QStringList> removals;
            const auto &trackers = connection->pane->trackerDefinitions();
            for (auto it = trackers.constBegin(); it != trackers.constEnd(); ++it)
            {
                if (QUrl(it.key()).host().compare(name, Qt::CaseInsensitive) != 0) continue;
                for (const auto &hash : it.value())
                    if (connection->pane->model()->torrents().contains(hash))
                        removals[hash].append(it.key());
            }
            if (removals.isEmpty())
            {
                QMessageBox::information(this, tr("Tracker unavailable"), tr("The server has not supplied the tracker memberships needed for safe removal."));
                return;
            }
            for (auto it = removals.constBegin(); it != removals.constEnd(); ++it)
                for (qsizetype i = 0; i < it.value().size(); i += 128)
                    session->removeTorrentTrackers(it.key(), it.value().mid(i, 128));
            return;
        }
        // Upstream's bulk actions target all visible rows, not selected rows.
        QStringList hashes;
        auto *proxy = connection->pane->proxy();
        for (int row = 0; row < proxy->rowCount(); ++row)
        {
            const auto hash = connection->pane->model()->hashForRow(proxy->mapToSource(proxy->index(row, 0)).row());
            if (!hash.isEmpty()) hashes.append(hash);
        }
        if (hashes.isEmpty()) return;
        switch (action)
        {
        case Action::Start: session->commandTorrents(Command::Start, hashes); break;
        case Action::ForceStart: session->commandTorrents(Command::ForceStart, hashes); break;
        case Action::Stop: session->commandTorrents(Command::Stop, hashes); break;
        case Action::RemoveTorrents: removeRemoteTorrents(connection, hashes); break;
        default: break;
        }
    });
    connect(connection->pane, &ServerPane::torrentTagRequested, this,
        [session, selectedForContext](const QString &tag, bool add) {
            const QStringList hashes = selectedForContext();
            if (!hashes.isEmpty())
                session->changeTorrentTags(hashes, {tag}, add);
        });
    connect(connection->pane, &ServerPane::torrentNewTagsRequested, this,
        [this, session, selectedForContext]() {
            WideInputDialog dialog(this);
            dialog.setObjectName(QStringLiteral("newTorrentTagsDialog"));
            dialog.setWindowTitle(tr("Add tags"));
            dialog.setLabelText(tr("Tag names (comma separated):"));
            dialog.setInputMode(QInputDialog::TextInput);
            DialogSizing::widen(dialog);
            trackDialogGeometry(dialog, QStringLiteral("NewTorrentTags"));
            if (dialog.exec() != QDialog::Accepted)
                return;
            QStringList tags;
            for (QString value : dialog.textValue().split(QLatin1Char(','), Qt::SkipEmptyParts))
            {
                value = value.trimmed();
                if (!value.isEmpty() && !tags.contains(value))
                    tags.append(value);
            }
            const QStringList hashes = selectedForContext();
            if (!tags.isEmpty() && !hashes.isEmpty())
                session->createAndAddTorrentTags(hashes, tags);
        });
    connect(connection->pane, &ServerPane::torrentClearTagsRequested, this,
        [this, session, selectedForContext]() {
            const QStringList hashes = selectedForContext();
            if (hashes.isEmpty())
                return;
            const auto decision = m_settings->value(QStringLiteral("Preferences/Advanced/ConfirmRemoveAllTags"), true).toBool()
                ? QMessageBox::question(this, tr("Remove all tags"),
                    tr("Remove all tags from %1 selected torrent(s) on this server? "
                       "Global tag definitions will be kept.").arg(hashes.size()),
                    QMessageBox::Yes | QMessageBox::Cancel, QMessageBox::Cancel)
                : QMessageBox::Yes;
            if (decision == QMessageBox::Yes && selectedForContext() == hashes)
                session->changeTorrentTags(hashes, {}, false);
        });
    connect(connection->pane, &ServerPane::torrentAutoManagementRequested, this,
        [this, session, selectedForContext, connection](bool enabled) {
            const QStringList hashes = selectedForContext();
            const auto allKnown = [&]() {
                const auto &torrents = connection->pane->model()->torrents();
                return !hashes.isEmpty() && std::all_of(hashes.cbegin(), hashes.cend(),
                    [&torrents](const QString &hash) {
                        return torrents.value(hash).value(QStringLiteral("auto_tmm")).isBool();
                    });
            };
            if (!allKnown())
                return;
            if (enabled)
            {
                // Enabling Auto TMM can cause the *remote server* to move
                // existing data under its own Saving Management rules.
                // Require an explicit opt-in before sending anything.
                QMessageBox warning(this);
                warning.setObjectName(QStringLiteral(
                    "enableAutomaticTorrentManagementWarning"));
                warning.setIcon(QMessageBox::Warning);
                warning.setWindowTitle(tr("Enable Automatic Torrent Management?"));
                warning.setText(tr("qBittorrent may move downloaded files for "
                    "%1 selected torrent(s) on server %2.")
                    .arg(hashes.size()).arg(connection->profile.name));
                warning.setInformativeText(tr(
                    "The remote server controls where files are stored, "
                    "including category-based paths and its Saving Management "
                    "settings. Enabling this option may relocate existing data."));
                QPushButton *enable = warning.addButton(
                    tr("Enable"), QMessageBox::AcceptRole);
                QPushButton *cancel = warning.addButton(QMessageBox::Cancel);
                warning.setDefaultButton(cancel);
                warning.exec();
                // A connection or selection may have changed during a modal
                // dialog; never apply a stale command to another server.
                if (warning.clickedButton() != enable
                    || selectedForContext() != hashes || !allKnown())
                    return;
            }
            session->setTorrentAutoManagement(hashes, enabled);
        });
    connect(session, &Remote::RemoteSession::torrentDetailsReceived,
            connection->pane, &ServerPane::displayTorrentDetails);
    connect(session, &Remote::RemoteSession::torrentDetailsFailed,
            connection->pane, &ServerPane::displayTorrentDetailsError);

    connect(connection->pane->table()->selectionModel(),
            &QItemSelectionModel::selectionChanged, this,
            [this, connection]() {
                if (activeConnection() == connection)
                    updateTorrentActionState();
            });

    // Listen to the real Qt source and filtered proxy models, not to a
    // separate count derived from individual sidebar labels. Qt emits these
    // signals for live sync additions/removals and combined filter changes.
    const auto updateCount = [this, connection]() {
        if (activeConnection() == connection)
            updateTorrentCount();
    };
    for (auto *model : {static_cast<QAbstractItemModel *>(connection->pane->model()),
                        static_cast<QAbstractItemModel *>(connection->pane->proxy())})
    {
        connect(model, &QAbstractItemModel::rowsInserted, this, updateCount);
        connect(model, &QAbstractItemModel::rowsRemoved, this, updateCount);
        connect(model, &QAbstractItemModel::modelReset, this, updateCount);
        connect(model, &QAbstractItemModel::layoutChanged, this, updateCount);
    }

    connection->pane->clearQueueCapability();
    connection->pane->setEnabled(false);
    const int tabIndex = m_views->insertTab(qBound(0, insertionIndex, m_views->count()),
        connection->pane, upstreamIcon("folder-remote"), profile.name);
    auto *closeButton = new QToolButton(m_views->tabBar());
    closeButton->setObjectName(QStringLiteral("serverTabCloseButton"));
    closeButton->setText(QStringLiteral("×"));
    closeButton->setAccessibleName(tr("Close tab"));
    closeButton->setAutoRaise(true);
    closeButton->setFocusPolicy(Qt::NoFocus);
    closeButton->setStyleSheet(QStringLiteral("QToolButton { color: #e53935; font-weight: bold; }"));
    m_views->tabBar()->setTabButton(tabIndex, QTabBar::RightSide, closeButton);
    connect(closeButton, &QToolButton::clicked, this, [this, connection]() {
        removeConnection(connection);
    });
    updateServerTab(connection);
    if (silentReconnect && previouslySelected && m_views->indexOf(previouslySelected.data()) >= 0)
        m_views->setCurrentWidget(previouslySelected.data());
    else
        m_views->setCurrentWidget(connection->pane);
    updateActiveUi();

    // Inspect the actual server certificate before permitting TLS errors.
    // This callback runs synchronously from QNetworkReply::sslErrors.
    Remote::ProfileStore trustStore(*m_settings);
    session->setCertificateTrust(
        trustStore.trustedCertificateFingerprint(profile),
        [this, profile, automaticReconnect](const Remote::CertificateChallenge &challenge) {
            // Automatic recovery must never open a trust dialog or accept
            // a changed certificate. Explicit reconnect allows user review.
            if (m_interfaceLocked || automaticReconnect) return false;
            const bool changed = !challenge.previousFingerprint.isEmpty();
            QMessageBox prompt(this);
            prompt.setObjectName(QStringLiteral("certificateTrustDialog"));
            prompt.setWindowTitle(changed
                ? tr("Server Certificate Changed")
                : challenge.endpointIdentityMismatch ? tr("Certificate Identity Mismatch")
                : tr("Trust Server Certificate"));
            prompt.setIcon(QMessageBox::Warning);
            prompt.setTextFormat(Qt::PlainText);
            QString summary = changed
                ? tr("The saved server presents a different HTTPS certificate.")
                : tr("This server's HTTPS certificate is not trusted by the system.");
            if (challenge.endpointIdentityMismatch)
                summary = (changed ? summary + QStringLiteral("\n\n") : QString())
                    + tr("The certificate does not match the server address you entered. "
                         "This can happen with a default NAS certificate, but can also "
                         "indicate that you are connecting to the wrong server.");
            prompt.setText(summary);

            const QSslCertificate &certificate = challenge.certificate;
            const QString subject = certificate.subjectInfo(
                QSslCertificate::CommonName).join(QStringLiteral(", "));
            const QString issuer = certificate.issuerInfo(
                QSslCertificate::CommonName).join(QStringLiteral(", "));
            QString description = tr(
                "Server: %1\n"
                "Subject: %2\n"
                "Issuer: %3\n"
                "Valid from: %4\n"
                "Valid until: %5\n\n"
                "Presented SHA-256 fingerprint:\n%6")
                .arg(challenge.endpoint,
                     subject,
                     issuer,
                     certificate.effectiveDate().toString(Qt::ISODate),
                     certificate.expiryDate().toString(Qt::ISODate),
                     challenge.presentedFingerprint.toUpper());

            if (changed)
                description += tr("\n\nPreviously trusted SHA-256 fingerprint:\n%1")
                    .arg(challenge.previousFingerprint.toUpper());

            if (!challenge.verificationErrors.isEmpty())
                description += tr("\n\nVerification issues:\n%1")
                    .arg(challenge.verificationErrors.join(QLatin1Char('\n')));

            description += tr(
                "\n\nOnly approve if you've verified this fingerprint "
                "against the certificate installed on your server. "
                "Trust applies only to this exact certificate and saved server address.");
            prompt.setInformativeText(description);
            prompt.setDetailedText(certificate.toText());
            auto *rejectButton = prompt.addButton(tr("Reject"), QMessageBox::RejectRole);
            auto *trustButton = prompt.addButton(
                tr("Trust This Certificate"), QMessageBox::AcceptRole);
            prompt.setDefaultButton(qobject_cast<QPushButton *>(rejectButton));
            prompt.exec();
            if (prompt.clickedButton() != trustButton)
                return false;

            Remote::ProfileStore store(*m_settings);
            if (!store.trustCertificate(profile, challenge.presentedFingerprint))
            {
                QMessageBox::warning(this, tr("Cannot Save Certificate Trust"),
                    tr("Certificate trust could not be saved. Connection remains blocked."));
                return false;
            }
            return true;
        });

    connect(session, &Remote::RemoteSession::connected, this,
        [this, connection, profile, password, previousWebUIProfile, preserveCredential](const QString &version,
                                               const QString &apiVersion) {
            if (!containsConnection(connection))
                return;
            connection->blankLoginVerified = connection->loginUsedBlank;
            connection->credentialsRejected = false;
            connection->version = version;
            connection->apiVersion = apiVersion;
            // On recovery keep actions disabled until the first complete,
            // validated snapshot (version reads alone are not sufficient).
            if (!connection->recovering)
            {
                connection->connected = true;
                connection->disconnectReason.clear();
                connection->pane->setEnabled(true);
                Diagnostics::record(QStringLiteral("gui.pane_enabled index=%1").arg(m_views->indexOf(connection->pane)));
                connection->pane->setRssAvailable(connection->session, m_rssAction && m_rssAction->isChecked());
                connection->pane->setLogAvailable(connection->session, m_ui->actionExecutionLogs->isChecked(),
                    m_settings->value("Layout/ExecutionLogTypes", 15).toInt());
            }
            updateServerTab(connection);
            using Feature = Remote::ServerCapabilities::Feature;
            const auto &capabilities = connection->session->capabilities();
            connection->pane->sidebar()->setCategoryEditingReason(
                capabilities.unavailableReason(Feature::SafeCategoryEditing));
            connection->pane->setTorrentControlReasons(
                capabilities.unavailableReason(Feature::TorrentStartStop),
                capabilities.unavailableReason(Feature::TorrentReannounce),
                capabilities.unavailableReason(Feature::TorrentTags),
                capabilities.unavailableReason(Feature::TorrentExport));
            connection->pane->setDetailOperationReasons(
                capabilities.unavailableReason(Feature::TrackerRemoval),
                capabilities.unavailableReason(Feature::TorrentReannounce),
                capabilities.unavailableReason(Feature::PeerManagement),
                capabilities.unavailableReason(Feature::WebSeedEditing),
                capabilities.unavailableReason(Feature::FileRename),
                capabilities.unavailableReason(Feature::ContentPathRename));
            connection->pane->setFileDownloadReason(capabilities.unavailableReason(Feature::TorrentFileDownload));
            connection->pane->setLegacyV1TorrentId(capabilities.legacyV1TorrentId());
            connection->pane->setTrackerUrlEditingSupported(
                connection->session->supportsTrackerUrlEditing(),
                capabilities.unavailableReason(Feature::TrackerUrlEditing));
            connection->pane->setSelectedTrackerReannounceSupported(
                connection->session->supportsSelectedTrackerReannounce(),
                capabilities.unavailableReason(Feature::SelectedTrackerReannounce));
            connection->pane->setTrackerTierEditingSupported(
                connection->session->supportsTrackerTierEditing(),
                capabilities.unavailableReason(Feature::TrackerTierEditing));
            connection->pane->setCommentEditingSupported(
                connection->session->supportsCommentEditing(),
                capabilities.unavailableReason(Feature::CommentEditing));
            if (activeConnection() == connection)
                updateActiveUi();

            if (!preserveCredential && profile.rememberPassword && !password.isEmpty() && m_vault->available())
            {
                QPointer<MainWindow> safeWindow(this);
                m_vault->write(profile, password, [safeWindow, profile, previousWebUIProfile](const QString &error) {
                    if (!safeWindow) return;
                    if (!error.isEmpty())
                        QMessageBox::warning(safeWindow,
                            QObject::tr("Cannot Remember Password"),
                            QObject::tr("Connected successfully, but the password was not saved: %1")
                                .arg(error));
                    else if (previousWebUIProfile.rememberPassword && !previousWebUIProfile.id.isEmpty()
                        && (QUrl(previousWebUIProfile.url).adjusted(QUrl::StripTrailingSlash)
                            != QUrl(profile.url).adjusted(QUrl::StripTrailingSlash)
                            || previousWebUIProfile.username != profile.username))
                    {
                        safeWindow->m_vault->erase(previousWebUIProfile, [safeWindow](const QString &reason) {
                            if (safeWindow && !reason.isEmpty())
                                QMessageBox::warning(safeWindow, QObject::tr("Cannot remove previous password"),
                                    QObject::tr("The new password was saved, but the old credential could not be removed: %1").arg(reason));
                        });
                    }
                });
            }
        });
    connect(session, &Remote::RemoteSession::dhtPreferenceObserved, this,
        [this, connection, session](const QJsonValue &enabled) {
            if (!containsConnection(connection) || connection->session != session || !connection->connected)
                return;
            connection->dhtEnabled = enabled;
            if (activeConnection() == connection)
                updateTransferRates(connection->pane);
        });
    connect(session, &Remote::RemoteSession::mainDataUpdated, this,
        [this, connection](const QJsonObject &payload) {
            if (!containsConnection(connection))
                return;
            // Initial and replacement snapshots establish a baseline only.
            QStringList added;
            const auto *model = connection->pane->model();
            if (model->hasFullSync() && !payload.value("full_update").toBool()
                && m_settings->value(QStringLiteral("Preferences/Advanced/DisplayNotifications"), true).toBool()
                && m_settings->value(QStringLiteral("Preferences/Advanced/NotifyTorrentAdded"), false).toBool())
            {
                const auto patches = payload.value("torrents").toObject();
                for (auto it = patches.constBegin(); it != patches.constEnd(); ++it)
                    if (!model->torrents().contains(it.key()))
                    {
                        const QString name = it.value().toObject().value("name").toString();
                        added.append(name.isEmpty() ? it.key() : name);
                    }
            }
            const auto previousNodes = connection->pane->serverState().value(QStringLiteral("dht_nodes"));
            connection->pane->applySync(payload);
            if (connection->recovering && connection->pane->hasFullSync())
            {
                connection->recovering = false;
                connection->connected = true;
                connection->disconnectReason.clear();
                connection->retryCookies.clear();
                connection->pane->setEnabled(true);
                Diagnostics::record(QStringLiteral("gui.pane_enabled index=%1").arg(m_views->indexOf(connection->pane)));
                connection->pane->setRssAvailable(connection->session, m_rssAction && m_rssAction->isChecked());
                connection->pane->setLogAvailable(connection->session, m_ui->actionExecutionLogs->isChecked(),
                    m_settings->value("Layout/ExecutionLogTypes", 15).toInt());
                updateServerTab(connection);
                if (activeConnection() == connection) updateActiveUi();
            }
            connection->pane->checkTrackerHealth(connection->session);
            const auto nodes = connection->pane->serverState().value(QStringLiteral("dht_nodes"));
            // One authenticated read when DHT telemetry first appears, and
            // another if a zero/nonzero transition suggests an external
            // setting change. Ordinary sync polls do not read preferences.
            if (connection->session && nodes.isDouble()
                && (!connection->dhtPreferenceRequested
                    || (previousNodes.isDouble()
                        && ((previousNodes.toDouble() == 0) != (nodes.toDouble() == 0)))))
            {
                connection->dhtPreferenceRequested = true;
                connection->session->requestPreferences([](const QJsonObject &) {}, [](const QString &) {});
            }
            if (connection->statistics)
                connection->statistics->updateStatistics(connection->pane->serverState());
            if (!added.isEmpty()) m_completionNotifier->deliverAdded(connection->profile.name, added);
            observeTorrentCompletions(*connection, payload);
            // No extra polling and no deletion from another server's data.
            // A partially accepted batch is retained in full if not confirmed.
            auto &pending = connection->pendingOriginalDeletions;
            for (qsizetype i = pending.size(); i > 0; --i)
            {
                const auto &entry = pending.at(i - 1);
                if (entry.deadline.hasExpired() || !m_settings->value(
                        QStringLiteral("Preferences/Downloads/DeleteOriginalTorrent"), false).toBool())
                {
                    const bool expired = entry.deadline.hasExpired();
                    pending.removeAt(i - 1);
                    if (expired)
                        statusBar()->showMessage(tr("Original .torrent files retained: server addition was not fully confirmed."), 8000);
                    continue;
                }
                bool confirmed = connection->pane->model()->hasFullSync();
                for (const auto &original : entry.originals)
                    if (existingHash(*connection->pane->model(), original.hashes).isEmpty())
                        confirmed = false;
                if (!confirmed) continue;
                const auto originals = entry.originals;
                pending.removeAt(i - 1);
                int retained = 0;
                for (const auto &original : originals)
                    if (!removeUnchangedOriginal(original)) ++retained;
                if (retained)
                    statusBar()->showMessage(tr("%1 original .torrent file(s) retained because they changed or could not be deleted.").arg(retained), 8000);
            }
            const QJsonObject state = payload.value(QStringLiteral("server_state")).toObject();
            const QJsonValue alt = state.value(QStringLiteral("use_alt_speed_limits"));
            if (payload.value(QStringLiteral("full_update")).toBool()
                || state.contains(QStringLiteral("use_alt_speed_limits")))
            {
                connection->altSpeedModeKnown = alt.isBool();
                connection->altSpeedMode = alt.toBool();
            }
            if (activeConnection() == connection)
            {
                updateTransferRates(connection->pane);
                updateServerFreeSpace();
                updateTorrentCount();
                updateTorrentActionState();
                updateTrayActionState();
            }
        });
    connect(session, &Remote::RemoteSession::operationSucceeded, this,
        [this, connection](const QString &description) {
            // HTTP request acceptance is not completion. Do not leave stale
            // "awaiting synchronization" banners over the server/version label.
            // A future activity log can show each server operation.
            if (containsConnection(connection)
                && description == tr("Set file priorities"))
            {
                QPointer<ServerPane> pane(connection->pane);
                QTimer::singleShot(500, this, [pane]() {
                    if (pane)
                        pane->refreshSelectedDetails();
                });
            }
        });
    connect(session, &Remote::RemoteSession::operationOutcomeUncertain, this,
        [this, connection](const QString &description, const QString &reason) {
            if (!containsConnection(connection))
                return;
            QMessageBox::warning(this, tr("Remote torrent operation outcome uncertain"),
                tr("%1 on %2: %3").arg(description, connection->profile.name, reason));
        });
    connect(session, &Remote::RemoteSession::operationFailed, this,
        [this, connection](const QString &description, const QString &reason) {
            if (!containsConnection(connection))
                return;
            QMessageBox::warning(this, tr("Remote torrent operation failed"),
                tr("%1 on %2 failed: %3")
                    .arg(description, connection->profile.name, reason));
            // Restore server-authoritative priorities when a checkbox action
            // was rejected. Never leave optimistic selection state misleading.
            if (description == tr("Set file priorities"))
                connection->pane->refreshSelectedDetails();
        });
    const auto promptForCredentials = [this, connection]() {
        // Defer the modal dialog until the failed session/callback unwinds.
        QTimer::singleShot(0, this, [this, connection]() {
            if (containsConnection(connection) && !connection->session)
                showConnectionDialog(connection->profile.id);
        });
    };
    connect(session, &Remote::RemoteSession::loginCredentialsRejected, this,
        [connection]() {
            connection->credentialsRejected = true;
            connection->blankLoginVerified = false;
        });
    connect(session, &Remote::RemoteSession::failed, this,
        [this, connection, session, silentReconnect, automaticReconnect, promptForCredentials](const QString &reason) {
            if (!containsConnection(connection) || connection->session != session)
                return;
            const bool retry = session->canRetryFailure() && connection->retryPassword.has_value()
                && (connection->pane->hasFullSync() || connection->recovering);
            if (retry)
                connection->retryCookies = session->recoveryCookies();
            disconnectConnection(connection, reason, retry);
            if (silentReconnect && !automaticReconnect && connection->credentialsRejected)
                promptForCredentials();
        });

    if (!automaticReconnect && profile.rememberPassword && password.isEmpty() && m_vault->available()
        && previousWebUIProfile.id.isEmpty())
    {
        QPointer<MainWindow> safeWindow(this);
        std::weak_ptr<SessionContext> weakConnection(connection);
        m_vault->read(profile,
            [safeWindow, weakConnection, profile, silentReconnect, promptForCredentials](const QString &savedPassword,
                                                   bool found, const QString &error) {
                const auto live = weakConnection.lock();
                if (!safeWindow || !live || !safeWindow->containsConnection(live) || !live->session)
                    return;
                if (!error.isEmpty())
                {
                    safeWindow->disconnectConnection(live,
                        QObject::tr("Could not read saved password: %1").arg(error));
                    if (silentReconnect) promptForCredentials();
                    return;
                }
                if (silentReconnect && (!found || savedPassword.isEmpty())
                    && !live->blankLoginVerified)
                {
                    safeWindow->disconnectConnection(live, QObject::tr("No saved password is available."));
                    promptForCredentials();
                    return;
                }
                live->loginUsedBlank = !found || savedPassword.isEmpty();
                live->retryPassword = found ? savedPassword : QString();
                live->session->connectToServer(profile,
                                                found ? savedPassword : QString());
            });
    }
    else
        session->connectToServer(profile, password, recoveryCookies);
}

void MainWindow::startFileRetrievalBatch(const std::shared_ptr<SessionContext> &connection,
    Remote::RemoteSession *session, QList<Remote::RemoteSession::FileDownload> jobs, const QStringList &issues)
{
    QPointer<Remote::RemoteSession> origin(session);
    if (!origin || !containsConnection(connection) || !connection->connected
        || connection->session != origin.data()) return;
    const QString batch = QUuid::createUuid().toString(QUuid::WithoutBraces);
    for (auto &job : jobs) job.batchId = batch;
    const auto report = [this, connection, origin, serverName = connection->profile.name]
        (int saved, const QStringList &errors, const QList<Remote::RemoteSession::FileDownload> &failed) {
        const QString summary = tr("%1: %2 file(s) saved; %3 not saved.")
            .arg(serverName).arg(saved).arg(errors.size());
        if (errors.isEmpty())
        {
            auto *message = new QMessageBox(QMessageBox::Information,
                tr("Remote file retrieval"), summary, QMessageBox::Ok, this);
            message->setTextFormat(Qt::PlainText);
            message->setAttribute(Qt::WA_DeleteOnClose);
            message->show();
            return;
        }
        // QMessageBox uses a fixed-size layout. Use a normal
        // modeless dialog so long paths and diagnostics can expand.
        auto *message = new QDialog(this);
        message->setObjectName(QStringLiteral("remoteFileRetrievalErrors"));
        message->setWindowTitle(tr("Remote file retrieval"));
        message->setAttribute(Qt::WA_DeleteOnClose);
        message->setSizeGripEnabled(true);
        auto *layout = new QVBoxLayout(message);
        auto *heading = new QLabel(summary, message);
        heading->setTextFormat(Qt::PlainText);
        heading->setWordWrap(true);
        heading->setTextInteractionFlags(Qt::TextSelectableByMouse);
        layout->addWidget(heading);
        auto *details = new QPlainTextEdit(message);
        details->setObjectName(QStringLiteral("remoteFileRetrievalErrorDetails"));
        details->setReadOnly(true);
        details->setPlainText(errors.join(QLatin1Char('\n')));
        layout->addWidget(details, 1);
        auto *buttons = new QDialogButtonBox(QDialogButtonBox::Ok, message);
        if (!failed.isEmpty())
        {
            auto *retry = buttons->addButton(tr("Retry Failed Files"), QDialogButtonBox::ActionRole);
            retry->setObjectName(QStringLiteral("remoteFileRetrievalRetry"));
            const auto available = [this, connection, origin, failed]() {
                if (!origin || !containsConnection(connection) || !connection->connected
                    || connection->session != origin.data()
                    || origin->capabilities().status(Remote::ServerCapabilities::Feature::TorrentFileDownload)
                        != Remote::ServerCapabilities::Status::Supported) return false;
                for (const auto &job : failed)
                    if (!connection->pane->model()->torrents().contains(job.hash)) return false;
                return true;
            };
            retry->setEnabled(available());
            connect(retry, &QPushButton::clicked, message,
                [this, message, retry, available, connection, origin, failed]() {
                    if (!available())
                    {
                        retry->setEnabled(false);
                        retry->setToolTip(tr("The original torrent or server connection is no longer available."));
                        return;
                    }
                    retry->setEnabled(false);
                    QList<Remote::RemoteSession::FileDownload> jobs;
                    QStringList issues;
                    for (auto job : failed)
                    {
                        const QFileInfo target(job.destination);
                        const QFileInfo parent(target.absolutePath());
                        // Do not follow newly redirected parent paths or
                        // overwrite anything created since the last attempt.
                        if (!parent.isDir() || parent.canonicalFilePath() != QDir::cleanPath(parent.absoluteFilePath())
                            || target.isSymLink() || (target.exists() && !target.isFile()))
                        {
                            issues.append(tr("%1: destination is no longer safe").arg(job.destination));
                            continue;
                        }
                        if (target.exists())
                        {
                            if (!job.replaceExisting
                                || QMessageBox::question(message, tr("Replace existing file?"),
                                    tr("Replace the existing file after a successful retry?\n%1").arg(job.destination),
                                    QMessageBox::Yes | QMessageBox::No, QMessageBox::No) != QMessageBox::Yes)
                            {
                                issues.append(tr("%1: existing file skipped").arg(job.destination));
                                continue;
                            }
                        }
                        else job.replaceExisting = false;
                        jobs.append(job);
                    }
                    if (!available()) { retry->setEnabled(true); return; }
                    message->accept();
                    startFileRetrievalBatch(connection, origin.data(), jobs, issues);
                });
        }
        connect(buttons, &QDialogButtonBox::accepted, message, &QDialog::accept);
        layout->addWidget(buttons);
        message->resize(760, 360);
        message->show();
    };
    if (jobs.isEmpty()) { report(0, issues, {}); return; }
    // Modeless per-batch transfer window. No dialog event loop or
    // network request blocks the rest of the application.
    auto *progress = new QDialog(this);
    progress->setObjectName(QStringLiteral("remoteFileTransferProgress"));
    progress->setWindowTitle(tr("Remote file retrieval — %1").arg(connection->profile.name));
    auto *layout = new QVBoxLayout(progress);
    auto *summary = new QLabel(progress);
    summary->setTextFormat(Qt::PlainText);
    layout->addWidget(summary);
    auto *bar = new QProgressBar(progress);
    bar->setRange(0, 1000);
    bar->setFormat(QStringLiteral("%p%"));
    layout->addWidget(bar);
    auto *table = new QTreeWidget(progress);
    table->setRootIsDecorated(false);
    table->setHeaderLabels({tr("Destination"), tr("Received"), tr("Size"), tr("Status")});
    table->setColumnWidth(0, 340);
    layout->addWidget(table);
    auto *buttons = new QHBoxLayout;
    auto *background = new QPushButton(tr("Run in Background"), progress);
    background->setObjectName(QStringLiteral("remoteFileTransferBackground"));
    background->setToolTip(tr("Hide this window and continue downloading. Reopen it from View > File Transfers."));
    auto *cancel = new QPushButton(tr("Cancel transfers"), progress);
    buttons->addStretch();
    buttons->addWidget(background);
    buttons->addWidget(cancel);
    layout->addLayout(buttons);
    progress->resize(760, 360);
    
    // Track each live batch independently of the selected server tab.
    // Hiding a progress window must not reject it or cancel its jobs.
    QString serverLabel = connection->profile.name;
    serverLabel.replace(QLatin1Char('&'), QStringLiteral("&&"));
    auto *reopen = m_fileTransferMenu->addAction(
        tr("%1 — Transfer %2 (%3 file(s))")
            .arg(serverLabel).arg(++m_nextFileTransferBatch).arg(jobs.size()));
    reopen->setObjectName(QStringLiteral("remoteFileTransferReopen"));
    m_fileTransferMenu->setEnabled(true);
    connect(background, &QPushButton::clicked, progress, &QWidget::hide);
    connect(reopen, &QAction::triggered, progress, [progress]() {
        if (progress->isMinimized()) progress->showNormal();
        else progress->show();
        progress->raise();
        progress->activateWindow();
    });
    const auto removeTransferAction = [menu = QPointer<QMenu>(m_fileTransferMenu),
                                        action = QPointer<QAction>(reopen)]() {
        if (!menu || !action) return;
        menu->removeAction(action.data());
        action->deleteLater();
        menu->setEnabled(!menu->actions().isEmpty());
    };
    connect(progress, &QObject::destroyed, m_fileTransferMenu, removeTransferAction);
    
    struct TransferRow
    {
        QTreeWidgetItem *item = nullptr;
        qint64 size = 0;
        qint64 received = 0;
        bool done = false;
        Remote::RemoteSession::FileDownload job;
    };
    struct BatchProgress
    {
        QHash<QString, TransferRow> rows;
        QElapsedTimer clock;
        int saved = 0;
        qsizetype remaining = 0;
        QStringList errors;
        QList<Remote::RemoteSession::FileDownload> failed;
        bool cancelled = false;
    };
    auto state = std::make_shared<BatchProgress>();
    state->remaining = jobs.size();
    state->errors = issues;
    for (const auto &job : jobs)
    {
        auto *item = new QTreeWidgetItem(table, {job.destination, BytePresentation::dataSize(0),
            BytePresentation::dataSize(job.size), tr("Queued")});
        item->setToolTip(0, job.destination);
        state->rows.insert(job.destination, {item, job.size, 0, false, job});
    }
    state->clock.start();
    const auto refresh = [state, summary, bar]() {
        double total = 0, received = 0, left = 0;
        for (const auto &row : std::as_const(state->rows))
        {
            total += static_cast<double>(row.size);
            received += static_cast<double>(row.received);
            if (!row.done) left += static_cast<double>(row.size - row.received);
        }
        const double seconds = state->clock.elapsed() / 1000.0;
        const double speed = seconds > 0.0 ? received / seconds : 0.0;
        QString eta = QStringLiteral("—");
        if (speed > 0.0 && left / speed < 1.0e12)
        {
            const qint64 remainingSeconds = static_cast<qint64>(std::ceil(left / speed));
            eta = tr("%1h %2m %3s").arg(remainingSeconds / 3600)
                .arg((remainingSeconds / 60) % 60).arg(remainingSeconds % 60);
        }
        bar->setValue(total > 0.0 ? static_cast<int>(1000.0 * received / total)
            : (state->remaining == 0 ? 1000 : 0));
        summary->setText(tr("%1 / %2 • %3 saved, %4 pending • Average %5 • ETA %6")
            .arg(BytePresentation::format(received), BytePresentation::format(total))
            .arg(state->saved).arg(state->remaining)
            .arg(BytePresentation::format(speed, 1, true), eta));
    };
    auto *refreshTimer = new QTimer(progress);
    refreshTimer->setInterval(500);
    connect(refreshTimer, &QTimer::timeout, progress, refresh);
    connect(cancel, &QPushButton::clicked, progress, &QDialog::reject);
    connect(progress, &QDialog::rejected, origin.data(), [origin, batch, state]() {
        state->cancelled = true;
        if (origin) origin->cancelFileDownloads(batch);
    });
    connect(origin.data(), &Remote::RemoteSession::fileDownloadProgress, progress,
        [state, batch](const QString &id, const QString &destination, qint64 received, qint64) {
            if (id != batch) return;
            auto it = state->rows.find(destination);
            if (it == state->rows.end() || it->done) return;
            it->received = qBound(qint64(0), received, it->size);
            it->item->setText(1, BytePresentation::dataSize(it->received));
            it->item->setText(3, tr("Downloading"));
        });
    connect(origin.data(), &Remote::RemoteSession::fileDownloadFinished, progress,
        [this, progress, state, batch, refresh, refreshTimer, report, removeTransferAction]
        (const QString &id, const QString &destination, bool success, const QString &reason) {
            if (id != batch) return;
            auto it = state->rows.find(destination);
            if (it == state->rows.end() || it->done) return;
            it->done = true;
            if (success)
            {
                ++state->saved;
                it->received = it->size;
                it->item->setText(1, BytePresentation::dataSize(it->size));
            }
            else
            {
                state->errors.append(destination + QStringLiteral(": ") + reason);
                if (!state->cancelled) state->failed.append(it->job);
            }
            it->item->setText(3, success ? tr("Saved") : tr("Not saved"));
            it->item->setToolTip(3, reason);
            --state->remaining;
            refresh();
            if (state->remaining == 0)
            {
                refreshTimer->stop();
                removeTransferAction();
                progress->hide();
                progress->deleteLater();
                QTimer::singleShot(0, this, [state, report]() { report(state->saved, state->errors, state->cancelled
                    ? QList<Remote::RemoteSession::FileDownload>{} : state->failed); });
            }
        });
    connect(origin.data(), &QObject::destroyed, progress, &QObject::deleteLater);
    refresh();
    refreshTimer->start();
    progress->show();
    origin->queueFileDownloads(jobs);
}

void MainWindow::disconnectCurrentServer()
{
    if (auto connection = activeConnection())
        disconnectConnection(connection, tr("Disconnected manually."));
}

void MainWindow::applyFontPointSize(int points)
{
    const int ceiling = qMax(m_baseFontPointSize, maxFontSize);
    m_fontPointSize = qBound(m_baseFontPointSize, points, ceiling);

    QFont font = originalSystemFont();
    if (m_fontPointSize != m_baseFontPointSize)
        font.setPointSize(m_fontPointSize);
    // At the minimum, use the exact original font, including its pixel-size
    // specification if that is how the Qt theme defined it.

    // QApplication's font is inherited by Qt widgets (including menus,
    // dialogs and dynamically constructed per-server panes). Keep the
    // original font family, weight, style and desktop theme untouched.
    QApplication::setFont(font);
    setFont(font);

    if (m_settings)
    {
        if (m_fontPointSize == m_baseFontPointSize)
            m_settings->remove(QLatin1String(fontSettingsKey));
        else
            m_settings->setValue(QLatin1String(fontSettingsKey), m_fontPointSize);
    }

    // The sidebar's fixed-height lists and the upstream cached name-column
    // delegate require layout invalidation after a global font change.
    if (m_views)
        for (auto *pane : findChildren<ServerPane *>())
            pane->refreshFontMetrics();

    updateStatusBarFieldWidths();
    updateFontActionStates();
}

void MainWindow::updateFontActionStates()
{
    if (m_increaseFontAction)
        m_increaseFontAction->setEnabled(
            m_fontPointSize < qMax(m_baseFontPointSize, maxFontSize));
    if (m_decreaseFontAction)
        m_decreaseFontAction->setEnabled(m_fontPointSize > m_baseFontPointSize);
    if (m_resetFontAction)
        m_resetFontAction->setEnabled(m_fontPointSize != m_baseFontPointSize);
}

void MainWindow::trackDialogGeometry(QDialog &dialog, const QString &name)
{
    const QString key = QStringLiteral("Layout/Dialogs/") + name;
    const QByteArray saved = m_settings->value(key).toByteArray();
    if (!saved.isEmpty())
        dialog.restoreGeometry(saved);

    // Native qBittorrent centers Preferences over the parent window.
    // Migrate the old offset Preferences placement once, then preserve
    // the position the user deliberately chooses on subsequent launches.
    const QString centeredKey = key + QStringLiteral("/CenterVersion");
    const bool migratePreferences = name == QLatin1String("Preferences")
        && m_settings->value(centeredKey, 0).toInt() < 1;
    if (saved.isEmpty() || migratePreferences)
    {
        const QPoint parentCenter = mapToGlobal(rect().center());
        QPoint topLeft = parentCenter - QPoint(dialog.width() / 2, dialog.height() / 2);
        const QScreen *screen = QGuiApplication::screenAt(parentCenter);
        if (!screen)
            screen = QGuiApplication::primaryScreen();
        if (screen)
        {
            const QRect available = screen->availableGeometry();
            const int maxX = qMax(available.left(), available.right() + 1 - dialog.width());
            const int maxY = qMax(available.top(), available.bottom() + 1 - dialog.height());
            topLeft.setX(qBound(available.left(), topLeft.x(), maxX));
            topLeft.setY(qBound(available.top(), topLeft.y(), maxY));
        }
        dialog.move(topLeft);
    }

    // Only geometry is stored, never credentials or dialog contents.
    connect(&dialog, &QDialog::finished, &dialog,
            [this, &dialog, key, centeredKey, name](int) {
        m_settings->setValue(key, dialog.saveGeometry());
        if (name == QLatin1String("Preferences"))
            m_settings->setValue(centeredKey, 1);
    });
}

void MainWindow::restoreWindowLayout()
{
    m_preferredServerId =
        m_settings->value(QStringLiteral("Layout/ActiveServer")).toString();
    const QByteArray geometry =
        m_settings->value(QStringLiteral("Layout/MainWindow/Geometry")).toByteArray();
    if (!geometry.isEmpty())
        restoreGeometry(geometry);
    const QByteArray state =
        m_settings->value(QStringLiteral("Layout/MainWindow/State")).toByteArray();
    if (!state.isEmpty())
        restoreState(state, 1);

    if (m_settings->value(QStringLiteral("Layout/MainWindow/Maximized"), false).toBool()
        && !isMaximized())
        setWindowState(windowState() | Qt::WindowMaximized);
    // QMainWindow::restoreState() also restores toolbar visibility. Always
    // explicitly apply our saved View menu choices after it: setChecked()
    // alone emits nothing when an action is already checked, even if the
    // restored widget is unexpectedly hidden.
    // Previous versions recorded false while the entire window was hidden
    // to tray. Recover that poisoned persisted state once, not on every run.
    // After migration, intentionally hidden toolbars still stay hidden.
    if (m_settings->value(QStringLiteral("Layout/ViewVisibilityVersion"), 0).toInt() < 2)
    {
        m_settings->setValue(QStringLiteral("Layout/ToolbarVisible"), true);
        m_settings->setValue(QStringLiteral("Layout/StatusbarVisible"), true);
        m_settings->setValue(QStringLiteral("Layout/ViewVisibilityVersion"), 2);
    }
    const bool toolbarVisible = m_settings->value(
        QStringLiteral("Layout/ToolbarVisible"), true).toBool();
    const bool statusbarVisible = m_settings->value(
        QStringLiteral("Layout/StatusbarVisible"), true).toBool();
    m_ui->actionTopToolBar->setChecked(toolbarVisible);
    m_ui->toolBar->setVisible(toolbarVisible);
    m_ui->actionShowStatusbar->setChecked(statusbarVisible);
    m_ui->statusBar->setVisible(statusbarVisible);
    m_ui->actionShowFiltersSidebar->setChecked(
        m_settings->value(QStringLiteral("Layout/SidebarVisible"), true).toBool());

    // Explicit Behavior startup state takes precedence over the prior
    // window's last minimized state; showForStartup() applies it once.
}

void MainWindow::closeEvent(QCloseEvent *event)
{
    if (m_updateBusy && !m_updateExit)
    {
        event->ignore();
        return;
    }
    if (m_interfaceLocked && !m_forceExit)
    {
        event->ignore();
        showUnlockScreen();
        return;
    }
    if (!m_forceExit && m_trayIcon && m_trayIcon->isVisible()
        && m_settings->value(
            QStringLiteral("Preferences/Behavior/CloseToTray"), false).toBool())
    {
        m_wasMaximizedBeforeTray = isMaximized();
        event->ignore();
        hide();
        return;
    }
    if (!m_updateExit && m_settings->value(
            QStringLiteral("Preferences/Behavior/ConfirmExit"), false).toBool())
    {
        QWidget *confirmationParent = m_interfaceLocked
            ? static_cast<QWidget *>(m_unlockDialog.get()) : this;
        const auto response = QMessageBox::question(confirmationParent,
            tr("Quit qBittorrent Remote?"),
            tr("Close qBittorrent Remote? Remote server torrents will continue running."),
            QMessageBox::Yes | QMessageBox::No, QMessageBox::No);
        if (response != QMessageBox::Yes)
        {
            m_forceExit = false;
            event->ignore();
            return;
        }
    }
    for (const auto &connection : m_connections)
    {
        connection->retryTimer->stop();
        connection->retryPassword.reset();
        connection->retryCookies.clear();
        if (connection->pane)
            connection->pane->saveLayout(*m_settings, connection->profile.id);
    }
    if (m_emptyPane)
        m_emptyPane->saveLayout(*m_settings, QStringLiteral("empty-pane"));

    m_settings->setValue(QStringLiteral("Layout/MainWindow/Geometry"), saveGeometry());
    m_settings->setValue(QStringLiteral("Layout/MainWindow/State"), saveState(1));
    m_settings->setValue(QStringLiteral("Layout/MainWindow/Minimized"), isMinimized());
    m_settings->setValue(QStringLiteral("Layout/MainWindow/Maximized"), isMaximized());
    // isVisible() returns false for a visible toolbar/statusbar whenever
    // their parent window is hidden to the system tray. Save the user's
    // explicit View menu choices instead, not ancestor visibility.
    m_settings->setValue(QStringLiteral("Layout/ToolbarVisible"),
                         m_ui->actionTopToolBar->isChecked());
    m_settings->setValue(QStringLiteral("Layout/StatusbarVisible"),
                         m_ui->actionShowStatusbar->isChecked());
    m_settings->setValue(QStringLiteral("Layout/SidebarVisible"),
                         m_ui->actionShowFiltersSidebar->isChecked());
    if (!m_preferredServerId.isEmpty())
        m_settings->setValue(QStringLiteral("Layout/ActiveServer"), m_preferredServerId);
    m_settings->sync();
    QMainWindow::closeEvent(event);
}

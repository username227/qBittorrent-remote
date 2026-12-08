// SPDX-License-Identifier: GPL-3.0-or-later
#include "gui/MainWindow.h"
#include "gui/CompletionNotifier.h"
#include "ui_mainwindow.h"
#include "RemoteBuildVersion.h"
#include "app/Diagnostics.h"

#include <QAction>
#include <QApplication>
#include <QCloseEvent>
#include <QCryptographicHash>
#include <QDialog>
#include <QDialogButtonBox>
#include <QEvent>
#include <QFormLayout>
#include <QKeySequence>
#include <QLabel>
#include <QLineEdit>
#include <QMenu>
#include <QMessageBox>
#include <QPasswordDigestor>
#include <QPushButton>
#include <QPointer>
#include <QRandomGenerator>
#include <QSystemTrayIcon>
#include <QTimer>
#include <QVariantMap>
#include <QVBoxLayout>

namespace
{
constexpr auto stateKey = "InterfaceLock/State";
constexpr int saltSize = 16;
constexpr int digestSize = 32;
constexpr int iterations = 600000;
constexpr int passwordLimit = 256;

bool validVerifier(const QByteArray &verifier)
{
    return verifier.size() == 1 + saltSize + digestSize && verifier[0] == '1';
}

QByteArray derive(const QString &password, const QByteArray &salt)
{
    return QPasswordDigestor::deriveKeyPbkdf2(QCryptographicHash::Sha256,
        password.toUtf8(), salt, iterations, digestSize);
}

QByteArray makeVerifier(const QString &password)
{
    QByteArray salt;
    salt.reserve(saltSize);
    for (int i = 0; i < saltSize; ++i)
        salt.append(static_cast<char>(QRandomGenerator::system()->generate() & 0xff));
    const QByteArray digest = derive(password, salt);
    if (digest.size() != digestSize) return {};
    return QByteArrayLiteral("1") + salt + digest;
}

bool matches(const QByteArray &verifier, const QString &password)
{
    if (!validVerifier(verifier) || password.isEmpty()) return false;
    const auto digest = derive(password, verifier.mid(1, saltSize));
    if (digest.size() != digestSize) return false;
    unsigned difference = 0;
    for (int i = 0; i < digestSize; ++i)
        difference |= static_cast<unsigned char>(digest[i])
            ^ static_cast<unsigned char>(verifier[1 + saltSize + i]);
    return difference == 0;
}

QLineEdit *passwordField(QWidget *parent, const char *name)
{
    auto *edit = new QLineEdit(parent);
    edit->setObjectName(QString::fromLatin1(name));
    edit->setEchoMode(QLineEdit::Password);
    edit->setMaxLength(passwordLimit);
    edit->setInputMethodHints(Qt::ImhHiddenText | Qt::ImhNoPredictiveText | Qt::ImhSensitiveData);
    return edit;
}

// An independent window remains reachable without a tray host. Closing it,
// pressing Escape, or invoking its system menu cannot reveal the main window.
class UnlockDialog final : public QDialog
{
public:
    // Use normal native dialog decorations and focus handling. The close
    // event and Escape are rejected by the dialog, not by a global input filter.
    UnlockDialog() : QDialog(nullptr) {}
    void reject() override {}
protected:
    void closeEvent(QCloseEvent *event) override { event->ignore(); }
};
}

void MainWindow::setupInterfaceLock()
{
    auto *action = m_ui->actionLock;
    action->setVisible(true);
    action->setText(tr("L&ock qBittorrent Remote"));
    action->setShortcut(QKeySequence(Qt::CTRL | Qt::Key_L));
    connect(action, &QAction::triggered, this, &MainWindow::lockInterface);
    auto *menu = new QMenu(this);
    auto *lock = menu->addAction(tr("&Lock now"));
    lock->setObjectName(QStringLiteral("lockInterfaceNow"));
    connect(lock, &QAction::triggered, this, &MainWindow::lockInterface);
    auto *set = menu->addAction(tr("&Set Password"));
    set->setObjectName(QStringLiteral("setInterfaceLockPassword"));
    connect(set, &QAction::triggered, this, [this] { configureLockPassword(); });
    m_clearLockPasswordAction = menu->addAction(tr("&Clear Password"));
    m_clearLockPasswordAction->setObjectName(QStringLiteral("clearInterfaceLockPassword"));
    m_clearLockPasswordAction->setEnabled(false);
    connect(m_clearLockPasswordAction, &QAction::triggered, this,
        [this] { configureLockPassword(true); });
    action->setMenu(menu);
}

void MainWindow::restoreInterfaceLock()
{
    const auto state = m_settings->value(QLatin1String(stateKey)).toMap();
    m_lockVerifier = state.value(QStringLiteral("verifier")).toByteArray();
    m_clearLockPasswordAction->setEnabled(!m_lockVerifier.isEmpty());
    if (state.value(QStringLiteral("locked")).toBool())
        enterInterfaceLock();
}

bool MainWindow::saveInterfaceLockState(const QByteArray &verifier, bool locked)
{
    const auto previous = m_settings->value(QLatin1String(stateKey));
    m_settings->setValue(QLatin1String(stateKey), QVariantMap{
        {QStringLiteral("verifier"), verifier}, {QStringLiteral("locked"), locked}});
    m_settings->sync();
    if (m_settings->status() != QSettings::NoError)
    {
        // Do not claim a state change which could not be saved. Preserve the
        // previous state in memory too, and attempt to restore its setting.
        if (previous.isValid()) m_settings->setValue(QLatin1String(stateKey), previous);
        else m_settings->remove(QLatin1String(stateKey));
        m_settings->sync();
        return false;
    }
    m_lockVerifier = verifier;
    m_clearLockPasswordAction->setEnabled(!verifier.isEmpty());
    return true;
}

void MainWindow::configureLockPassword(bool clear)
{
    if (m_interfaceLocked || (clear && m_lockVerifier.isEmpty())) return;
    QDialog dialog(this);
    dialog.setObjectName(QStringLiteral("interfaceLockPasswordDialog"));
    dialog.setWindowTitle(clear ? tr("Clear UI lock password") : tr("UI lock password"));
    auto *layout = new QVBoxLayout(&dialog);
    auto *explanation = new QLabel(clear
        ? tr("Enter the current interface lock password to remove it.")
        : tr("Choose a password for the local desktop interface. It is independent of server credentials. Keep it somewhere safe."), &dialog);
    explanation->setWordWrap(true);
    layout->addWidget(explanation);
    auto *form = new QFormLayout;
    layout->addLayout(form);
    QLineEdit *current = nullptr, *password = nullptr, *confirm = nullptr;
    if (!m_lockVerifier.isEmpty())
    {
        current = passwordField(&dialog, "currentInterfaceLockPassword");
        form->addRow(tr("Current password:"), current);
    }
    if (!clear)
    {
        password = passwordField(&dialog, "newInterfaceLockPassword");
        confirm = passwordField(&dialog, "confirmInterfaceLockPassword");
        form->addRow(tr("New password:"), password);
        form->addRow(tr("Confirm password:"), confirm);
    }
    auto *message = new QLabel(&dialog);
    message->setWordWrap(true);
    message->setTextFormat(Qt::PlainText);
    layout->addWidget(message);
    auto *buttons = new QDialogButtonBox(QDialogButtonBox::Ok | QDialogButtonBox::Cancel, &dialog);
    layout->addWidget(buttons);
    auto *ok = buttons->button(QDialogButtonBox::Ok);
    connect(buttons, &QDialogButtonBox::rejected, &dialog, &QDialog::reject);
    connect(buttons, &QDialogButtonBox::accepted, &dialog, [&, this] {
        if (!ok->isEnabled()) return;
        if (current && !matches(m_lockVerifier, current->text()))
        {
            current->clear();
            message->setText(tr("Incorrect current password."));
            ok->setEnabled(false);
            QTimer::singleShot(1000, ok, [ok] { ok->setEnabled(true); });
            return;
        }
        if (!clear && (password->text().isEmpty() || password->text() != confirm->text()))
        {
            message->setText(tr("Enter a nonempty password and matching confirmation."));
            return;
        }
        const auto verifier = clear ? QByteArray{} : makeVerifier(password->text());
        if ((!clear && !validVerifier(verifier)) || !saveInterfaceLockState(verifier, false))
        {
            message->setText(tr("The password change could not be saved."));
            return;
        }
        dialog.accept();
    });
    dialog.setMinimumWidth(420);
    dialog.exec();
}

bool MainWindow::canLockInterface() const
{
    if (m_updateBusy || m_additionBusy || QApplication::activeModalWidget()) return false;
    // Do not obscure or suspend an already active confirmation, preferences,
    // statistics or transfer window. The user can close it before locking.
    for (auto *widget : QApplication::topLevelWidgets())
        if (widget != this && widget != m_unlockDialog.get() && widget->isVisible()
            && !qobject_cast<QMenu *>(widget)
            && widget->windowType() != Qt::ToolTip)
            return false;
    return true;
}

void MainWindow::lockInterface()
{
    if (m_interfaceLocked) { showUnlockScreen(); return; }
    if (!canLockInterface())
    {
        QMessageBox::information(this, tr("Lock interface"),
            tr("Close open dialogs and finish the current interactive operation before locking."));
        return;
    }
    if (m_lockVerifier.isEmpty()) configureLockPassword();
    if (m_lockVerifier.isEmpty()) return; // cancelled first-time setup
    if (!validVerifier(m_lockVerifier))
    {
        QMessageBox::warning(this, tr("Lock interface"),
            tr("The stored password verifier is invalid. The interface was not locked."));
        return;
    }
    if (!canLockInterface()) return;
    if (!saveInterfaceLockState(m_lockVerifier, true))
    {
        QMessageBox::warning(this, tr("Lock interface"), tr("The lock state could not be saved."));
        return;
    }
    enterInterfaceLock();
}

void MainWindow::enterInterfaceLock()
{
    if (!m_unlockDialog)
    {
        m_unlockDialog = std::make_unique<UnlockDialog>();
        auto *dialog = m_unlockDialog.get();
        dialog->setObjectName(QStringLiteral("interfaceUnlockDialog"));
        dialog->setWindowTitle(tr("qBittorrent Remote — Locked"));
        dialog->setWindowIcon(windowIcon());
        auto *layout = new QVBoxLayout(dialog);
        auto *title = new QLabel(tr("Interface locked"), dialog);
        auto font = title->font();
        font.setBold(true);
        title->setFont(font);
        layout->addWidget(title);
        auto *description = new QLabel(tr("Enter the local interface password to unlock.\nRemote torrents continue running."), dialog);
        description->setWordWrap(true);
        layout->addWidget(description);
        m_unlockPassword = passwordField(dialog, "interfaceUnlockPassword");
        m_unlockPassword->setAccessibleName(tr("Interface lock password"));
        layout->addWidget(m_unlockPassword);
        m_unlockMessage = new QLabel(dialog);
        m_unlockMessage->setObjectName(QStringLiteral("interfaceUnlockMessage"));
        m_unlockMessage->setWordWrap(true);
        m_unlockMessage->setTextFormat(Qt::PlainText);
        layout->addWidget(m_unlockMessage);
        m_unlockButton = new QPushButton(tr("Unlock"), dialog);
        m_unlockButton->setObjectName(QStringLiteral("interfaceUnlockButton"));
        m_unlockButton->setDefault(true);
        layout->addWidget(m_unlockButton);
        auto *quitButton = new QPushButton(tr("Quit"), dialog);
        quitButton->setObjectName(QStringLiteral("interfaceLockedQuitButton"));
        quitButton->setAutoDefault(false);
        layout->addWidget(quitButton);
        connect(quitButton, &QPushButton::clicked, this, &MainWindow::quitCompletely);
        auto *version = new QLabel(QString::fromLatin1(QBT_REMOTE_DISPLAY_VERSION), dialog);
        version->setObjectName(QStringLiteral("interfaceLockBuildVersion"));
        version->setTextFormat(Qt::PlainText);
        layout->addWidget(version, 0, Qt::AlignRight);
        connect(m_unlockButton, &QPushButton::clicked, this, &MainWindow::unlockInterface);
        connect(m_unlockPassword, &QLineEdit::returnPressed, m_unlockButton, &QPushButton::click);
        dialog->setMinimumWidth(360);
        m_lockedTrayMenu = new QMenu(dialog);
        m_lockedTrayMenu->setObjectName(QStringLiteral("lockedTrayMenu"));
        auto *unlock = m_lockedTrayMenu->addAction(tr("Unlock qBittorrent Remote…"));
        unlock->setObjectName(QStringLiteral("trayUnlockInterface"));
        connect(unlock, &QAction::triggered, this, &MainWindow::showUnlockScreen);
        auto *quit = m_lockedTrayMenu->addAction(tr("Quit"));
        quit->setObjectName(QStringLiteral("trayQuitLockedInterface"));
        connect(quit, &QAction::triggered, this, &MainWindow::quitCompletely);
    }
    if (isVisible()) m_wasMaximizedBeforeTray = isMaximized();
    else if (isMaximized()) m_wasMaximizedBeforeTray = true;
    m_interfaceLocked = true;
    if (m_completionNotifier) m_completionNotifier->setInterfaceLocked(true);
    if (auto *popup = QApplication::activePopupWidget()) popup->close();
    if (m_trayIcon) m_trayIcon->setContextMenu(m_lockedTrayMenu);
    m_unlockPassword->clear();
    m_unlockMessage->setText(validVerifier(m_lockVerifier) ? QString()
        : tr("The stored password verifier is invalid. The interface remains locked."));
    m_unlockButton->setEnabled(validVerifier(m_lockVerifier));
    // Keep native keyboard/mouse dispatch entirely in Qt. The main
    // window is hidden and disabled; its background sessions keep running.
    // The app-wide observer only suppresses unexpected window *shows*.
    hide();
    setEnabled(false);
    qApp->installEventFilter(this);
    showUnlockScreen();
    // QAction activation can originate in a toolbar/menu popup. Restore
    // focus once that native popup and its input grab have unwound.
    QTimer::singleShot(0, this, [this] {
        if (m_interfaceLocked) showUnlockScreen();
    });
    Diagnostics::record(QStringLiteral("gui.interface_lock.entered"));
}

void MainWindow::showUnlockScreen()
{
    if (!m_interfaceLocked || !m_unlockDialog) return;
    if (m_unlockDialog->isMinimized()) m_unlockDialog->showNormal();
    else m_unlockDialog->show();
    m_unlockDialog->raise();
    m_unlockDialog->activateWindow();
    m_unlockPassword->setFocus();
}

void MainWindow::unlockInterface()
{
    if (!m_interfaceLocked || !m_unlockButton->isEnabled()) return;
    Diagnostics::record(QStringLiteral("gui.interface_lock.unlock_requested"));
    const bool correct = matches(m_lockVerifier, m_unlockPassword->text());
    m_unlockPassword->clear();
    if (!correct)
    {
        Diagnostics::record(QStringLiteral("gui.interface_lock.rejected"));
        m_unlockMessage->setText(tr("Incorrect password."));
        m_unlockButton->setEnabled(false);
        QTimer::singleShot(1000, m_unlockButton, [this] {
            if (m_interfaceLocked) m_unlockButton->setEnabled(true);
        });
        m_unlockPassword->setFocus();
        return;
    }
    if (!saveInterfaceLockState(m_lockVerifier, false))
    {
        Diagnostics::record(QStringLiteral("gui.interface_lock.settings_error"));
        m_unlockMessage->setText(tr("The unlocked state could not be saved. The interface remains locked."));
        return;
    }
    m_interfaceLocked = false;
    qApp->removeEventFilter(this);
    if (m_trayIcon) m_trayIcon->setContextMenu(m_trayMenu);
    if (m_completionNotifier) m_completionNotifier->setInterfaceLocked(false);
    setAttribute(Qt::WA_DontShowOnScreen, false);
    setEnabled(true);
    Diagnostics::record(QStringLiteral("gui.interface_lock.unlocked"));
    updateActiveUi();
    if (m_wasMaximizedBeforeTray) showMaximized();
    else showNormal();
    m_unlockDialog->hide();
    raise();
    activateWindow();
}

bool MainWindow::filterLockedEvent(QObject *watched, QEvent *event)
{
    // Never intercept native keyboard, pointer, shortcut or focus events.
    // The hidden and disabled main window, restricted tray menu, and
    // explicit guards on external activation enforce the UI boundary.
    // Qt must deliver all events normally to the independent unlock window.
    if (event->type() != QEvent::Show) return false;
    auto *widget = qobject_cast<QWidget *>(watched);
    if (!widget || !widget->isWindow()) return false;
    for (auto *ancestor = watched; ancestor; ancestor = ancestor->parent())
        if (ancestor == m_unlockDialog.get()) return false;

    // Background callbacks can still open a QMessageBox while locked.
    // Suppress only such windows, not the application's event dispatch.
    const bool wasOffscreen = widget->testAttribute(Qt::WA_DontShowOnScreen);
    widget->setAttribute(Qt::WA_DontShowOnScreen, true);
    QPointer<QWidget> guard(widget);
    QTimer::singleShot(0, this, [this, guard, wasOffscreen] {
        if (!guard) return;
        if (guard.data() != this || m_interfaceLocked)
        {
            if (auto *dialog = qobject_cast<QDialog *>(guard.data()))
                dialog->done(QDialog::Rejected);
            else
                guard->hide();
        }
        if (guard) guard->setAttribute(Qt::WA_DontShowOnScreen, wasOffscreen);
    });
    return true;
}

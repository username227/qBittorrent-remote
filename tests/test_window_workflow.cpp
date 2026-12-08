// SPDX-License-Identifier: GPL-3.0-or-later
#include "gui/MainWindow.h"
#include "gui/WindowsUpdateDialog.h"
#include <QNetworkAccessManager>
#include <QNetworkReply>
#include <QNetworkRequest>
#include <QCryptographicHash>
#include <QJsonArray>
#include <QJsonDocument>
#include <QJsonObject>
#include <QFileInfo>
#include <QDir>
#include <cstring>
#include "gui/GuiDiagnostics.h"
#include "app/Diagnostics.h"
#include <QFile>
#include <QScopeGuard>

#include <QAction>
#include <QAbstractButton>
#include <QDialog>
#include <QDialogButtonBox>
#include <QMessageBox>
#include <QLineEdit>
#include <QPushButton>
#include <QTimer>
#include <QWindow>
#include <QIcon>
#include <QImage>
#include <QPalette>
#include <QSettings>
#include <QSystemTrayIcon>
#include <QTemporaryDir>
#include <QListWidget>
#include <QMenu>
#include <QMenuBar>
#include <QToolBar>
#include <QtTest/QtTest>

namespace
{
QString label(QAction *action)
{
    QString text = action->text();
    text.remove(QLatin1Char('&'));
    return text;
}

// Locate menu items as a user sees them, without invoking internal methods.
QAction *menuAction(MainWindow &window, const QString &menuName, const QString &actionName)
{
    for (QAction *top : window.menuBar()->actions())
    {
        if (label(top) != menuName || !top->menu())
            continue;

        for (QAction *child : top->menu()->actions())
        {
            if (label(child) == actionName)
                return child;
        }
    }
    return nullptr;
}
// A disposable network boundary, serving release JSON and installer bytes
// asynchronously to the actual user-facing update dialog. Never run setup.
class UpdateReply final : public QNetworkReply
{
public:
    UpdateReply(const QNetworkRequest &request, QByteArray bytes, QObject *parent)
        : QNetworkReply(parent), m_bytes(std::move(bytes))
    {
        setRequest(request);
        setUrl(request.url());
        setAttribute(QNetworkRequest::HttpStatusCodeAttribute, 200);
        open(QIODevice::ReadOnly | QIODevice::Unbuffered);
        QTimer::singleShot(0, this, [this] {
            if (isFinished()) return;
            emit readyRead();
            if (isFinished()) return;
            setFinished(true);
            emit finished();
        });
    }
    void abort() override
    {
        if (isFinished()) return;
        setError(QNetworkReply::OperationCanceledError, QStringLiteral("Cancelled"));
        setFinished(true);
        emit finished();
    }
    qint64 bytesAvailable() const override { return m_bytes.size() - m_offset + QNetworkReply::bytesAvailable(); }
protected:
    qint64 readData(char *data, qint64 max) override
    {
        const auto count = qMin(max, qint64(m_bytes.size()) - m_offset);
        if (count <= 0) return -1;
        std::memcpy(data, m_bytes.constData() + m_offset, size_t(count));
        m_offset += count;
        return count;
    }
private:
    QByteArray m_bytes;
    qint64 m_offset = 0;
};

class UpdateNetwork final : public QNetworkAccessManager
{
public:
    QByteArray installer = "disposable test installer bytes";
    bool corrupt = false;
    bool omitDigest = false;
    int downloads = 0;
protected:
    QNetworkReply *createRequest(Operation op, const QNetworkRequest &request, QIODevice *out) override
    {
        Q_UNUSED(op)
        Q_UNUSED(out)
        if (request.url().host() == QLatin1String("api.github.com"))
        {
            QJsonObject asset{{"name", "qBittorrent-Remote-9.0.0-beta.2-Windows-x64-Setup.exe"},
                {"state", "uploaded"}, {"size", qint64(installer.size())},
                {"browser_download_url", "https://github.com/username227/qBittorrent-remote/releases/download/v9.0.0-beta.2/qBittorrent-Remote-9.0.0-beta.2-Windows-x64-Setup.exe"}};
            if (!omitDigest) asset.insert("digest", QStringLiteral("sha256:")
                + QString::fromLatin1(QCryptographicHash::hash(installer, QCryptographicHash::Sha256).toHex()));
            const QJsonObject release{{"tag_name", "v9.0.0-beta.2"}, {"draft", false},
                {"prerelease", true}, {"assets", QJsonArray{asset}}};
            return new UpdateReply(request, QJsonDocument(QJsonArray{release}).toJson(), this);
        }
        ++downloads;
        QByteArray body = installer;
        if (corrupt) body[0] = 'X';
        return new UpdateReply(request, body, this);
    }
};
} // namespace

class WindowWorkflowTest final : public QObject
{
    Q_OBJECT

private slots:
    void opensAndExitsThroughTheMenu()
    {
        QTemporaryDir logs;
        QVERIFY(logs.isValid());
        QVERIFY(Diagnostics::start(logs.path()));
        const auto stopLogging = qScopeGuard([] { Diagnostics::stop(); });
        GuiDiagnostics monitor;
        MainWindow window;
        window.show();
        QTRY_VERIFY(window.isVisible());

        // The visible application continues to dispatch heartbeat events.
        const auto trace = [&logs]() {
            QFile file(logs.filePath(QStringLiteral("diagnostics.log")));
            return file.open(QIODevice::ReadOnly) ? file.readAll() : QByteArray{};
        };
        QTRY_VERIFY_WITH_TIMEOUT(trace().contains("gui.heartbeat")
            && trace().contains("serverPane=0/"), 4000);

        QAction *exit = menuAction(window, QStringLiteral("File"), QStringLiteral("Exit"));
        QVERIFY2(exit && exit->isEnabled(), "File > Exit must be available.");
        exit->trigger();

        QTRY_VERIFY(!window.isVisible());
    }

    void windowsUpdateMenuMatchesPlatform()
    {
        MainWindow window;
        window.show();
        QTRY_VERIFY(window.isVisible());
        auto *action = menuAction(window, QStringLiteral("Help"), QStringLiteral("Check for Updates..."));
#ifdef Q_OS_WIN
        QVERIFY(action && action->isEnabled());
#else
        QVERIFY(!action);
#endif
    }

    void updateDialogVerifiesReleaseBeforeLaunch()
    {
        QWidget parent;
        parent.show();
        UpdateNetwork network;
        int launches = 0;
        QString retained;
        bool correctBytes = false;
        int confirmation = 0;
        bool decline = false;
        QTimer driver;
        driver.setInterval(5);
        connect(&driver, &QTimer::timeout, &parent, [&] {
            auto *box = qobject_cast<QMessageBox *>(QApplication::activeModalWidget());
            if (!box) return;
            if (box->standardButtons().testFlag(QMessageBox::Yes))
            {
                ++confirmation;
                box->button(decline ? QMessageBox::No : QMessageBox::Yes)->click();
            }
            else if (box->button(QMessageBox::Ok))
                box->button(QMessageBox::Ok)->click();
        });
        driver.start();
        const auto launch = [&](const QString &path, QString &) {
            ++launches;
            retained = path;
            QFile file(path);
            correctBytes = file.open(QIODevice::ReadOnly) && file.readAll() == network.installer;
            return true;
        };
        QVERIFY(WindowsUpdate::check(&parent, QStringLiteral("9.0.0-beta.1"), network, launch));
        QCOMPARE(launches, 1);
        QCOMPARE(confirmation, 2);
        QVERIFY(correctBytes);
        const QString temp = QFileInfo(retained).absolutePath();
        QVERIFY(QFile::remove(retained));
        QVERIFY(QDir().rmdir(temp));

        network.corrupt = true;
        QVERIFY(!WindowsUpdate::check(&parent, QStringLiteral("9.0.0-beta.1"), network, launch));
        QCOMPARE(launches, 1);
        QCOMPARE(network.downloads, 2);
        network.corrupt = false;
        network.omitDigest = true;
        QVERIFY(!WindowsUpdate::check(&parent, QStringLiteral("9.0.0-beta.1"), network, launch));
        QCOMPARE(network.downloads, 2);
        network.omitDigest = false;
        QVERIFY(!WindowsUpdate::check(&parent, QStringLiteral("8.0.0"), network, launch));
        QCOMPARE(network.downloads, 2);
        QVERIFY(!WindowsUpdate::check(&parent, QStringLiteral("9.0.0-beta.2"), network, launch));
        QCOMPARE(network.downloads, 2);
        decline = true;
        QVERIFY(!WindowsUpdate::check(&parent, QStringLiteral("9.0.0-beta.1"), network, launch));
        QCOMPARE(network.downloads, 2);
        QCOMPARE(launches, 1);
    }

    void bundledSvgIconsRenderOnToolbarAndSidebar()
    {
        MainWindow window;
        window.show();
        QTRY_VERIFY(window.isVisible());

        // Merely checking QIcon::isNull() is insufficient: a missing SVG
        // engine can leave a non-null QIcon that renders no pixmap.
        QAction *open = menuAction(window, QStringLiteral("File"),
                                   QStringLiteral("Add Torrent File..."));
        QVERIFY2(open, "File > Open should retain the native toolbar action.");
        QVERIFY2(!open->icon().pixmap(QSize(24, 24)).isNull(),
                 "The original Open SVG toolbar icon must render, including on Windows.");

        const auto lists = window.findChildren<QListWidget *>(QStringLiteral("filterList"));
        QVERIFY2(!lists.isEmpty() && lists.first()->count() > 0,
                 "The native filters sidebar must contain its status entries.");
        QVERIFY2(!lists.first()->item(0)->icon().pixmap(QSize(16, 16)).isNull(),
                 "The original filter status SVG icon must render, including on Windows.");

        QVERIFY2(!window.windowIcon().pixmap(QSize(32, 32)).isNull(),
                 "The native application window SVG icon must render.");
    }

#ifdef Q_OS_WIN
    void windowsSidebarUsesCompactIconAndFontAwareRows()
    {
        MainWindow window;
        window.show();
        QTRY_VERIFY(window.isVisible());

        const auto lists = window.findChildren<QListWidget *>(QStringLiteral("filterList"));
        QVERIFY2(!lists.isEmpty(), "Expected Windows sidebar filter lists.");

        for (QListWidget *list : lists)
        {
            QVERIFY2(list->count() > 0, "Each filter section must have entries.");
            const int minimumHeight = qMax(list->fontMetrics().height(),
                                            list->iconSize().height());
            const int expectedHeight = minimumHeight + 4;
            for (int i = 0; i < list->count(); ++i)
            {
                QCOMPARE(list->item(i)->sizeHint().height(), expectedHeight);
                QCOMPARE(list->sizeHintForRow(i), expectedHeight);
            }
            QCOMPARE(list->height(),
                     list->count() * expectedHeight + 2 * list->frameWidth());
        }
    }
#endif

    void savedTrayStyleRendersReadableArtworkAcrossThemes()
    {
        QTemporaryDir tmp;
        QVERIFY(tmp.isValid());
        QSettings settings(tmp.filePath(QStringLiteral("icons.ini")), QSettings::IniFormat);
        const QString style = QStringLiteral("Preferences/Behavior/TrayIconStyle");
        // Inspect the actual tray widget, even in CI without a native tray host.
        settings.setValue(style, 0);
        {
            MainWindow window(nullptr, &settings);
            window.show();
            QTRY_VERIFY(window.isVisible());
            auto *tray = window.findChild<QSystemTrayIcon *>(QStringLiteral("remoteTrayIcon"));
            QVERIFY(tray);
            QCOMPARE(tray->isVisible(), QSystemTrayIcon::isSystemTrayAvailable());
            const QImage normal = tray->icon().pixmap(32, 32).toImage();
            QVERIFY(!normal.isNull());
            const QColor background = normal.pixelColor(16, 5);
            QVERIFY(background.alpha() > 200);
            QVERIFY(background.green() > background.red() + 30);
            QVERIFY(background.green() >= background.blue());
            QCOMPARE(window.windowIcon().pixmap(32, 32).toImage(), normal);
        }
        // An explicit opt-out must override the enabled-by-default setting.
        settings.setValue(QStringLiteral("Preferences/Behavior/EnableTray"), false);
        // Reopen with saved Monochrome, then change the live window palette.
        settings.setValue(style, 1);
        MainWindow window(nullptr, &settings);
        window.show();
        auto *tray = window.findChild<QSystemTrayIcon *>(QStringLiteral("remoteTrayIcon"));
        QVERIFY(tray);
        QVERIFY(!tray->isVisible());
        const auto checkSymbolic = [tray](bool lightInk) {
            const QImage img = tray->icon().pixmap(32, 32).toImage();
            QVERIFY(!img.isNull());
            int opaqueInterior = 0;
            int transparentInterior = 0;
            int appropriateInk = 0;
            for (int y = 5; y < 27; ++y)
                for (int x = 5; x < 27; ++x)
                {
                    if ((x - 16) * (x - 16) + (y - 16) * (y - 16) > 100)
                        continue;
                    const QColor pixel = img.pixelColor(x, y);
                    if (pixel.alpha() < 20) ++transparentInterior;
                    if (pixel.alpha() > 180)
                    {
                        ++opaqueInterior;
                        if (lightInk ? pixel.lightness() > 180 : pixel.lightness() < 100)
                            ++appropriateInk;
                    }
                }
            // A solid disc had no transparent interior; require real letter strokes.
            QVERIFY(opaqueInterior > 15);
            QVERIFY(transparentInterior > 40);
            QVERIFY(appropriateInk > 15);
        };
        QPalette light = window.palette();
        light.setColor(QPalette::Window, QColor(Qt::white));
        light.setColor(QPalette::WindowText, QColor(Qt::black));
        window.setPalette(light);
        QCoreApplication::processEvents();
        checkSymbolic(false);
        QPalette dark = light;
        dark.setColor(QPalette::Window, QColor(QStringLiteral("#202020")));
        dark.setColor(QPalette::WindowText, QColor(Qt::white));
        window.setPalette(dark);
        QCoreApplication::processEvents();
        checkSymbolic(true);
        const QColor windowColor = window.windowIcon().pixmap(32, 32)
            .toImage().pixelColor(16, 5);
        QVERIFY(windowColor.green() > windowColor.red() + 30);
    }

    void interfaceLockSurvivesRestartWithoutTray()
    {
        QTemporaryDir tmp;
        QVERIFY(tmp.isValid());
        QSettings settings(tmp.filePath("lock.ini"), QSettings::IniFormat);
        settings.setValue("Preferences/Behavior/EnableTray", false);
        const QString password = QStringLiteral("test");
        {
            MainWindow window(nullptr, &settings);
            window.show();
            auto *lock = window.findChild<QAction *>("actionLock");
            QVERIFY(lock && lock->isVisible());
            QTimer::singleShot(0, &window, [&] {
                auto *dialog = QApplication::activeModalWidget();
                if (!dialog) return;
                auto *first = dialog->findChild<QLineEdit *>("newInterfaceLockPassword");
                auto *confirm = dialog->findChild<QLineEdit *>("confirmInterfaceLockPassword");
                auto *buttons = dialog->findChild<QDialogButtonBox *>();
                if (!first || !confirm || !buttons) { qobject_cast<QDialog *>(dialog)->reject(); return; }
                first->setText(password);
                confirm->setText(password);
                buttons->button(QDialogButtonBox::Ok)->click();
            });
            lock->trigger();
            QTRY_VERIFY(!window.isVisible());
            QVERIFY(settings.value("InterfaceLock/State").toMap().value("locked").toBool());
            settings.sync();
            QFile stored(settings.fileName());
            QVERIFY(stored.open(QIODevice::ReadOnly));
            QVERIFY(!stored.readAll().contains(password.toUtf8()));
            // Windows may deny QSettings' atomic replacement of an open file.
            // A real user does not hold the configuration open while unlocking.
            stored.close();
            // Exercise the initial native unlock window, not only a restored
            // lock after restart. The user activates the native dialog.
            QDialog *initial = nullptr;
            for (auto *widget : QApplication::topLevelWidgets())
                if (widget->objectName() == QLatin1String("interfaceUnlockDialog"))
                    initial = qobject_cast<QDialog *>(widget);
            QVERIFY(initial && initial->isVisible() && initial->isEnabled());
            auto *initialEdit = initial->findChild<QLineEdit *>("interfaceUnlockPassword");
            auto *initialButton = initial->findChild<QPushButton *>("interfaceUnlockButton");
            QVERIFY(initialEdit && initialButton && initial->windowHandle());
            QTest::mouseClick(initial->windowHandle(), Qt::LeftButton, Qt::NoModifier,
                              initialEdit->mapTo(initial, initialEdit->rect().center()));
            for (const auto key : {Qt::Key_T, Qt::Key_E, Qt::Key_S, Qt::Key_T})
                QTest::keyClick(initial->windowHandle(), key);
            QTRY_COMPARE(initialEdit->text(), password);
            QTest::keyClick(initial->windowHandle(), Qt::Key_Return);
            QTRY_VERIFY(window.isVisible());
            QVERIFY(!initial->isVisible());
            QVERIFY(!settings.value("InterfaceLock/State").toMap().value("locked").toBool());
            lock->trigger();
            QTRY_VERIFY(!window.isVisible());
            QVERIFY(settings.value("InterfaceLock/State").toMap().value("locked").toBool());
            // Explicit Quit must not require the password or clear the lock.
            auto *quit = initial->findChild<QPushButton *>("interfaceLockedQuitButton");
            QVERIFY(quit && quit->isVisible());
            settings.setValue("Preferences/Behavior/ConfirmExit", true);
            QTimer::singleShot(0, initial, [] {
                if (auto *confirmation = qobject_cast<QMessageBox *>(QApplication::activeModalWidget()))
                    confirmation->button(QMessageBox::No)->click();
            });
            quit->click();
            QVERIFY(initial->isVisible());
            QVERIFY(!window.isVisible());
            QVERIFY(settings.value("InterfaceLock/State").toMap().value("locked").toBool());
            QTimer::singleShot(0, initial, [] {
                if (auto *confirmation = qobject_cast<QMessageBox *>(QApplication::activeModalWidget()))
                    confirmation->button(QMessageBox::Yes)->click();
            });
            quit->click();
            QTRY_VERIFY(!initial->isVisible());
            QVERIFY(!window.isVisible());
            QVERIFY(settings.value("InterfaceLock/State").toMap().value("locked").toBool());
        }
        MainWindow reopened(nullptr, &settings);
        reopened.showForStartup();
        QTRY_VERIFY(!reopened.isVisible());
        QDialog *unlock = nullptr;
        for (auto *widget : QApplication::topLevelWidgets())
            if (widget->objectName() == QLatin1String("interfaceUnlockDialog"))
                unlock = qobject_cast<QDialog *>(widget);
        QVERIFY(unlock && unlock->isVisible());
        QTest::keyClick(unlock, Qt::Key_Escape);
        QVERIFY(unlock->isVisible());
        QVERIFY(!unlock->close());
        auto *edit = unlock->findChild<QLineEdit *>("interfaceUnlockPassword");
        auto *button = unlock->findChild<QPushButton *>("interfaceUnlockButton");
        QVERIFY(edit && button);
        // Send events through the native QWindow, not directly to the
        // QLineEdit or QPushButton. A global event filter can otherwise
        // silently break desktop input while programmatic setters pass.
        auto *handle = unlock->windowHandle();
        QVERIFY(handle);
        QTest::mouseClick(handle, Qt::LeftButton, Qt::NoModifier,
                          edit->mapTo(unlock, edit->rect().center()));
        QTest::keyClick(handle, Qt::Key_X);
        QTRY_COMPARE(edit->text(), QStringLiteral("x"));
        QTest::mouseClick(handle, Qt::LeftButton, Qt::NoModifier,
                          button->mapTo(unlock, button->rect().center()));
        QVERIFY(!reopened.isVisible());
        QVERIFY(unlock->isVisible());
        QVERIFY(edit->text().isEmpty());
        QVERIFY(!button->isEnabled());
        QTRY_VERIFY_WITH_TIMEOUT(button->isEnabled(), 5000);
        QTest::mouseClick(handle, Qt::LeftButton, Qt::NoModifier,
                          edit->mapTo(unlock, edit->rect().center()));
        for (const auto key : {Qt::Key_T, Qt::Key_E, Qt::Key_S, Qt::Key_T})
            QTest::keyClick(handle, key);
        QTRY_COMPARE(edit->text(), password);
        QTest::mouseClick(handle, Qt::LeftButton, Qt::NoModifier,
                          button->mapTo(unlock, button->rect().center()));
        QTRY_VERIFY(reopened.isVisible());
        QVERIFY(!unlock->isVisible());
        QVERIFY(!settings.value("InterfaceLock/State").toMap().value("locked").toBool());
    }

    void userCanHideAndRestoreFiltersSidebar()
    {
        MainWindow window;
        window.show();
        QTRY_VERIFY(window.isVisible());

        QAction *toggle = menuAction(window, QStringLiteral("View"), QStringLiteral("Filters Sidebar"));
        QWidget *sidebar = window.findChild<QWidget *>(QStringLiteral("filterSidebar"));
        QVERIFY2(toggle && sidebar, "View must offer a working Filters Sidebar toggle.");
        QTRY_VERIFY(sidebar->isVisible());

        toggle->trigger();
        QTRY_VERIFY(!sidebar->isVisible());

        toggle->trigger();
        QTRY_VERIFY(sidebar->isVisible());
    }

    void userCanHideAndRestoreToolbar()
    {
        MainWindow window;
        window.show();
        QTRY_VERIFY(window.isVisible());

        QAction *toggle = menuAction(window, QStringLiteral("View"), QStringLiteral("Top Toolbar"));
        QToolBar *toolbar = window.findChild<QToolBar *>();
        QVERIFY2(toggle && toolbar, "The toolbar must be available from View.");
        QTRY_VERIFY(toolbar->isVisible());

        toggle->trigger();
        QTRY_VERIFY(!toolbar->isVisible());

        toggle->trigger();
        QTRY_VERIFY(toolbar->isVisible());
    }
};

// Preserve QtTest's native QApplication and test setup for this suite.
// The shared dispatcher selects this entry point before Qt is initialized.
#define main runWindowWorkflow
QTEST_MAIN(WindowWorkflowTest)
#undef main
#include "test_window_workflow.moc"

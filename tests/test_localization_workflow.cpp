// SPDX-License-Identifier: GPL-3.0-or-later
#include "gui/Localization.h"
#include "gui/MainWindow.h"
#include "gui/TorrentModel.h"

#include <QApplication>
#include <QAction>
#include <algorithm>
#include <QComboBox>
#include <QDialog>
#include <QDialogButtonBox>
#include <QFile>
#include <QPushButton>
#include <QSettings>
#include <QTemporaryDir>
#include <QTest>
#include <QTimer>

class LocalizationWorkflow : public QObject
{
    Q_OBJECT
private slots:
    void userSelectsLanguageAndLoadsOnNextStart()
    {
        QTemporaryDir dir;
        QVERIFY(dir.isValid());
        QSettings settings(dir.filePath("settings.ini"), QSettings::IniFormat);
        const auto available = Localization::languages(dir.path());
        QVERIFY(!available.isEmpty());
        QCOMPARE(available.first().id, QStringLiteral("en"));
        QVERIFY(!Localization::install(*qApp, settings, dir.path()));
        const auto german = std::find_if(available.cbegin(), available.cend(),
            [](const auto &language) { return language.id == QStringLiteral("de"); });
        if (german == available.cend())
            QFAIL("German experimental catalog was not embedded");
        bool selected = false;
        QTimer::singleShot(0, this, [&] {
            auto *dialog = qobject_cast<QDialog *>(QApplication::activeModalWidget());
            if (!dialog) return;
            auto *combo = dialog->findChild<QComboBox *>("interfaceLanguageCombo");
            auto *buttons = dialog->findChild<QDialogButtonBox *>();
            if (!combo || !buttons) { dialog->reject(); return; }
            const int index = combo->findData(QStringLiteral("de"));
            if (index < 0) { dialog->reject(); return; }
            combo->setCurrentIndex(index);
            selected = true;
            buttons->button(QDialogButtonBox::Ok)->click();
        });
        Localization::showLanguageDialog(nullptr, settings, dir.path());
        QVERIFY(selected);
        QCOMPARE(settings.value("Appearance/Language").toString(), QStringLiteral("de"));
        QCOMPARE(QCoreApplication::translate("MainWindow", "Language..."), QStringLiteral("Language..."));
        {
            auto translation = Localization::install(*qApp, settings, dir.path());
            QVERIFY(translation != nullptr);
            QCOMPARE(QCoreApplication::translate("MainWindow", "Language..."), QStringLiteral("Sprache..."));
            TorrentModel model;
            QCOMPARE(model.headerData(1, Qt::Horizontal).toString(), QStringLiteral("Größe"));
            MainWindow window(nullptr, &settings);
            auto *action = window.findChild<QAction *>("interfaceLanguageAction");
            QVERIFY(action);
            QCOMPARE(action->text(), QStringLiteral("Sprache..."));
        }

        for (const auto &language : available)
        {
            if (language.id == QStringLiteral("en")) continue;
            settings.setValue("Appearance/Language", language.id);
            auto translation = Localization::install(*qApp, settings, dir.path());
            QVERIFY2(translation != nullptr, qPrintable(language.id));
            QVERIFY(QCoreApplication::translate("MainWindow", "Language...") != QStringLiteral("Language..."));
        }

        const QString externalName = QStringLiteral("qbittorrent-remote_custom.qm");
        const QString externalPath = dir.filePath(externalName);
        QVERIFY(QFile::copy(german->file, externalPath));
        // QFile::copy preserves source permissions. The embedded QM is read-only,
        // and Windows refuses to delete a read-only file even in a writable directory.
        QVERIFY(QFile::setPermissions(externalPath,
            QFile::permissions(externalPath) | QFileDevice::WriteOwner | QFileDevice::WriteUser));
        settings.setValue("Appearance/Language", QStringLiteral("external:") + externalName);
        {
            auto translation = Localization::install(*qApp, settings, dir.path());
            QVERIFY(translation != nullptr);
            QCOMPARE(QCoreApplication::translate("MainWindow", "Language..."), QStringLiteral("Sprache..."));
        }
        QVERIFY(QFile::remove(dir.filePath(externalName)));
        QVERIFY(!Localization::install(*qApp, settings, dir.path()));
        QCOMPARE(QCoreApplication::translate("MainWindow", "Language..."), QStringLiteral("Language..."));
    }
};
QTEST_MAIN(LocalizationWorkflow)
#include "test_localization_workflow.moc"

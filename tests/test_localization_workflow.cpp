// SPDX-License-Identifier: GPL-3.0-or-later
#include "gui/Localization.h"
#include "gui/MainWindow.h"
#include "gui/RemotePreferencesDialog.h"
#include "gui/TorrentModel.h"
#include "gui/FilterSidebar.h"
#include <QListWidget>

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
        QCOMPARE(available.size(), 13);
        {
            MainWindow window(nullptr, &settings);
            QVERIFY(!window.findChild<QAction *>("interfaceLanguageAction"));
            RemotePreferencesDialog preferences(settings);
            auto *combo = preferences.findChild<QComboBox *>("comboLanguage");
            auto *buttons = preferences.findChild<QDialogButtonBox *>("buttonBox");
            QVERIFY(combo);
            QVERIFY(combo->isEnabled());
            QVERIFY(buttons);
            QCOMPARE(combo->currentData().toString(), QStringLiteral("en"));
            const QStringList ids{"de", "fr", "es", "pt_BR", "it", "ru", "pl", "zh_CN", "zh_TW", "ja", "ko", "tr"};
            for (const auto &id : ids)
            {
                const int index = combo->findData(id);
                QVERIFY2(index >= 0, qPrintable(id));
                QCOMPARE(combo->itemText(index), std::find_if(available.cbegin(), available.cend(),
                    [&id](const auto &language) { return language.id == id; })->name);
            }
            combo->setCurrentIndex(combo->findData(QStringLiteral("de")));
            buttons->button(QDialogButtonBox::Cancel)->click();
            QCOMPARE(settings.value("Appearance/Language", "en").toString(), QStringLiteral("en"));
        }
        {
            RemotePreferencesDialog preferences(settings);
            auto *combo = preferences.findChild<QComboBox *>("comboLanguage");
            auto *buttons = preferences.findChild<QDialogButtonBox *>("buttonBox");
            QVERIFY(combo);
            QVERIFY(buttons);
            combo->setCurrentIndex(combo->findData(QStringLiteral("de")));
            QVERIFY(buttons->button(QDialogButtonBox::Apply)->isEnabled());
            buttons->button(QDialogButtonBox::Apply)->click();
            QCOMPARE(settings.value("Appearance/Language").toString(), QStringLiteral("de"));
        }
        QCOMPARE(QCoreApplication::translate("TorrentModel", "Size"), QStringLiteral("Size"));
        {
            auto translation = Localization::install(*qApp, settings, dir.path());
            QVERIFY(translation != nullptr);
            TorrentModel model;
            QCOMPARE(model.headerData(1, Qt::Horizontal).toString(), QStringLiteral("Größe"));
            RemotePreferencesDialog preferences(settings);
            auto *combo = preferences.findChild<QComboBox *>("comboLanguage");
            QVERIFY(combo);
            QCOMPARE(combo->currentData().toString(), QStringLiteral("de"));
            QCOMPARE(combo->currentText(), QStringLiteral("Deutsch (Experimentell)"));
            auto *buttons = preferences.findChild<QDialogButtonBox *>("buttonBox");
            QVERIFY(buttons);
            QCOMPARE(buttons->button(QDialogButtonBox::Cancel)->text().remove(QLatin1Char('&')), QStringLiteral("Abbrechen"));
        }

        for (const auto &language : available)
        {
            if (language.id == QStringLiteral("en")) continue;
            settings.setValue("Appearance/Language", language.id);
            auto translation = Localization::install(*qApp, settings, dir.path());
            QVERIFY2(translation != nullptr, qPrintable(language.id));
            FilterSidebar sidebar;
            sidebar.updateCounts({});
            auto *statuses = sidebar.findChild<QListWidget *>("statusFilterList");
            if (!statuses)
            {
                for (auto *list : sidebar.findChildren<QListWidget *>())
                    if (list->count() == 14) { statuses = list; break; }
            }
            QVERIFY(statuses);
            const QStringList sourceStatuses{"Downloading", "Seeding", "Completed", "Running", "Stopped",
                "Active", "Inactive", "Stalled", "Stalled Uploading", "Stalled Downloading", "Checking", "Moving", "Errored"};
            for (const auto &source : sourceStatuses)
            {
                const auto translated = QCoreApplication::translate("FilterSidebar", source.toUtf8().constData());
                QVERIFY2(translated != source, qPrintable(language.id + QStringLiteral(": ") + source));
                bool displayed = false;
                for (int i = 0; i < statuses->count(); ++i)
                    if (statuses->item(i)->text() == QStringLiteral("%1 (%2)").arg(translated).arg(0))
                        displayed = true;
                QVERIFY2(displayed, qPrintable(translated));
            }
            QDialogButtonBox standard(QDialogButtonBox::Cancel | QDialogButtonBox::Apply
                | QDialogButtonBox::Open | QDialogButtonBox::Save | QDialogButtonBox::Yes | QDialogButtonBox::No);
            for (auto *button : standard.buttons())
                QVERIFY(!button->text().isEmpty());
            QVERIFY2(standard.button(QDialogButtonBox::Cancel)->text().remove(QLatin1Char('&'))
                != QStringLiteral("Cancel"), qPrintable(language.id));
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
            QCOMPARE(QCoreApplication::translate("TorrentModel", "Size"), QStringLiteral("Größe"));
        }
        QVERIFY(QFile::remove(dir.filePath(externalName)));
        QVERIFY(!Localization::install(*qApp, settings, dir.path()));
        QCOMPARE(QCoreApplication::translate("TorrentModel", "Size"), QStringLiteral("Size"));
    }
};
QTEST_MAIN(LocalizationWorkflow)
#include "test_localization_workflow.moc"

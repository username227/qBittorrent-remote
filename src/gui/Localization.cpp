// SPDX-License-Identifier: GPL-3.0-or-later
#include "gui/Localization.h"

#include <QApplication>
#include <QComboBox>
#include <QCoreApplication>
#include <QDesktopServices>
#include <QDir>
#include <QFileInfo>
#include <QMessageBox>
#include <QSettings>
#include <QStandardPaths>
#include <QUrl>

static void initializeTranslationResources()
{
    Q_INIT_RESOURCE(remote_translations);
}

namespace Localization
{
namespace
{
const QString settingKey = QStringLiteral("Appearance/Language");
const QString englishId = QStringLiteral("en");
struct Locale { const char *id; const char *name; };
const Locale locales[] = {
    {"de", "Deutsch"}, {"fr", "Français"}, {"es", "Español"},
    {"pt_BR", "Português (Brasil)"}, {"it", "Italiano"}, {"ru", "Русский"},
    {"pl", "Polski"}, {"zh_CN", "简体中文"}, {"zh_TW", "繁體中文"},
    {"ja", "日本語"}, {"ko", "한국어"}, {"tr", "Türkçe"}
};
}

QString externalDirectory()
{
    return QDir(QStandardPaths::writableLocation(QStandardPaths::AppLocalDataLocation))
        .filePath(QStringLiteral("translations"));
}

QList<Language> languages(const QString &directory)
{
    static const bool initialized = [] { initializeTranslationResources(); return true; }();
    Q_UNUSED(initialized);
    QList<Language> result{{englishId, QStringLiteral("English"), {}, false}};
    for (const auto &locale : locales)
    {
        const QString id = QString::fromLatin1(locale.id);
        const QString file = QStringLiteral(":/i18n/qbittorrent-remote_") + id + QStringLiteral(".qm");
        if (QFileInfo::exists(file))
            result.append({id, QString::fromUtf8(locale.name), file, false});
    }
    const QDir dir(directory);
    for (const auto &file : dir.entryInfoList({QStringLiteral("qbittorrent-remote_*.qm")},
             QDir::Files | QDir::Readable | QDir::NoSymLinks, QDir::Name))
    {
        result.append({QStringLiteral("external:") + file.fileName(),
            file.completeBaseName().mid(QStringLiteral("qbittorrent-remote_").size()),
            file.absoluteFilePath(), true});
    }
    return result;
}

std::unique_ptr<QTranslator> install(QApplication &app, const QSettings &settings, const QString &directory)
{
    const QString selected = settings.value(settingKey, englishId).toString();
    if (selected == englishId) return {};
    for (const auto &language : languages(directory))
    {
        if (language.id != selected) continue;
        auto translator = std::make_unique<QTranslator>();
        if (translator->load(language.file, QString(), QStringLiteral(""), QStringLiteral(""))
            && app.installTranslator(translator.get()))
            return translator;
        break;
    }
    qWarning("Selected interface translation is unavailable; using English.");
    return {};
}

void populateLanguageCombo(QComboBox &combo, const QSettings &settings, const QString &directory)
{
    combo.clear();
    for (const auto &language : languages(directory))
    {
        const QString label = language.id == englishId ? QCoreApplication::translate("Localization", "English")
            : (language.external ? QCoreApplication::translate("Localization", "External — %1")
                : QCoreApplication::translate("Localization", "Experimental — %1")).arg(language.name);
        combo.addItem(label, language.id);
    }
    const int index = combo.findData(settings.value(settingKey, englishId).toString());
    combo.setCurrentIndex(index < 0 ? 0 : index);
    combo.setToolTip(QCoreApplication::translate("Localization",
        "Experimental translations are not fully human-reviewed. External translations are supplied by users. Untranslated text remains in English.")
        + QLatin1Char('\n') + QCoreApplication::translate("Localization",
        "Changes take effect the next time you start qBittorrent Remote."));
}

void openTranslationsFolder(QWidget *parent, const QString &directory)
{
    if (!QDir().mkpath(directory) || !QDesktopServices::openUrl(QUrl::fromLocalFile(directory)))
        QMessageBox::warning(parent, QCoreApplication::translate("Localization", "Interface language"),
            QCoreApplication::translate("Localization", "Cannot open translations folder."));
}
}

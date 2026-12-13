// SPDX-License-Identifier: GPL-3.0-or-later
#include "gui/Localization.h"

#include <QApplication>
#include <QComboBox>
#include <QCoreApplication>
#include <QDesktopServices>
#include <QDir>
#include <QFileInfo>
#include <QMessageBox>
#include <QLocale>
#include <QSettings>
#include <QStandardPaths>
#include <QUrl>

static void initializeTranslationResources()
{
    Q_INIT_RESOURCE(remote_translations);
    Q_INIT_RESOURCE(remote_qt_translations);
}

namespace Localization
{
namespace
{
const QString settingKey = QStringLiteral("Appearance/Language");
const QString englishId = QStringLiteral("en");
struct Locale { const char *id; const char *name; };

// Keep Qt-owned controls in the same language as the application. The base
// catalog supplies standard dialog buttons and other framework-owned text.
class InterfaceTranslator final : public QTranslator
{
public:
    QTranslator framework;
    QString translate(const char *context, const char *sourceText,
                      const char *disambiguation = nullptr, int n = -1) const override
    {
        const QString text = QTranslator::translate(context, sourceText, disambiguation, n);
        return text.isNull() ? framework.translate(context, sourceText, disambiguation, n) : text;
    }
};
const Locale locales[] = {
    {"de", "Deutsch (Experimentell)"},
    {"fr", "Français (Expérimental)"},
    {"es", "Español (Experimental)"},
    {"pt_BR", "Português (Brasil) (Experimental)"},
    {"it", "Italiano (Sperimentale)"},
    {"ru", "Русский (Экспериментальный)"},
    {"pl", "Polski (Eksperymentalny)"},
    {"zh_CN", "简体中文（实验性）"},
    {"zh_TW", "繁體中文（實驗性）"},
    {"ja", "日本語（試験的）"},
    {"ko", "한국어 (실험적)"},
    {"tr", "Türkçe (Deneysel)"}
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
        auto translator = std::make_unique<InterfaceTranslator>();
        if (translator->load(language.file, QString(), QStringLiteral(""), QStringLiteral("")))
        {
            const QString locale = language.external
                ? translator->language() : language.id;
            if (!locale.isEmpty())
            {
                const QLocale qtLocale(locale);
                if (!translator->framework.load(qtLocale, QStringLiteral("qtbase"),
                        QStringLiteral("_"), QStringLiteral(":/qt-i18n")))
                    qWarning("Qt framework translation unavailable for selected interface language.");
            }
            if (app.installTranslator(translator.get()))
                return translator;
        }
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
        const QString label = language.external
            ? QCoreApplication::translate("Localization", "External — %1").arg(language.name)
            : language.name;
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

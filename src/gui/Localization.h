// SPDX-License-Identifier: GPL-3.0-or-later
#pragma once

#include <QString>
#include <QList>
#include <QTranslator>
#include <memory>

class QApplication;
class QSettings;
class QWidget;
class QComboBox;

namespace Localization
{
struct Language
{
    QString id;
    QString name;
    QString file;
    bool external = false;
};
QString externalDirectory();
QList<Language> languages(const QString &directory = externalDirectory());
std::unique_ptr<QTranslator> install(QApplication &app, const QSettings &settings,
    const QString &directory = externalDirectory());
void populateLanguageCombo(QComboBox &combo, const QSettings &settings,
    const QString &directory = externalDirectory());
void openTranslationsFolder(QWidget *parent, const QString &directory = externalDirectory());
}

// SPDX-License-Identifier: GPL-3.0-or-later
#pragma once
#include <QString>
#include <functional>
class QWidget;
class QNetworkAccessManager;

namespace WindowsUpdate
{
using LaunchInstaller = std::function<bool(const QString &, QString &)>;
bool check(QWidget *parent, const QString &currentVersion, QNetworkAccessManager &network,
           const LaunchInstaller &launch);
#ifdef Q_OS_WIN
QString installedScope();
bool launchInstaller(const QString &file, const QString &scope, QString &error);
#endif
}

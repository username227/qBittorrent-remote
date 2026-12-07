// SPDX-License-Identifier: GPL-3.0-or-later
#include "app/Diagnostics.h"

#include <QDateTime>
#include <QDir>
#include <QFile>
#include <QFileInfo>
#include <QMutex>
#include <QMutexLocker>

namespace
{
QMutex mutex;
QString path;
constexpr qint64 maxBytes = 2 * 1024 * 1024;
constexpr int backups = 2;
}

namespace Diagnostics
{
bool start(const QString &directory)
{
    QMutexLocker lock(&mutex);
    if (directory.isEmpty() || !QDir().mkpath(directory)) return false;
    const QString candidate = QDir(directory).filePath(QStringLiteral("diagnostics.log"));
    QFile file(candidate);
    if (QFileInfo(candidate).isSymLink() || !file.open(QIODevice::WriteOnly | QIODevice::Append))
        return false;
    file.setPermissions(QFileDevice::ReadOwner | QFileDevice::WriteOwner);
    path = candidate;
    return true;
}

void stop()
{
    QMutexLocker lock(&mutex);
    path.clear();
}

void record(const QString &event)
{
    QMutexLocker lock(&mutex);
    if (path.isEmpty()) return;
    const QByteArray line = (QDateTime::currentDateTimeUtc().toString(Qt::ISODateWithMs)
        + QLatin1Char(' ') + event + QLatin1Char('\n')).toUtf8();
    if (line.size() > 4096 || event.contains(QLatin1Char('\n')) || event.contains(QLatin1Char('\r')))
        return;
    if (QFileInfo(path).size() + line.size() > maxBytes)
    {
        const QString first = path + QStringLiteral(".1");
        const QString second = path + QStringLiteral(".2");
        if ((QFileInfo::exists(second) && !QFile::remove(second))
            || (QFileInfo::exists(first) && !QFile::rename(first, second))
            || !QFile::rename(path, first))
            return; // Never grow beyond the limit if rotation fails.
    }
    QFile file(path);
    if (QFileInfo(path).isSymLink() || !file.open(QIODevice::WriteOnly | QIODevice::Append))
        return;
    file.setPermissions(QFileDevice::ReadOwner | QFileDevice::WriteOwner);
    file.write(line);
    file.flush();
}
}

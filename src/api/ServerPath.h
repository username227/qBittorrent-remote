// SPDX-License-Identifier: GPL-3.0-or-later
#pragma once

#include <QString>
#include <QStringList>
#include <QRegularExpression>

namespace Remote::ServerPath
{
// These are lexical server paths, independent of the client's OS and
// filesystem. Do not resolve remote symlinks, canonicalize using QFileInfo,
// or interpret a drive-relative path against the client working directory.
inline bool windows(const QString &path)
{
    static const QRegularExpression drive(QStringLiteral("^[A-Za-z]:[/\\\\]"));
    return drive.match(path).hasMatch() || path.startsWith(QStringLiteral("//"))
        || path.startsWith(QStringLiteral("\\\\"));
}

inline QString normalized(QString path)
{
    if (windows(path)) path.replace(QLatin1Char('\\'), QLatin1Char('/'));
    while (path.size() > 1 && path.endsWith(QLatin1Char('/'))
        && !(path.size() == 3 && path.at(1) == QLatin1Char(':')))
        path.chop(1);
    return path;
}

inline QString root(const QString &path)
{
    if (path.startsWith(QStringLiteral("//")))
    {
        const auto parts = path.mid(2).split(QLatin1Char('/'), Qt::SkipEmptyParts);
        return parts.size() >= 2 ? QStringLiteral("//") + parts.at(0) + QLatin1Char('/') + parts.at(1) : QString();
    }
    if (path.size() >= 3 && path.at(0).isLetter() && path.at(1) == QLatin1Char(':')
        && path.at(2) == QLatin1Char('/'))
        return path.left(3);
    return path.startsWith(QLatin1Char('/')) ? QStringLiteral("/") : QString();
}

inline bool isAbsolute(const QString &raw)
{
    if (raw.contains(QChar::Null) || raw.contains(QLatin1Char('\r')) || raw.contains(QLatin1Char('\n')))
        return false;
    const QString path = normalized(raw);
    if (root(path).isEmpty() || (!windows(path) && path.contains(QLatin1Char('\\')))) return false;
    if (path.size() >= 2 && path.at(1) == QLatin1Char(':') && !windows(path)) return false;
    // Reject namespace/device prefixes and malformed UNC roots. The
    // daemon is still responsible for filesystem-specific validation.
    if (path.startsWith(QStringLiteral("//")))
    {
        const auto parts = path.mid(2).split(QLatin1Char('/'));
        if (parts.size() < 2 || parts.at(0).isEmpty() || parts.at(1).isEmpty()
            || parts.at(0) == QLatin1String("?") || parts.at(0) == QLatin1String("."))
            return false;
    }
    for (const auto &part : path.split(QLatin1Char('/'), Qt::SkipEmptyParts))
        if (part == QLatin1String(".") || part == QLatin1String("..")) return false;
    return true;
}

inline bool isNonRootAbsolute(const QString &raw)
{
    const QString path = normalized(raw);
    return isAbsolute(raw) && path != root(path);
}
}

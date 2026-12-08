// SPDX-License-Identifier: GPL-3.0-or-later
#pragma once

#include <QRegularExpression>
#include <QString>

namespace WildcardPattern
{
// Hostnames and displayed filenames are strings, not platform paths.
// Preserve anchoring, bracket ranges and negation on Qt 6.4/6.5 too.
inline QString nonPath(const QString &glob, bool anchored)
{
#if QT_VERSION >= QT_VERSION_CHECK(6, 6, 1)
    auto options = QRegularExpression::WildcardConversionOptions(QRegularExpression::NonPathWildcardConversion);
    if (!anchored) options |= QRegularExpression::UnanchoredWildcardConversion;
    return QRegularExpression::wildcardToRegularExpression(glob, options);
#else
    QString regex = QStringLiteral("(?s:");
    for (qsizetype pos = 0; pos < glob.size(); ++pos)
    {
        const QChar c = glob.at(pos);
        if (c == QLatin1Char('*'))
        {
            regex += QStringLiteral(".*");
            while (pos + 1 < glob.size() && glob.at(pos + 1) == QLatin1Char('*')) ++pos;
        }
        else if (c == QLatin1Char('?')) regex += QLatin1Char('.');
        else if (c == QLatin1Char('['))
        {
            regex += c;
            ++pos;
            if (pos < glob.size() && glob.at(pos) == QLatin1Char('!'))
            {
                regex += QLatin1Char('^');
                ++pos;
            }
            if (pos < glob.size() && glob.at(pos) == QLatin1Char(']'))
                regex += glob.at(pos++);
            for (; pos < glob.size() && glob.at(pos) != QLatin1Char(']'); ++pos)
            {
                if (glob.at(pos) == QLatin1Char('\\')) regex += QLatin1Char('\\');
                regex += glob.at(pos);
            }
            // An unclosed class is invalid, not a broader match.
            if (pos == glob.size()) return QStringLiteral("[");
            regex += QLatin1Char(']');
        }
        else regex += QRegularExpression::escape(QString(c));
    }
    regex += QLatin1Char(')');
    return anchored ? QRegularExpression::anchoredPattern(regex) : regex;
#endif
}
}

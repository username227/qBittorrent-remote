// SPDX-License-Identifier: GPL-3.0-or-later
#pragma once
#include <QJsonObject>
#include <QRegularExpression>
#include <QString>

namespace Remote
{
// API torrent IDs are not necessarily protocol hashes. A missing v1 field
// can use the ID only for a positively identified pre-4.3.4 server.
inline QString protocolInfoHash(const QJsonObject &record, const QString &id,
                                bool legacyV1Id, bool v2)
{
    const QJsonValue value = record.value(v2 ? QStringLiteral("infohash_v2")
                                             : QStringLiteral("infohash_v1"));
    const QString hash = value.isUndefined() && legacyV1Id && !v2
        ? id : value.toString();
    static const QRegularExpression v1Pattern(QStringLiteral("\\A[0-9a-fA-F]{40}\\z"));
    static const QRegularExpression v2Pattern(QStringLiteral("\\A[0-9a-fA-F]{64}\\z"));
    return (v2 ? v2Pattern : v1Pattern).match(hash).hasMatch() ? hash : QString();
}
} // namespace Remote

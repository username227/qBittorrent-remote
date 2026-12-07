// SPDX-License-Identifier: GPL-3.0-or-later
#pragma once

#include <QString>

namespace Diagnostics
{
// Only pass fixed event names and deliberately selected non-sensitive
// fields. Never pass URLs, network bodies, credentials, or UI text.
bool start(const QString &directory);
void stop();
void record(const QString &event);
}

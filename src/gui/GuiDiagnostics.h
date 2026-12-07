// SPDX-License-Identifier: GPL-3.0-or-later
#pragma once

#include <QObject>
#include <QTimer>
#include <QString>
#include <atomic>
#include <condition_variable>
#include <mutex>
#include <thread>

// Lives on the GUI thread; a separate watchdog observes its monotonic
// heartbeat without touching any QObject from the worker thread.
class GuiDiagnostics final : public QObject
{
public:
    explicit GuiDiagnostics(QObject *parent = nullptr);
    ~GuiDiagnostics() override;

protected:
    bool eventFilter(QObject *object, QEvent *event) override;

private:
    void tick();
    void watch();
    QTimer m_timer;
    std::atomic<long long> m_lastBeat{0};
    std::mutex m_mutex;
    std::condition_variable m_condition;
    bool m_stopping = false;
    std::thread m_worker;
    QString m_lastState;
    int m_ticks = 0;
    quint64 m_clicks = 0;
    quint64 m_keys = 0;
};

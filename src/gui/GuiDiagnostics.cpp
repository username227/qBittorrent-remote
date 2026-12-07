// SPDX-License-Identifier: GPL-3.0-or-later
#include "gui/GuiDiagnostics.h"
#include "app/Diagnostics.h"

#include <QApplication>
#include <QDialog>
#include <QEvent>
#include <QWidget>
#include <QTabWidget>
#include <chrono>

namespace
{
long long nowMs()
{
    return std::chrono::duration_cast<std::chrono::milliseconds>(
        std::chrono::steady_clock::now().time_since_epoch()).count();
}

QString widgetState(const QWidget *widget)
{
    if (!widget) return QStringLiteral("none");
    // Class names and boolean state only; never log window titles,
    // object names, input contents, key codes, or mouse coordinates.
    return QStringLiteral("%1(enabled=%2,visible=%3)")
        .arg(QString::fromLatin1(widget->metaObject()->className()))
        .arg(widget->isEnabled()).arg(widget->isVisible());
}
}

GuiDiagnostics::GuiDiagnostics(QObject *parent)
    : QObject(parent)
{
    m_lastBeat.store(nowMs());
    qApp->installEventFilter(this);
    connect(&m_timer, &QTimer::timeout, this, &GuiDiagnostics::tick);
    m_timer.start(1000);
    m_worker = std::thread([this] { watch(); });
    tick();
}

GuiDiagnostics::~GuiDiagnostics()
{
    m_timer.stop();
    qApp->removeEventFilter(this);
    {
        std::lock_guard<std::mutex> lock(m_mutex);
        m_stopping = true;
    }
    m_condition.notify_all();
    if (m_worker.joinable()) m_worker.join();
}

void GuiDiagnostics::tick()
{
    m_lastBeat.store(nowMs(), std::memory_order_relaxed);
    QString serverPane = QStringLiteral("none");
    for (const auto *window : QApplication::topLevelWidgets())
    {
        if (const auto *tabs = window->findChild<QTabWidget *>(QStringLiteral("serverTabs")))
        {
            serverPane = QStringLiteral("%1/%2:%3").arg(tabs->currentIndex()).arg(tabs->count())
                .arg(widgetState(tabs->currentWidget()));
            break;
        }
    }
    const QString state = QStringLiteral("active=%1 focus=%2 modal=%3 popup=%4 mouseGrab=%5 keyboardGrab=%6 appState=%7 serverPane=%8")
        .arg(widgetState(QApplication::activeWindow()), widgetState(QApplication::focusWidget()),
             widgetState(QApplication::activeModalWidget()), widgetState(QApplication::activePopupWidget()),
             widgetState(QWidget::mouseGrabber()), widgetState(QWidget::keyboardGrabber()))
        .arg(static_cast<int>(QApplication::applicationState())).arg(serverPane);
    if (state != m_lastState || ++m_ticks >= 30)
    {
        Diagnostics::record(QStringLiteral("gui.heartbeat %1 clicks=%2 keys=%3")
            .arg(state).arg(m_clicks).arg(m_keys));
        m_ticks = 0;
        m_lastState = state;
    }
}

bool GuiDiagnostics::eventFilter(QObject *object, QEvent *event)
{
    const auto type = event->type();
    if (type == QEvent::MouseButtonPress) ++m_clicks;
    else if (type == QEvent::KeyPress) ++m_keys;
    if (type == QEvent::Show || type == QEvent::Hide)
        if (auto *dialog = qobject_cast<QDialog *>(object))
            Diagnostics::record(QStringLiteral("gui.dialog %1 %2 modality=%3")
                .arg(type == QEvent::Show ? QStringLiteral("show") : QStringLiteral("hide"), widgetState(dialog))
                .arg(static_cast<int>(dialog->windowModality())));
    return false;
}

void GuiDiagnostics::watch()
{
    using namespace std::chrono_literals;
    std::unique_lock<std::mutex> lock(m_mutex);
    bool stalled = false;
    long long lastReport = 0;
    long long previousCheck = nowMs();
    while (!m_condition.wait_for(lock, 1s, [this] { return m_stopping; }))
    {
        const auto now = nowMs();
        const auto delay = now - m_lastBeat.load(std::memory_order_relaxed);
        // A large gap between watchdog samples may be system suspend,
        // debugger attachment or process suspension, not a GUI deadlock.
        if (now - previousCheck > 3000)
            Diagnostics::record(QStringLiteral("gui.watchdog scheduling_gap_ms=%1").arg(now - previousCheck));
        previousCheck = now;
        if (delay >= 5000 && (!stalled || now - lastReport >= 30000))
        {
            Diagnostics::record(QStringLiteral("gui.stall heartbeat_age_ms=%1").arg(delay));
            stalled = true;
            lastReport = now;
        }
        else if (stalled && delay < 5000)
        {
            Diagnostics::record(QStringLiteral("gui.recovered heartbeat_age_ms=%1").arg(delay));
            stalled = false;
        }
    }
}

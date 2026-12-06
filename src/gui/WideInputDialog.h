// SPDX-License-Identifier: GPL-3.0-or-later
#pragma once

#include <QInputDialog>
#include <QLayout>
#include <QLineEdit>
#include <QScreen>
#include <QShowEvent>

namespace DialogSizing
{
inline int availableWidth(const QWidget &widget)
{
    const auto *screen = widget.screen();
    return screen ? qMax(1, screen->availableGeometry().width() - 64) : 1000;
}

inline void widen(QDialog &dialog, int preferred = 600, int minimum = 480, int height = 0)
{
    const int available = availableWidth(dialog);
    dialog.setMinimumWidth(qMin(minimum, available));
    dialog.setSizeGripEnabled(true);
    dialog.resize(qMax(dialog.minimumWidth(), qMin(available,
        qMax(dialog.sizeHint().width(), preferred))),
        qMax(height, dialog.sizeHint().height()));
}
}

// QInputDialog initializes its internal layout lazily, which can replace a
// minimum width set before exec(). Reapply the floor at show time and give
// its native layout a useful size hint from the outset.
class WideInputDialog final : public QInputDialog
{
public:
    explicit WideInputDialog(QWidget *parent = nullptr) : QInputDialog(parent)
    {
        setSizeGripEnabled(true);
    }

    QSize minimumSizeHint() const override
    {
        QSize size = QInputDialog::minimumSizeHint();
        size.setWidth(qMax(size.width(), qMin(480, DialogSizing::availableWidth(*this))));
        return size;
    }

    QSize sizeHint() const override
    {
        QSize size = QInputDialog::sizeHint();
        size.setWidth(qMax(size.width(), qMin(600, DialogSizing::availableWidth(*this))));
        if (testOption(UsePlainTextEditForTextInput))
            size.setHeight(qMax(size.height(), 240));
        return size;
    }

    static QString getText(QWidget *parent, const QString &title, const QString &label,
        QLineEdit::EchoMode echo = QLineEdit::Normal, const QString &text = {}, bool *ok = nullptr)
    {
        WideInputDialog dialog(parent);
        dialog.setWindowTitle(title);
        dialog.setLabelText(label);
        dialog.setTextEchoMode(echo);
        dialog.setTextValue(text);
        dialog.resize(dialog.sizeHint());
        const bool accepted = dialog.exec() == QDialog::Accepted;
        if (ok) *ok = accepted;
        return accepted ? dialog.textValue() : QString();
    }

    static QString getMultiLineText(QWidget *parent, const QString &title, const QString &label,
        const QString &text = {}, bool *ok = nullptr)
    {
        WideInputDialog dialog(parent);
        dialog.setWindowTitle(title);
        dialog.setLabelText(label);
        dialog.setOption(UsePlainTextEditForTextInput);
        dialog.setTextValue(text);
        dialog.resize(dialog.sizeHint());
        const bool accepted = dialog.exec() == QDialog::Accepted;
        if (ok) *ok = accepted;
        return accepted ? dialog.textValue() : QString();
    }

protected:
    void showEvent(QShowEvent *event) override
    {
        QInputDialog::showEvent(event);
        if (layout())
            layout()->setSizeConstraint(QLayout::SetDefaultConstraint);
        setMaximumWidth(QWIDGETSIZE_MAX);
        const int minimum = qMin(480, DialogSizing::availableWidth(*this));
        setMinimumWidth(minimum);
        if (width() < minimum)
            resize(minimum, height());
    }
};

// SPDX-License-Identifier: GPL-3.0-or-later
#include "gui/RemoteTorrentContentWidget.h"
#include "gui/BytePresentation.h"

#include <QFileIconProvider>
#include <QHeaderView>
#include <QHash>
#include <QLocale>
#include <QStandardItem>
#include <QStringList>
#include <QMenu>
#include <QPersistentModelIndex>
#include <QScopedValueRollback>

RemoteTorrentContentWidget::RemoteTorrentContentWidget(QWidget *parent)
    : QTreeView(parent)
    , m_model(new QStandardItemModel(this))
{
    // Original qBittorrent TorrentContentWidget is a QTreeView with a
    // three-column model and icons/check states, not a QTreeWidget.
    setObjectName(QStringLiteral("contentTreeView"));
    // Create the model sections before configuring the header: older Qt
    // versions require a valid logical index in setSectionResizeMode().
    m_model->setHorizontalHeaderLabels({
        tr("Name"), tr("Total Size"), tr("Download Priority")
    });
    setModel(m_model);
    setRootIsDecorated(true);
    setUniformRowHeights(true);
    setSortingEnabled(false);
    setSelectionMode(QAbstractItemView::ExtendedSelection);
    setEditTriggers(QAbstractItemView::NoEditTriggers);
    setExpandsOnDoubleClick(true);

    header()->setHighlightSections(false);
    header()->setStretchLastSection(false);
    header()->setSectionResizeMode(QHeaderView::Interactive);
    header()->setSectionResizeMode(0, QHeaderView::Stretch);
    header()->resizeSection(1, 82);
    header()->resizeSection(2, 99);
    setToolTip(tr("File priorities can be changed after adding the torrent "
                  "in the Content tab. Pre-add changes are not supported "
                  "for this source."));
    setContextMenuPolicy(Qt::CustomContextMenu);
    connect(this, &QWidget::customContextMenuRequested, this, &RemoteTorrentContentWidget::showPriorityMenu);
    connect(m_model, &QStandardItemModel::itemChanged, this, [this](QStandardItem *item) {
        if (m_updating || !m_prioritiesEditable || item->column() != 0) return;
        const auto state = item->checkState();
        if (state != Qt::PartiallyChecked)
            changePriority(item, state == Qt::Checked ? 1 : 0);
    });
}

void RemoteTorrentContentWidget::setTorrentFiles(
    const QList<Remote::TorrentMetadataFile> &files, const QList<int> &priorities)
{
    QScopedValueRollback<bool> updating(m_updating, true);
    m_files.clear();
    m_initialPriorities = priorities;
    m_prioritiesEditable = !files.isEmpty() && priorities.size() == files.size();
    setToolTip(m_prioritiesEditable ? tr("Check files or folders to select them. Right-click to set download priority.")
        : tr("File priorities can be changed after adding the torrent in the Content tab."));
    m_model->clear();
    m_model->setHorizontalHeaderLabels({
        tr("Name"), tr("Total Size"), tr("Download Priority")
    });
    // Model reset removes section state; restore native-width columns.
    header()->setSectionResizeMode(QHeaderView::Interactive);
    header()->setSectionResizeMode(0, QHeaderView::Stretch);
    header()->resizeSection(1, qMax(82, fontMetrics().horizontalAdvance(tr("Total Size")) + 24));
    header()->resizeSection(2, qMax(99, fontMetrics().horizontalAdvance(tr("Download Priority")) + 24));
    m_previewFileCount = 0;
    QFileIconProvider icons;
    QHash<QString, QStandardItem *> folders;
    QHash<QString, qint64> folderTotals;

    for (const auto &file : files)
    {
        const QStringList parts = file.path.split(QLatin1Char('/'),
                                                  Qt::SkipEmptyParts);
        if (parts.isEmpty())
            continue;
        ++m_previewFileCount;

        QString key;
        QStandardItem *folder = nullptr;
        for (int partIndex = 0; partIndex < parts.size(); ++partIndex)
        {
            const QString &part = parts.at(partIndex);
            key += QLatin1Char('/') + part;
            const bool isFile = (partIndex == parts.size() - 1);

            if (!isFile)
            {
                folderTotals[key] += file.size;
                QStandardItem *existing = folders.value(key);
                if (!existing)
                {
                    auto *name = new QStandardItem(icons.icon(QFileIconProvider::Folder), part);
                    name->setData(Qt::Checked, Qt::CheckStateRole);
                    name->setFlags(Qt::ItemIsSelectable | Qt::ItemIsEnabled
                        | (m_prioritiesEditable ? Qt::ItemIsUserCheckable : Qt::NoItemFlags));
                    name->setToolTip(toolTip());
                    auto *size = new QStandardItem;
                    auto *priority = new QStandardItem;
                    priority->setText(tr("Normal"));
                    if (folder)
                        folder->appendRow({name, size, priority});
                    else
                        m_model->appendRow({name, size, priority});
                    existing = name;
                    folders.insert(key, existing);
                }
                folder = existing;
            }
            else
            {
                auto *name = new QStandardItem(icons.icon(QFileIconProvider::File), part);
                name->setData(Qt::Checked, Qt::CheckStateRole);
                name->setFlags(Qt::ItemIsSelectable | Qt::ItemIsEnabled
                        | (m_prioritiesEditable ? Qt::ItemIsUserCheckable : Qt::NoItemFlags));
                name->setToolTip(toolTip());
                auto *size = new QStandardItem(
                    BytePresentation::dataSize(file.size));
                size->setTextAlignment(Qt::AlignRight | Qt::AlignVCenter);
                auto *priority = new QStandardItem(tr("Normal"));
                if (folder)
                    folder->appendRow({name, size, priority});
                else
                    m_model->appendRow({name, size, priority});
                m_files.append(name);
                if (m_prioritiesEditable)
                    applyPriority(name, priorities.at(m_files.size() - 1));
            }
        }
    }

    for (auto it = folders.cbegin(); it != folders.cend(); ++it)
    {
        QStandardItem *size = m_model->itemFromIndex(
            m_model->indexFromItem(it.value()).siblingAtColumn(1));
        if (size)
        {
            size->setText(BytePresentation::dataSize(folderTotals.value(it.key())));
            size->setTextAlignment(Qt::AlignRight | Qt::AlignVCenter);
        }
    }

    if (m_prioritiesEditable)
        for (int row = 0; row < m_model->rowCount(); ++row)
            refreshFolder(m_model->item(row, 0));
    expandToDepth(0);
    setFilterText(m_filterText);
}

void RemoteTorrentContentWidget::setFilterText(const QString &text)
{
    m_filterText = text.trimmed();
    filterRows(QModelIndex(), m_filterText, false);
}

bool RemoteTorrentContentWidget::filterRows(const QModelIndex &parent,
                                           const QString &pattern,
                                           bool inheritedMatch)
{
    bool anyMatch = false;
    for (int row = 0; row < m_model->rowCount(parent); ++row)
    {
        const QModelIndex index = m_model->index(row, 0, parent);
        const bool nameMatches = pattern.isEmpty()
            || index.data(Qt::DisplayRole).toString().contains(
                pattern, Qt::CaseInsensitive);
        const bool childMatches =
            filterRows(index, pattern, inheritedMatch || nameMatches);
        const bool visible = inheritedMatch || nameMatches || childMatches;
        setRowHidden(row, parent, !visible);
        anyMatch |= visible;
    }
    return anyMatch;
}

namespace { constexpr int PriorityRole = Qt::UserRole + 20; }

void RemoteTorrentContentWidget::applyPriority(QStandardItem *item, int priority)
{
    item->setData(priority, PriorityRole);
    item->setCheckState(priority < 0 ? Qt::PartiallyChecked
        : priority == 0 ? Qt::Unchecked : Qt::Checked);
    auto *label = m_model->itemFromIndex(item->index().siblingAtColumn(2));
    if (label)
        label->setText(priority == 0 ? tr("Do not download") : priority == 1 ? tr("Normal")
            : priority == 6 ? tr("High") : priority == 7 ? tr("Maximum") : tr("Mixed"));
}

void RemoteTorrentContentWidget::refreshFolder(QStandardItem *item)
{
    if (!item->hasChildren()) return;
    int priority = -2;
    bool allSelected = true, allSkipped = true;
    for (int row = 0; row < item->rowCount(); ++row)
    {
        auto *child = item->child(row, 0);
        refreshFolder(child);
        const int value = child->data(PriorityRole).toInt();
        priority = priority == -2 ? value : priority == value ? priority : -1;
        allSelected &= child->checkState() == Qt::Checked;
        allSkipped &= child->checkState() == Qt::Unchecked;
    }
    applyPriority(item, priority);
    item->setCheckState(allSelected ? Qt::Checked : allSkipped ? Qt::Unchecked : Qt::PartiallyChecked);
}

void RemoteTorrentContentWidget::changePriority(QStandardItem *item, int priority)
{
    if (!m_prioritiesEditable || !item) return;
    QScopedValueRollback<bool> updating(m_updating, true);
    const auto apply = [this, priority](auto &&self, QStandardItem *node) -> void {
        if (!node->hasChildren()) { applyPriority(node, priority); return; }
        for (int row = 0; row < node->rowCount(); ++row) self(self, node->child(row, 0));
        applyPriority(node, priority);
    };
    apply(apply, item);
    // Only recompute the changed branch and its ancestors, not the full tree.
    for (auto *parent = item->parent(); parent; parent = parent->parent())
        refreshFolder(parent);
}

void RemoteTorrentContentWidget::selectAllFiles(bool selected)
{
    if (!m_prioritiesEditable) return;
    for (int row = 0; row < m_model->rowCount(); ++row)
        changePriority(m_model->item(row, 0), selected ? 1 : 0);
}

QList<int> RemoteTorrentContentWidget::editedPriorities() const
{
    if (!m_prioritiesEditable) return {};
    QList<int> result;
    result.reserve(m_files.size());
    for (const auto *file : m_files) result.append(file->data(PriorityRole).toInt());
    return result == m_initialPriorities ? QList<int>{} : result;
}

void RemoteTorrentContentWidget::showPriorityMenu(const QPoint &pos)
{
    if (!m_prioritiesEditable) return;
    const auto index = indexAt(pos);
    if (!index.isValid()) return;
    const QPersistentModelIndex target(index.siblingAtColumn(0));
    QMenu menu(this);
    menu.setObjectName(QStringLiteral("preAddFilePriorityMenu"));
    for (const int priority : {0, 1, 6, 7})
    {
        auto *action = menu.addAction(priority == 0 ? tr("Do not download") : priority == 1 ? tr("Normal")
            : priority == 6 ? tr("High") : tr("Maximum"));
        action->setData(priority);
    }
    if (const auto *action = menu.exec(viewport()->mapToGlobal(pos)); action && target.isValid())
        changePriority(m_model->itemFromIndex(target), action->data().toInt());
}

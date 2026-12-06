// SPDX-License-Identifier: GPL-3.0-or-later
#pragma once

#include "api/TorrentMetadataReader.h"

#include <QStandardItemModel>
#include <QTreeView>

// Remote adaptation of the native TorrentContentWidget display.
// Keep QTreeView, column model, folder/file icons and hierarchical rows,
// without linking to the desktop libtorrent content handler.
// Only server-retrieved single-link metadata supports pre-add priority edits.
class RemoteTorrentContentWidget final : public QTreeView
{
    Q_OBJECT

public:
    explicit RemoteTorrentContentWidget(QWidget *parent = nullptr);

    void setTorrentFiles(const QList<Remote::TorrentMetadataFile> &files,
                         const QList<int> &priorities = {});
    QList<int> editedPriorities() const;
    void selectAllFiles(bool selected);
    bool prioritiesEditable() const { return m_prioritiesEditable; }
    void setFilterText(const QString &text);
    int previewFileCount() const { return m_previewFileCount; }

private:
    void applyPriority(QStandardItem *item, int priority);
    void refreshFolder(QStandardItem *item);
    void changePriority(QStandardItem *item, int priority);
    void showPriorityMenu(const QPoint &pos);
    bool filterRows(const QModelIndex &parent, const QString &pattern, bool inheritedMatch);
    QStandardItemModel *m_model = nullptr;
    int m_previewFileCount = 0;
    QString m_filterText;
    QList<QStandardItem *> m_files; // Server file-index order, independent of tree order.
    QList<int> m_initialPriorities;
    bool m_prioritiesEditable = false;
    bool m_updating = false;
};

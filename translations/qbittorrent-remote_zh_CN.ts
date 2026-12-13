<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<!-- Experimental; upstream qBittorrent translations (GPL-3.0-or-later), commit f3cfbccd42dc07e7aa174b525f6d6dfd2d0595a0, src/lang/qbittorrent_zh_CN.ts. Remote-specific additions AI-assisted, not human-reviewed. -->
<TS version="2.1" language="zh_CN" sourcelanguage="en">
<context>
    <name>AddNewTorrentDialog</name>
    <message>
        <source>...</source>
        <translation>...</translation>
    </message>
    <message>
        <source>&lt;p&gt;If set, qBittorrent will assume that all files are present for this torrent and that they all match the hashes in the torrent file. The use case for this mode is if a torrent is created and seeded, or if the user already knows that all the files are complete, this is a way to perform only basic file checks and skip initial hash checks.&lt;/p&gt;&lt;p&gt;The piece hash will be checked when it is requested for the first time by a peer. If a hash check fails, all files in this torrent will be rechecked.&lt;/p&gt;</source>
        <translation>&lt;p&gt;如果启用该选项，qBittorrent会假定该种子的所有文件均已存在，并且全部与种子文件中的哈希值匹配。该模式适用于创建并做种的种子，或是用户已经确认所有文件完整的场景，开启后仅执行基础文件校验，跳过初始哈希校验。&lt;/p&gt;&lt;p&gt;当某个分片被其他对等节点首次请求时，会校验该分片的哈希值。如果哈希校验失败，则重新校验该种子内的所有文件。&lt;/p&gt;</translation>
    </message>
    <message>
        <source>Add to top of queue</source>
        <translation>添加到队列顶部</translation>
    </message>
    <message>
        <source>Add/remove tags</source>
        <translation>添加/删除标签</translation>
    </message>
    <message>
        <source>Automatic</source>
        <translation>自动</translation>
    </message>
    <message>
        <source>Automatic mode means that various torrent properties(eg save path) will be decided by the associated category</source>
        <translation>在自动模式下，Torrent 的配置信息 (例如保存路径) 将由相关的分类决定</translation>
    </message>
    <message>
        <source>Category:</source>
        <translation>分类：</translation>
    </message>
    <message>
        <source>Click [...] button to add/remove tags.</source>
        <translation>单击 [...] 按钮添加/删除标签。</translation>
    </message>
    <message>
        <source>Comment:</source>
        <translation>注释：</translation>
    </message>
    <message>
        <source>Content layout:</source>
        <translation>内容布局：</translation>
    </message>
    <message>
        <source>Create subfolder</source>
        <translation>创建子文件夹</translation>
    </message>
    <message>
        <source>Date:</source>
        <translation>日期：</translation>
    </message>
    <message>
        <source>Do not delete .torrent file</source>
        <translation>不删除 .torrent 文件</translation>
    </message>
    <message>
        <source>Don&apos;t create subfolder</source>
        <translation>不创建子文件夹</translation>
    </message>
    <message>
        <source>Download first and last pieces first</source>
        <translation>先下载首尾文件块</translation>
    </message>
    <message>
        <source>Download in sequential order</source>
        <translation>按顺序下载</translation>
    </message>
    <message>
        <source>Info hash v1:</source>
        <translation>信息哈希值 v1：</translation>
    </message>
    <message>
        <source>Info hash v2:</source>
        <translation>信息哈希值 v2：</translation>
    </message>
    <message>
        <source>Manual</source>
        <translation>手动</translation>
    </message>
    <message>
        <source>Never show again</source>
        <translation>不再显示</translation>
    </message>
    <message>
        <source>Original</source>
        <translation>原始</translation>
    </message>
    <message>
        <source>Remember last used save path</source>
        <translation>记住上次使用的保存路径</translation>
    </message>
    <message>
        <source>Save at</source>
        <translation>保存在</translation>
    </message>
    <message>
        <source>Seed mode</source>
        <translation>种子模式</translation>
    </message>
    <message>
        <source>Select All</source>
        <translation>全选</translation>
    </message>
    <message>
        <source>Select None</source>
        <translation>全不选</translation>
    </message>
    <message>
        <source>Set as default category</source>
        <translation>设置为默认分类</translation>
    </message>
    <message>
        <source>Size:</source>
        <translation>大小：</translation>
    </message>
    <message>
        <source>Start torrent</source>
        <translation>开始 Torrent</translation>
    </message>
    <message>
        <source>Stop condition:</source>
        <translation>停止条件：</translation>
    </message>
    <message>
        <source>Tags:</source>
        <translation>标签：</translation>
    </message>
    <message>
        <source>Torrent information</source>
        <translation>Torrent 信息</translation>
    </message>
    <message>
        <source>Torrent Management Mode:</source>
        <translation>Torrent 管理模式：</translation>
    </message>
    <message>
        <source>Torrent options</source>
        <translation>Torrent 选项</translation>
    </message>
    <message>
        <source>Use another path for incomplete torrent</source>
        <translation>对不完整的 Torrent 使用另一个路径</translation>
    </message>
    <message>
        <source>When checked, the .torrent file will not be deleted regardless of the settings at the &quot;Download&quot; page of the Options dialog</source>
        <translation>勾选后，无论选项对话框的“下载”页面如何设置，.torrent 文件都不不会被删除</translation>
    </message>
</context>
<context>
    <name>BanListOptionsDialog</name>
    <message>
        <source>Ban IP</source>
        <translation>封禁 IP</translation>
    </message>
    <message>
        <source>Delete</source>
        <translation>删除</translation>
    </message>
    <message>
        <source>List of banned IP addresses</source>
        <translation>封禁 IP 地址列表</translation>
    </message>
</context>
<context>
    <name>ConnectionDialog</name>
    <message>
        <source>Cannot remove server</source>
        <translation>无法移除服务器</translation>
    </message>
    <message>
        <source>Cannot save server</source>
        <translation>无法保存服务器</translation>
    </message>
    <message>
        <source>Connect</source>
        <translation>连接</translation>
    </message>
    <message>
        <source>Connect automatically on startup</source>
        <translation>启动时自动连接</translation>
    </message>
    <message>
        <source>Connect to qBittorrent Server</source>
        <translation>连接到 qBittorrent 服务器</translation>
    </message>
    <message>
        <source>Invalid server</source>
        <translation>无效的服务器</translation>
    </message>
    <message>
        <source>Name:</source>
        <translation>名称：</translation>
    </message>
    <message>
        <source>New</source>
        <translation>新建</translation>
    </message>
    <message>
        <source>Password:</source>
        <translation>密码：</translation>
    </message>
    <message>
        <source>Provide a name and a valid http:// or https:// server URL.</source>
        <translation>请输入名称以及有效的 http:// 或 https:// 服务器 URL。</translation>
    </message>
    <message>
        <source>QtKeychain secure storage support was not built in.</source>
        <translation>编译时未包含 QtKeychain 安全存储支持。</translation>
    </message>
    <message>
        <source>Remember password securely</source>
        <translation>安全地记住密码</translation>
    </message>
    <message>
        <source>Remove</source>
        <translation>移除</translation>
    </message>
    <message>
        <source>Remove server</source>
        <translation>移除服务器</translation>
    </message>
    <message>
        <source>Remove the saved server &quot;%1&quot;?</source>
        <translation>移除已保存的服务器“%1”？</translation>
    </message>
    <message>
        <source>Save</source>
        <translation>保存</translation>
    </message>
    <message>
        <source>Saved servers:</source>
        <translation>已保存的服务器：</translation>
    </message>
    <message>
        <source>Server URL:</source>
        <translation>服务器 URL：</translation>
    </message>
    <message>
        <source>The saved server could not be removed.</source>
        <translation>无法移除已保存的服务器。</translation>
    </message>
    <message>
        <source>The server profile could not be saved.</source>
        <translation>无法保存服务器配置。</translation>
    </message>
    <message>
        <source>Username:</source>
        <translation>用户名：</translation>
    </message>
</context>
<context>
    <name>FilterSidebar</name>
    <message>
        <source>Add category...</source>
        <translation>添加分类...</translation>
    </message>
    <message>
        <source>Add subcategory...</source>
        <translation>添加子分类...</translation>
    </message>
    <message>
        <source>Add tag...</source>
        <translation>添加标签...</translation>
    </message>
    <message>
        <source>All (%1)</source>
        <translation>全部 (%1)</translation>
    </message>
    <message>
        <source>Categories</source>
        <translation>分类</translation>
    </message>
    <message>
        <source>Edit category...</source>
        <translation>编辑分类...</translation>
    </message>
    <message>
        <source>Force start torrents</source>
        <translation>强制开始 Torrent</translation>
    </message>
    <message>
        <source>Remove category</source>
        <translation>移除分类</translation>
    </message>
    <message>
        <source>Remove tag</source>
        <translation>删除标签</translation>
    </message>
    <message>
        <source>Remove tracker</source>
        <translation>移除 tracker</translation>
    </message>
    <message>
        <source>Remove unused categories</source>
        <translation>移除未使用的分类</translation>
    </message>
    <message>
        <source>Remove unused tags</source>
        <translation>删除未使用的标签</translation>
    </message>
    <message>
        <source>Start torrents</source>
        <translation>启动 torrent</translation>
    </message>
    <message>
        <source>Status</source>
        <translation>状态</translation>
    </message>
    <message>
        <source>Stop torrents</source>
        <translation>停止 torrent</translation>
    </message>
    <message>
        <source>Tags</source>
        <translation>标签</translation>
    </message>
    <message>
        <source>Tracker status</source>
        <translation>追踪器状态</translation>
    </message>
    <message>
        <source>Trackers</source>
        <translation>Tracker</translation>
    </message>
    <message>
        <source>All</source>
        <translation>全部</translation>
    </message>
    <message>
        <source>Directories</source>
        <translation>目录</translation>
    </message>
    <message>
        <source>Include subfolders</source>
        <translation>包括子文件夹</translation>
    </message>
    <message>
        <source>Other error</source>
        <translation>其他错误</translation>
    </message>
    <message>
        <source>Tracker error</source>
        <translation>Tracker 错误</translation>
    </message>
    <message>
        <source>Trackerless</source>
        <translation>无 Tracker</translation>
    </message>
    <message>
        <source>Uncategorized</source>
        <translation>未分类</translation>
    </message>
    <message>
        <source>Untagged</source>
        <translation>无标签</translation>
    </message>
    <message>
        <source>Warning</source>
        <translation>警告</translation>
    </message>
</context>
<context>
    <name>Localization</name>
    <message>
        <source>Cannot open translations folder.</source>
        <translation>无法打开翻译文件夹。</translation>
    </message>
    <message>
        <source>Changes take effect the next time you start qBittorrent Remote.</source>
        <translation>更改将在下次启动 qBittorrent Remote 时生效。</translation>
    </message>
    <message>
        <source>English</source>
        <translation>英语</translation>
    </message>
    <message>
        <source>Experimental — %1</source>
        <translation>实验性 — %1</translation>
    </message>
    <message>
        <source>Experimental translations are not fully human-reviewed. External translations are supplied by users. Untranslated text remains in English.</source>
        <translation>实验性翻译尚未经完整的人工审核。外部翻译由用户提供。未翻译的文本仍以英语显示。</translation>
    </message>
    <message>
        <source>External — %1</source>
        <translation>外部 — %1</translation>
    </message>
    <message>
        <source>Interface language</source>
        <translation>界面语言</translation>
    </message>
    <message>
        <source>Open translations folder</source>
        <translation>打开翻译文件夹</translation>
    </message>
</context>
<context>
    <name>MainWindow</name>
    <message>
        <source>&amp;About</source>
        <translation>关于(&amp;A)</translation>
    </message>
    <message>
        <source>&amp;Add Torrent File...</source>
        <translation>添加 Torrent 文件(&amp;A)...</translation>
    </message>
    <message>
        <source>&amp;Clear Password</source>
        <translation>清除密码(&amp;C)</translation>
    </message>
    <message>
        <source>&amp;Do nothing</source>
        <translation>什么都不做(&amp;D)</translation>
    </message>
    <message>
        <source>&amp;Documentation</source>
        <translation>帮助文档(&amp;D)</translation>
    </message>
    <message>
        <source>&amp;Edit</source>
        <translation>编辑(&amp;E)</translation>
    </message>
    <message>
        <source>&amp;Exit qBittorrent</source>
        <translation>退出 qBittorrent(&amp;E)</translation>
    </message>
    <message>
        <source>&amp;File</source>
        <translation>文件(&amp;F)</translation>
    </message>
    <message>
        <source>&amp;Help</source>
        <translation>帮助(&amp;H)</translation>
    </message>
    <message>
        <source>&amp;Hibernate System</source>
        <translation>系统休眠(&amp;H)</translation>
    </message>
    <message>
        <source>&amp;Log</source>
        <translation>日志(&amp;L)</translation>
    </message>
    <message>
        <source>&amp;Options...</source>
        <translation>设置(&amp;O)...</translation>
    </message>
    <message>
        <source>&amp;Plugins</source>
        <translation>插件(&amp;P)</translation>
    </message>
    <message>
        <source>&amp;Reboot System</source>
        <translation>重启系统(&amp;R)</translation>
    </message>
    <message>
        <source>&amp;Remove</source>
        <translation>移除(&amp;R)</translation>
    </message>
    <message>
        <source>&amp;RSS Reader</source>
        <translation>RSS 阅读器(&amp;R)</translation>
    </message>
    <message>
        <source>&amp;Set Password</source>
        <translation>设置密码(&amp;S)</translation>
    </message>
    <message>
        <source>&amp;Statistics</source>
        <translation>统计(&amp;S)</translation>
    </message>
    <message>
        <source>&amp;Suspend System</source>
        <translation>系统睡眠(&amp;S)</translation>
    </message>
    <message>
        <source>&amp;Tools</source>
        <translation>工具(&amp;T)</translation>
    </message>
    <message>
        <source>&amp;Top Toolbar</source>
        <translation>顶部工具栏(&amp;T)</translation>
    </message>
    <message>
        <source>&amp;View</source>
        <translation>视图(&amp;V)</translation>
    </message>
    <message>
        <source>Add Torrent &amp;Link...</source>
        <translation>添加 Torrent 链接(&amp;L)...</translation>
    </message>
    <message>
        <source>Alternative Speed Limits</source>
        <translation>备用速度限制</translation>
    </message>
    <message>
        <source>Bottom of Queue</source>
        <translation>队列底部</translation>
    </message>
    <message>
        <source>Check for Program Updates</source>
        <translation>检查程序更新</translation>
    </message>
    <message>
        <source>Check for Updates</source>
        <translation>检查更新</translation>
    </message>
    <message>
        <source>Close Tab</source>
        <translation>关闭标签页</translation>
    </message>
    <message>
        <source>Close Window</source>
        <translation>关闭窗口</translation>
    </message>
    <message>
        <source>Connect to Server...</source>
        <translation>连接服务器...</translation>
    </message>
    <message>
        <source>Connected to %1 — qBittorrent %2 (Web API %3).</source>
        <translation>已连接到 %1 — qBittorrent %2（Web API %3）。</translation>
    </message>
    <message>
        <source>Connecting to %1...</source>
        <translation>正在连接 %1...</translation>
    </message>
    <message>
        <source>Critical Messages</source>
        <translation>严重信息</translation>
    </message>
    <message>
        <source>Decrease Font Size</source>
        <translation>减小字体</translation>
    </message>
    <message>
        <source>Disconnect</source>
        <translation>断开连接</translation>
    </message>
    <message>
        <source>Disconnected manually.</source>
        <translation>已手动断开连接。</translation>
    </message>
    <message>
        <source>Display Top Toolbar</source>
        <translation>显示顶部工具栏</translation>
    </message>
    <message>
        <source>Do&amp;nate!</source>
        <translation>捐赠(&amp;N)</translation>
    </message>
    <message>
        <source>E&amp;xit</source>
        <translation>退出(&amp;X)</translation>
    </message>
    <message>
        <source>File Transfers</source>
        <translation>文件传输</translation>
    </message>
    <message>
        <source>Filter by:</source>
        <translation>筛选为：</translation>
    </message>
    <message>
        <source>Filter torrents...</source>
        <translation>筛选种子...</translation>
    </message>
    <message>
        <source>Filters Sidebar</source>
        <translation>筛选器侧边栏</translation>
    </message>
    <message>
        <source>Font Size</source>
        <translation>字体大小</translation>
    </message>
    <message>
        <source>If you like qBittorrent, please donate!</source>
        <translation>如果您喜欢 qBittorrent，请捐款！</translation>
    </message>
    <message>
        <source>Increase Font Size</source>
        <translation>增大字体</translation>
    </message>
    <message>
        <source>Information Messages</source>
        <translation>通知消息</translation>
    </message>
    <message>
        <source>L&amp;ock qBittorrent</source>
        <translation>锁定 qBittorrent(&amp;O)</translation>
    </message>
    <message>
        <source>Language...</source>
        <translation>语言...</translation>
    </message>
    <message>
        <source>Lock</source>
        <translation>锁定</translation>
    </message>
    <message>
        <source>Manage Cookies...</source>
        <translation>管理 Cookies...</translation>
    </message>
    <message>
        <source>Manage installed plugins</source>
        <translation>管理已安装插件</translation>
    </message>
    <message>
        <source>Manage Plugins...</source>
        <translation>管理插件...</translation>
    </message>
    <message>
        <source>Manage stored network cookies</source>
        <translation>管理存储的网络  cookies</translation>
    </message>
    <message>
        <source>Move down in the queue</source>
        <translation>在队列中向下移动</translation>
    </message>
    <message>
        <source>Move Down Queue</source>
        <translation>向下移动队列</translation>
    </message>
    <message>
        <source>Move to the bottom of the queue</source>
        <translation>移动到队列底部</translation>
    </message>
    <message>
        <source>Move to the top of the queue</source>
        <translation>移动到队列顶部</translation>
    </message>
    <message>
        <source>Move up in the queue</source>
        <translation>在队列中向上移动</translation>
    </message>
    <message>
        <source>Move Up Queue</source>
        <translation>向上移动队列</translation>
    </message>
    <message>
        <source>Normal Messages</source>
        <translation>一般消息</translation>
    </message>
    <message>
        <source>Not connected to a server</source>
        <translation>未连接到服务器</translation>
    </message>
    <message>
        <source>On Downloads &amp;Done</source>
        <translation>下载完成后的操作(&amp;D)</translation>
    </message>
    <message>
        <source>Open</source>
        <translation>打开</translation>
    </message>
    <message>
        <source>Open Destination Folder</source>
        <translation>打开目标文件夹</translation>
    </message>
    <message>
        <source>Open Folder</source>
        <translation>打开文件夹</translation>
    </message>
    <message>
        <source>Open URL</source>
        <translation>打开 URL</translation>
    </message>
    <message>
        <source>Pau&amp;se Session</source>
        <translation>暂停会话(&amp;S)</translation>
    </message>
    <message>
        <source>Preferences...</source>
        <translation>首选项...</translation>
    </message>
    <message>
        <source>R&amp;esume Session</source>
        <translation>恢复会话（&amp;E）</translation>
    </message>
    <message>
        <source>Reconnect</source>
        <translation>重新连接</translation>
    </message>
    <message>
        <source>Reset Font Size</source>
        <translation>重置字体大小</translation>
    </message>
    <message>
        <source>S&amp;peed in Title Bar</source>
        <translation>在标题栏显示速度(&amp;P)</translation>
    </message>
    <message>
        <source>Search &amp;Engine</source>
        <translation>搜索引擎(&amp;E)</translation>
    </message>
    <message>
        <source>Server disconnected</source>
        <translation>服务器连接已断开</translation>
    </message>
    <message>
        <source>Set Global Speed Limits...</source>
        <translation>设置全局速度限制...</translation>
    </message>
    <message>
        <source>Sh&amp;utdown System</source>
        <translation>关闭系统（&amp;U）</translation>
    </message>
    <message>
        <source>Show</source>
        <translation>显示</translation>
    </message>
    <message>
        <source>Show Transfer Speed in Title Bar</source>
        <translation>在标题栏显示传输速度</translation>
    </message>
    <message>
        <source>Sta&amp;rt</source>
        <translation>启动(&amp;R)</translation>
    </message>
    <message>
        <source>Status &amp;Bar</source>
        <translation>状态栏(&amp;B)</translation>
    </message>
    <message>
        <source>Sto&amp;p</source>
        <translation>停止(&amp;P)</translation>
    </message>
    <message>
        <source>Top of Queue</source>
        <translation>队列顶部</translation>
    </message>
    <message>
        <source>Torrent &amp;Creator</source>
        <translation>生成 Torrent(&amp;C)</translation>
    </message>
    <message>
        <source>Transfers</source>
        <translation>传输</translation>
    </message>
    <message>
        <source>UI lock password</source>
        <translation>锁定用户界面的密码</translation>
    </message>
    <message>
        <source>Warning Messages</source>
        <translation>警告信息</translation>
    </message>
    <message>
        <source> (Disconnected)</source>
        <translation>（已断开连接）</translation>
    </message>
    <message>
        <source> Last known torrent data is stale.</source>
        <translation> 上次获取的 torrent 数据已过时。</translation>
    </message>
    <message>
        <source>[D: %1, U: %2] %3</source>
        <translation>[D: %1, U: %2] %3</translation>
    </message>
    <message>
        <source>[PAUSED] %1</source>
        <translation>[已暂停] %1</translation>
    </message>
    <message>
        <source>A selected file has an unsafe local path.</source>
        <translation>所选文件的本地路径不安全。</translation>
    </message>
    <message>
        <source>About qBittorrent Remote</source>
        <translation>关于 qBittorrent Remote</translation>
    </message>
    <message>
        <source>Add tag</source>
        <translation>添加标签</translation>
    </message>
    <message>
        <source>Add tags</source>
        <translation>添加标签</translation>
    </message>
    <message>
        <source>All files (*)</source>
        <translation>所有文件 (*)</translation>
    </message>
    <message>
        <source>Alternative speed limits</source>
        <translation>备用速度限制</translation>
    </message>
    <message>
        <source>BitTorrent connection status</source>
        <translation>BitTorrent 连接状态</translation>
    </message>
    <message>
        <source>Cancel transfers</source>
        <translation>取消传输</translation>
    </message>
    <message>
        <source>Cannot open destination folder</source>
        <translation>无法打开目标文件夹</translation>
    </message>
    <message>
        <source>Cannot open torrent file</source>
        <translation>无法打开 torrent 文件</translation>
    </message>
    <message>
        <source>Cannot read torrent file</source>
        <translation>无法读取 torrent 文件</translation>
    </message>
    <message>
        <source>Certificate Identity Mismatch</source>
        <translation>证书身份不匹配</translation>
    </message>
    <message>
        <source>Choose folder to save exported .torrent files</source>
        <translation>选择保存所导出 .torrent 文件的文件夹</translation>
    </message>
    <message>
        <source>Click to switch to alternative speed limits</source>
        <translation>点击以切换到备用速度限制</translation>
    </message>
    <message>
        <source>Click to switch to regular speed limits</source>
        <translation>点击以切换到常规速度限制</translation>
    </message>
    <message>
        <source>Close tab</source>
        <translation>关闭标签页</translation>
    </message>
    <message>
        <source>Confirm torrent recheck</source>
        <translation>重新校验 Torrent 时提示确认</translation>
    </message>
    <message>
        <source>Destination</source>
        <translation>目标位置</translation>
    </message>
    <message>
        <source>DHT: %1 nodes</source>
        <translation>DHT：%1 结点</translation>
    </message>
    <message>
        <source>Disconnect and close tab</source>
        <translation>断开连接并关闭标签页</translation>
    </message>
    <message>
        <source>Disconnect from Server</source>
        <translation>断开服务器连接</translation>
    </message>
    <message>
        <source>Downloading</source>
        <translation>下载</translation>
    </message>
    <message>
        <source>Enable</source>
        <translation>启用</translation>
    </message>
    <message>
        <source>Export .torrent</source>
        <translation>导出 .torrent</translation>
    </message>
    <message>
        <source>External IP: N/A</source>
        <translation>外部 IP：N/A</translation>
    </message>
    <message>
        <source>External IPs: %1, %2</source>
        <translation>外部 IP：%1, %2</translation>
    </message>
    <message>
        <source>Filter feed items...</source>
        <translation>筛选源条目...</translation>
    </message>
    <message>
        <source>Incorrect current password.</source>
        <translation>当前密码不正确。</translation>
    </message>
    <message>
        <source>Incorrect password.</source>
        <translation>密码不正确。</translation>
    </message>
    <message>
        <source>Info Hash v1</source>
        <translation>信息哈希值 v1</translation>
    </message>
    <message>
        <source>Interface locked</source>
        <translation>界面已锁定</translation>
    </message>
    <message>
        <source>Invalid remote location</source>
        <translation>远程位置无效</translation>
    </message>
    <message>
        <source>Invalid tag name</source>
        <translation>无效标签名</translation>
    </message>
    <message>
        <source>Invalid torrent file</source>
        <translation>torrent 文件无效</translation>
    </message>
    <message>
        <source>Invalid torrent metadata</source>
        <translation>torrent 元数据无效</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>名称</translation>
    </message>
    <message>
        <source>New Category</source>
        <translation>新建分类</translation>
    </message>
    <message>
        <source>New name:</source>
        <translation>新名称：</translation>
    </message>
    <message>
        <source>No direct connections. This may indicate network configuration problems.</source>
        <translation>无直接连接。这也许表明网络设置存在问题。</translation>
    </message>
    <message>
        <source>No new torrents</source>
        <translation>没有新 torrent</translation>
    </message>
    <message>
        <source>Not saved</source>
        <translation>未保存</translation>
    </message>
    <message>
        <source>Offline. This usually means that qBittorrent failed to listen on the selected port for incoming connections.</source>
        <translation>离线。这通常是 qBittorrent 无法监听传入连接的端口。</translation>
    </message>
    <message>
        <source>Online</source>
        <translation>联机</translation>
    </message>
    <message>
        <source>Queued</source>
        <translation>排队</translation>
    </message>
    <message>
        <source>Remote file retrieval</source>
        <translation>远程文件获取</translation>
    </message>
    <message>
        <source>Removal confirmation</source>
        <translation>移除确认</translation>
    </message>
    <message>
        <source>Remove all tags</source>
        <translation>移除所有标签</translation>
    </message>
    <message>
        <source>Remove category</source>
        <translation>移除分类</translation>
    </message>
    <message>
        <source>Rename</source>
        <translation>重命名</translation>
    </message>
    <message>
        <source>Replace All</source>
        <translation>全部替换</translation>
    </message>
    <message>
        <source>Replace existing file?</source>
        <translation>替换现有文件？</translation>
    </message>
    <message>
        <source>Retry Failed Files</source>
        <translation>重试失败的文件</translation>
    </message>
    <message>
        <source>RSS Reader</source>
        <translation>RSS 阅读器</translation>
    </message>
    <message>
        <source>Run in Background</source>
        <translation>在后台运行</translation>
    </message>
    <message>
        <source>Save files locally</source>
        <translation>将文件保存到本地</translation>
    </message>
    <message>
        <source>Save Path</source>
        <translation>保存路径</translation>
    </message>
    <message>
        <source>Select local .torrent metadata</source>
        <translation>选择本地 .torrent 元数据</translation>
    </message>
    <message>
        <source>Set file priorities</source>
        <translation>设置文件优先级</translation>
    </message>
    <message>
        <source>Skip All</source>
        <translation>全部跳过</translation>
    </message>
    <message>
        <source>Skipping duplicate torrents</source>
        <translation>正在跳过重复的 torrent</translation>
    </message>
    <message>
        <source>Status</source>
        <translation>状态</translation>
    </message>
    <message>
        <source>Tag exists</source>
        <translation>标签已存在</translation>
    </message>
    <message>
        <source>Tag name already exists.</source>
        <translation>标签名已存在。</translation>
    </message>
    <message>
        <source>Tag names (comma separated):</source>
        <translation>标签名称（以逗号分隔）：</translation>
    </message>
    <message>
        <source>Torrent already exists</source>
        <translation>torrent 已存在</translation>
    </message>
    <message>
        <source>Torrent files (*.torrent)</source>
        <translation>torrent 文件 (*.torrent)</translation>
    </message>
    <message>
        <source>Torrent links (one per line):</source>
        <translation>torrent 链接（每行一个）：</translation>
    </message>
    <message>
        <source>Tracker unavailable</source>
        <translation>Tracker 不可用</translation>
    </message>
    <message>
        <source>Trust Server Certificate</source>
        <translation>信任服务器证书</translation>
    </message>
    <message>
        <source>Trust This Certificate</source>
        <translation>信任此证书</translation>
    </message>
    <message>
        <source>Unavailable</source>
        <translation>不可用</translation>
    </message>
    <message>
        <source>Unlimited</source>
        <translation>无限制的</translation>
    </message>
    <message>
        <source>Unlock qBittorrent Remote…</source>
        <translation>解锁 qBittorrent Remote…</translation>
    </message>
    <message>
        <source>WebUI connection settings changed.</source>
        <translation>WebUI 连接设置已更改。</translation>
    </message>
</context>
<context>
    <name>OptionsDialog</name>
    <message>
        <source> KiB</source>
        <translation>KiB</translation>
    </message>
    <message>
        <source> KiB/s</source>
        <translation>KiB/s</translation>
    </message>
    <message>
        <source> min</source>
        <translation>分钟</translation>
    </message>
    <message>
        <source> sec</source>
        <translation>秒</translation>
    </message>
    <message>
        <source>(&lt;a href=&quot;https://github.com/qbittorrent/qBittorrent/wiki/Anonymous-Mode&quot;&gt;More information&lt;/a&gt;)</source>
        <translation>(&lt;a href=&quot;https://github.com/qbittorrent/qBittorrent/wiki/Anonymous-Mode&quot;&gt;更多信息&lt;/a&gt;)</translation>
    </message>
    <message>
        <source>&amp;Log Files</source>
        <translation>日志文件（&amp;L）</translation>
    </message>
    <message>
        <source>&amp;Torrent Queueing</source>
        <translation>Torrent 队列(&amp;T)</translation>
    </message>
    <message>
        <source>&amp;Use HTTPS instead of HTTP</source>
        <translation>使用 HTTPS 而不是 HTTP(&amp;U)</translation>
    </message>
    <message>
        <source>&lt;a href=&quot;https://github.com/qbittorrent/qBittorrent/wiki/List-of-known-alternate-WebUIs&quot;&gt;List of alternative WebUI&lt;/a&gt;</source>
        <translation>&lt;a href=&quot;https://github.com/qbittorrent/qBittorrent/wiki/List-of-known-alternate-WebUIs&quot;&gt;替代 WebUI 清单&lt;/a&gt;</translation>
    </message>
    <message>
        <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;If &quot;mixed mode&quot; is enabled I2P torrents are allowed to also get peers from other sources than the tracker, and connect to regular IPs, not providing any anonymization. This may be useful if the user is not interested in the anonymization of I2P, but still wants to be able to connect to I2P peers.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
        <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;如启用 “混合模式”，I2P Torrent 将被允许从 Tracker 之外的来源获得 peers，并连接到正常的 IP 地址，不提供任何的匿名性。对于对 I2P 的匿名性不感兴趣，但让仍希望能连接到 I2P peer 的用户来说，此模式可能会有用。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
    </message>
    <message>
        <source>∞</source>
        <translation>∞</translation>
    </message>
    <message>
        <source>A&amp;uthentication</source>
        <translation>认证(&amp;U)</translation>
    </message>
    <message>
        <source>Action on double-click</source>
        <translation>双击执行操作</translation>
    </message>
    <message>
        <source>Add custom HTTP headers</source>
        <translation>添加自定义 HTTP headers</translation>
    </message>
    <message>
        <source>Add to top of queue</source>
        <translation>添加到队列顶部</translation>
    </message>
    <message>
        <source>Add...</source>
        <translation>添加...</translation>
    </message>
    <message>
        <source>Advanced</source>
        <translation>高级</translation>
    </message>
    <message>
        <source>All the above</source>
        <translation>以上所有项</translation>
    </message>
    <message>
        <source>Allocate full file sizes on disk before starting downloads, to minimize fragmentation. Only useful for HDDs.</source>
        <translation>开始下载前分配所有文件的磁盘空间，以便最大限度减少磁盘碎片。只对 HDD 硬盘有用。</translation>
    </message>
    <message>
        <source>Allow closing tabs with middle-click</source>
        <translation>允许使用鼠标中键关闭标签页</translation>
    </message>
    <message>
        <source>Allow encryption</source>
        <translation>允许加密</translation>
    </message>
    <message>
        <source>Allow encryption: Connect to peers regardless of setting
Require encryption: Only connect to peers with protocol encryption
Disable encryption: Only connect to peers without protocol encryption</source>
        <translation>允许加密：无论节点如何设置都连接
需要加密：仅当节点使用加密协议时才连接
禁用加密：仅当节点不使用加密协议时才连接</translation>
    </message>
    <message>
        <source>Also delete .torrent files whose addition was cancelled</source>
        <translation>添加操作被取消时也删除 .torrent 文件</translation>
    </message>
    <message>
        <source>Also store search results</source>
        <translation>也存储搜索结果</translation>
    </message>
    <message>
        <source>Also when addition is cancelled</source>
        <translation>添加操作被取消时也删除 .torrent 文件</translation>
    </message>
    <message>
        <source>Alternative Rate Limits</source>
        <translation>备用速度限制</translation>
    </message>
    <message>
        <source>Always</source>
        <translation>总是</translation>
    </message>
    <message>
        <source>Any</source>
        <translation>任何</translation>
    </message>
    <message>
        <source>Any of the above</source>
        <translation>以上任意一项</translation>
    </message>
    <message>
        <source>API Key</source>
        <translation>API 密钥</translation>
    </message>
    <message>
        <source>Append .!qB extension to incomplete files</source>
        <translation>为不完整的文件添加扩展名 .!qB</translation>
    </message>
    <message>
        <source>Apply rate limit to peers on LAN</source>
        <translation>对本地网络用户进行速度限制</translation>
    </message>
    <message>
        <source>Apply rate limit to transport overhead</source>
        <translation>对传送总开销进行速度限制</translation>
    </message>
    <message>
        <source>Apply rate limit to µTP protocol</source>
        <translation>对 µTP 协议进行速度限制</translation>
    </message>
    <message>
        <source>Apply to trackers</source>
        <translation>匹配 tracker</translation>
    </message>
    <message>
        <source>Ask to merge trackers for manually added torrent</source>
        <translation>请求合并手动添加种子的 tracker 服务器</translation>
    </message>
    <message>
        <source>Authentication</source>
        <translation>验证</translation>
    </message>
    <message>
        <source>Auto hide zero status filters</source>
        <translation>自动隐藏零状态筛选器</translation>
    </message>
    <message>
        <source>Automatic</source>
        <translation>自动</translation>
    </message>
    <message>
        <source>Automatic: Various torrent properties (e.g. save path) will be decided by the associated category
Manual: Various torrent properties (e.g. save path) must be assigned manually</source>
        <translation>自动：各种 Torrent 属性（如保存路径）由关联分类决定
手动：各种 Torrent 属性（如保存路径）必须手工指定</translation>
    </message>
    <message>
        <source>Automatically add torrents from:</source>
        <translation>自动从此处添加 torrent：</translation>
    </message>
    <message>
        <source>Automatically append trackers from URL to new downloads:</source>
        <translation>自动附加 URL 的 trackers 到新的下载：</translation>
    </message>
    <message>
        <source>Backup the log file after:</source>
        <translation>当大于指定大小时备份日志文件：</translation>
    </message>
    <message>
        <source>Ban client after consecutive failures:</source>
        <translation>连续失败后禁止客户端：</translation>
    </message>
    <message>
        <source>ban for:</source>
        <translation>禁止：</translation>
    </message>
    <message>
        <source>Behavior</source>
        <translation>行为</translation>
    </message>
    <message>
        <source>BitTorrent</source>
        <translation>BitTorrent</translation>
    </message>
    <message>
        <source>Blacklist filtered file names from being downloaded from torrent(s).
Files matching any of the filters in this list will have their priority automatically set to &quot;Do not download&quot;.

Use newlines to separate multiple entries. Can use wildcards as outlined below.
*: matches zero or more of any characters.
?: matches any single character.
[...]: sets of characters can be represented in square brackets.

Examples
*.exe: filter &apos;.exe&apos; file extension.
readme.txt: filter exact file name.
?.txt: filter &apos;a.txt&apos;, &apos;b.txt&apos; but not &apos;aa.txt&apos;.
readme[0-9].txt: filter &apos;readme1.txt&apos;, &apos;readme2.txt&apos; but not &apos;readme10.txt&apos;.</source>
        <translation>使用黑名单筛选种子中将下载的文件名。
任何匹配此列表中筛选规则的文件，其优先级将自动被设置为“不下载”。

使用换行符分隔多个条目。可以使用如下所示通配符。
* ：匹配零个或任意个字符。
? ：匹配任意单个字符。
[...] ：用方括号包含的字符集合。

示例：
*.exe ：筛选 “.exe” 文件扩展名。
readme.txt ：筛选精确文件名。
?.txt ：筛选 “a.txt” 、“b.txt” ，但不筛选 “aa.txt” 。
readme[0-9].txt ：筛选 “readme1.txt” 、“readme2.txt” 但不筛选 “readme10.txt” 。</translation>
    </message>
    <message>
        <source>Bring torrent dialog to the front</source>
        <translation>前置 torrent 对话框</translation>
    </message>
    <message>
        <source>Bypass authentication for clients in whitelisted IP subnets</source>
        <translation>对 IP 子网白名单中的客户端跳过身份验证</translation>
    </message>
    <message>
        <source>Bypass authentication for clients on localhost</source>
        <translation>对本地主机上的客户端跳过身份验证</translation>
    </message>
    <message>
        <source>Certificate:</source>
        <translation>证书：</translation>
    </message>
    <message>
        <source>Change current password</source>
        <translation>更改当前密码</translation>
    </message>
    <message>
        <source>Changing Interface settings requires application restart</source>
        <translation>改变界面设置需要重启应用程序</translation>
    </message>
    <message>
        <source>Close qBittorrent to notification area</source>
        <translation>关闭 qBittorrent 到通知区域</translation>
    </message>
    <message>
        <source>Color scheme:</source>
        <translation>配色方案：</translation>
    </message>
    <message>
        <source>Completed torrents:</source>
        <translation>完成的 torrent：</translation>
    </message>
    <message>
        <source>Confirm when deleting torrents</source>
        <translation>删除 Torrent 时提示确认</translation>
    </message>
    <message>
        <source>Connection</source>
        <translation>连接</translation>
    </message>
    <message>
        <source>Connections Limits</source>
        <translation>连接限制</translation>
    </message>
    <message>
        <source>Copy API key</source>
        <translation>复制 API 密钥</translation>
    </message>
    <message>
        <source>Create subfolder</source>
        <translation>创建子文件夹</translation>
    </message>
    <message>
        <source>Creates an additional log file after the log file reaches the specified file size</source>
        <translation>当日志文件达到指定大小时创建一个新的日志文件</translation>
    </message>
    <message>
        <source>Customize UI Theme...</source>
        <translation>定制用户界面主题...</translation>
    </message>
    <message>
        <source>days</source>
        <translation>天</translation>
    </message>
    <message>
        <source>De&amp;lete .torrent file afterwards </source>
        <translation>之后删除 .torrent 文件(&amp;L)</translation>
    </message>
    <message>
        <source>Default port: </source>
        <translation>默认端口：</translation>
    </message>
    <message>
        <source>Default Save Path:</source>
        <translation>默认保存路径：</translation>
    </message>
    <message>
        <source>Default Torrent Management Mode:</source>
        <translation>默认 Torrent 管理模式：</translation>
    </message>
    <message>
        <source>Delete API key</source>
        <translation>删除 API 密钥</translation>
    </message>
    <message>
        <source>Delete backup logs older than:</source>
        <translation>删除早于指定时间的备份日志文件：</translation>
    </message>
    <message>
        <source>Desktop</source>
        <translation>桌面</translation>
    </message>
    <message>
        <source>Disable encryption</source>
        <translation>禁用加密</translation>
    </message>
    <message>
        <source>Disabled</source>
        <translation>禁用</translation>
    </message>
    <message>
        <source>Display &amp;torrent content and some options</source>
        <translation>显示 Torrent 内容和选项(&amp;T)</translation>
    </message>
    <message>
        <source>Do not count slow torrents in these limits</source>
        <translation>慢速 torrent 不计入限制内</translation>
    </message>
    <message>
        <source>Do not start the download automatically</source>
        <translation>不要自动开始下载</translation>
    </message>
    <message>
        <source>Domain name:</source>
        <translation>域名：</translation>
    </message>
    <message>
        <source>Don&apos;t create subfolder</source>
        <translation>不创建子文件夹</translation>
    </message>
    <message>
        <source>Download rate threshold:</source>
        <translation>下载速度阈值：</translation>
    </message>
    <message>
        <source>Download REPACK/PROPER episodes</source>
        <translation>下载 REPACK/PROPER 版剧集</translation>
    </message>
    <message>
        <source>Download:</source>
        <translation>下载：</translation>
    </message>
    <message>
        <source>Downloading torrents:</source>
        <translation>正在下载 torrent：</translation>
    </message>
    <message>
        <source>Downloads</source>
        <translation>下载</translation>
    </message>
    <message>
        <source>Drag content from qBittorrent</source>
        <translation>从 qBittorrent 拖动内容</translation>
    </message>
    <message>
        <source>Edit auto downloading rules...</source>
        <translation>修改自动下载规则...</translation>
    </message>
    <message>
        <source>Email notification &amp;upon download completion</source>
        <translation>下载完成时发送电子邮件通知(&amp;U)</translation>
    </message>
    <message>
        <source>Enable anonymous mode</source>
        <translation>启用匿名模式</translation>
    </message>
    <message>
        <source>Enable auto downloading of RSS torrents</source>
        <translation>启用 RSS Torrent 自动下载</translation>
    </message>
    <message>
        <source>Enable clickjacking protection</source>
        <translation>启用点击劫持保护</translation>
    </message>
    <message>
        <source>Enable cookie Secure flag (requires HTTPS or localhost connection)</source>
        <translation>启用 Cookie 安全标志（需要 HTTPS 或本地主机连接）</translation>
    </message>
    <message>
        <source>Enable Cross-Site Request Forgery (CSRF) protection</source>
        <translation>启用跨站请求伪造 (CSRF) 保护</translation>
    </message>
    <message>
        <source>Enable DHT (decentralized network) to find more peers</source>
        <translation>启用 DHT (去中心化网络) 以找到更多用户</translation>
    </message>
    <message>
        <source>Enable fetching RSS feeds</source>
        <translation>启用获取 RSS 订阅</translation>
    </message>
    <message>
        <source>Enable Host header validation</source>
        <translation>启用 Host header 属性验证</translation>
    </message>
    <message>
        <source>Enable I2P Peer Exchange (I2P PeX) to find more peers (requires restart)</source>
        <translation>启用 I2P 对等节点交换（I2P PeX）以查找更多对等节点（需要重启）</translation>
    </message>
    <message>
        <source>Enable Local Peer Discovery to find more peers</source>
        <translation>启用本地用户发现以找到更多用户</translation>
    </message>
    <message>
        <source>Enable Peer Exchange (PeX) to find more peers</source>
        <translation>启用用户交换 (PeX) 以找到更多用户</translation>
    </message>
    <message>
        <source>Enable recursive download dialog</source>
        <translation>启用递归下载对话框</translation>
    </message>
    <message>
        <source>Enable reverse proxy support</source>
        <translation>启用反向代理支持</translation>
    </message>
    <message>
        <source>Enable super seeding for torrent</source>
        <translation>为 torrent 启用超级做种</translation>
    </message>
    <message>
        <source>Enable when using a proxy or a VPN connection</source>
        <translation>使用代理或 VPN 连接时启用</translation>
    </message>
    <message>
        <source>Encryption mode:</source>
        <translation>加密模式：</translation>
    </message>
    <message>
        <source>End time</source>
        <translation>结束时间</translation>
    </message>
    <message>
        <source>Every day</source>
        <translation>每天</translation>
    </message>
    <message>
        <source>Exchange peers with compatible Bittorrent clients (µTorrent, Vuze, ...)</source>
        <translation>与兼容的 Bittorrent 客户端交换用户 (µTorrent, Vuze, …)</translation>
    </message>
    <message>
        <source>Excluded file names</source>
        <translation>排除的文件名</translation>
    </message>
    <message>
        <source>Feeds refresh interval:</source>
        <translation>RSS 订阅源更新间隔：</translation>
    </message>
    <message>
        <source>Fetched trackers</source>
        <translation>获取 tracker</translation>
    </message>
    <message>
        <source>File association</source>
        <translation>文件关联</translation>
    </message>
    <message>
        <source>Files checked</source>
        <translation>文件已被检查</translation>
    </message>
    <message>
        <source>Files location:</source>
        <translation>文件位置：</translation>
    </message>
    <message>
        <source>Filter path (.dat, .p2p, .p2b):</source>
        <translation>过滤规则路径 (.dat, .p2p, .p2b)：</translation>
    </message>
    <message>
        <source>Filters:</source>
        <translation>过滤器：</translation>
    </message>
    <message>
        <source>Find peers on the DHT network</source>
        <translation>在 DHT 网络上寻找节点</translation>
    </message>
    <message>
        <source>From:</source>
        <comment>From sender</comment>
        <translation>从：</translation>
    </message>
    <message>
        <source>From:</source>
        <comment>From start time</comment>
        <translation>从：</translation>
    </message>
    <message>
        <source>Generate a key</source>
        <translation>生成密钥</translation>
    </message>
    <message>
        <source>Generate API key</source>
        <translation>生成 API 密钥</translation>
    </message>
    <message>
        <source>Global maximum number of connections:</source>
        <translation>全局最大连接数：</translation>
    </message>
    <message>
        <source>Global maximum number of upload slots:</source>
        <translation>全局上传窗口数上限：</translation>
    </message>
    <message>
        <source>Global Rate Limits</source>
        <translation>全局速度限制</translation>
    </message>
    <message>
        <source>Header: value pairs, one per line</source>
        <translation>Header: value 值对，每行一个</translation>
    </message>
    <message>
        <source>Hide zero and infinity values</source>
        <translation>隐藏为 0 及无穷大的项</translation>
    </message>
    <message>
        <source>History length</source>
        <translation>历史记录数量</translation>
    </message>
    <message>
        <source>Host:</source>
        <translation>主机：</translation>
    </message>
    <message>
        <source>I2P (experimental)</source>
        <translation>I2P（实验性）</translation>
    </message>
    <message>
        <source>If checked, hostname lookups are done via the proxy</source>
        <translation>勾选后，将通过代理查找主机名</translation>
    </message>
    <message>
        <source>Interface</source>
        <translation>接口</translation>
    </message>
    <message>
        <source>IP address that the Web UI will bind to.
Specify an IPv4 or IPv6 address. You can specify &quot;0.0.0.0&quot; for any IPv4 address,
&quot;::&quot; for any IPv6 address, or &quot;*&quot; for both IPv4 and IPv6.</source>
        <translation>Web UI 将绑定到的 IP 地址。
指定 IPv4 或 IPv6 地址。您可以指定 &quot;0.0.0.0&quot;，为任何 IPv4 地址，
&quot;::&quot; 为任何 IPv6 地址，或 &quot;*&quot; 为 IPv4 和 IPv6。</translation>
    </message>
    <message>
        <source>IP Fi&amp;ltering</source>
        <translation>IP 过滤(&amp;L)</translation>
    </message>
    <message>
        <source>IP subnet whitelist...</source>
        <translation>IP 子网白名单...</translation>
    </message>
    <message>
        <source>Keep unselected files in &quot;.unwanted&quot; folder</source>
        <translation>将未选中的文件保留在 &quot;.unwanted&quot; 文件夹中</translation>
    </message>
    <message>
        <source>Key:</source>
        <translation>密钥：</translation>
    </message>
    <message>
        <source>Language:</source>
        <translation>语言</translation>
    </message>
    <message>
        <source>Listening Port</source>
        <translation>监听端口</translation>
    </message>
    <message>
        <source>Log performance warnings</source>
        <translation>记录性能警报</translation>
    </message>
    <message>
        <source>Look for peers on your local network</source>
        <translation>在本地网络上寻找用户</translation>
    </message>
    <message>
        <source>Manual</source>
        <translation>手动</translation>
    </message>
    <message>
        <source>Manually banned IP addresses...</source>
        <translation>手动屏蔽 IP 地址...</translation>
    </message>
    <message>
        <source>Maximum active checking torrents:</source>
        <translation>最大活跃检查 Torrent 数：</translation>
    </message>
    <message>
        <source>Maximum active downloads:</source>
        <translation>最大活动的下载数：</translation>
    </message>
    <message>
        <source>Maximum active torrents:</source>
        <translation>最大活动的 torrent 数：</translation>
    </message>
    <message>
        <source>Maximum active uploads:</source>
        <translation>最大活动的上传数：</translation>
    </message>
    <message>
        <source>Maximum number of articles per feed:</source>
        <translation>每个订阅源文章数目最大值：</translation>
    </message>
    <message>
        <source>Maximum number of connections per torrent:</source>
        <translation>每 torrent 最大连接数：</translation>
    </message>
    <message>
        <source>Maximum number of upload slots per torrent:</source>
        <translation>每个 Torrent 上传窗口数上限：</translation>
    </message>
    <message>
        <source>Merge trackers to existing torrent</source>
        <translation>合并 trackers 到现有 torrent</translation>
    </message>
    <message>
        <source>Metadata received</source>
        <translation>已收到元数据</translation>
    </message>
    <message>
        <source>Minimize qBittorrent to notification area</source>
        <translation>最小化 qBittorrent 到通知区域</translation>
    </message>
    <message>
        <source>Mixed mode</source>
        <translation>混合模式</translation>
    </message>
    <message>
        <source>Monochrome</source>
        <translation>Monochrome</translation>
    </message>
    <message>
        <source>months</source>
        <translation>月</translation>
    </message>
    <message>
        <source>Never</source>
        <translation>从不</translation>
    </message>
    <message>
        <source>No action</source>
        <translation>不执行操作</translation>
    </message>
    <message>
        <source>None</source>
        <translation>无</translation>
    </message>
    <message>
        <source>Normal</source>
        <translation>正常</translation>
    </message>
    <message>
        <source>Note: The password is saved unencrypted</source>
        <translation>注意：密码以非加密形式保存</translation>
    </message>
    <message>
        <source>Open destination folder</source>
        <translation>打开目标文件夹</translation>
    </message>
    <message>
        <source>Open torrent options dialog</source>
        <translation>打开 Torrent 设置对话框</translation>
    </message>
    <message>
        <source>Open Windows Default Apps settings page</source>
        <translation>打开 Windows 默认应用设置页面</translation>
    </message>
    <message>
        <source>Options..</source>
        <translation>选项..</translation>
    </message>
    <message>
        <source>Original</source>
        <translation>原始</translation>
    </message>
    <message>
        <source>Otherwise, the proxy server is only used for tracker connections</source>
        <translation>否则，代理服务器将仅用于 tracker 连接</translation>
    </message>
    <message>
        <source>Password:</source>
        <translation>密码：</translation>
    </message>
    <message>
        <source>Peer connection protocol:</source>
        <translation>Peer 连接协议：</translation>
    </message>
    <message>
        <source>Perform hostname lookup via proxy</source>
        <translation>通过代理查找主机名</translation>
    </message>
    <message>
        <source>Port used for incoming connections:</source>
        <translation>用于传入连接的端口：</translation>
    </message>
    <message>
        <source>Port:</source>
        <translation>端口：</translation>
    </message>
    <message>
        <source>Pre-allocate disk space for all files</source>
        <translation>为所有文件预分配磁盘空间</translation>
    </message>
    <message>
        <source>Preferences</source>
        <translation>首选项</translation>
    </message>
    <message>
        <source>Preview file, otherwise open destination folder</source>
        <translation>预览文件，否则打开所在目录</translation>
    </message>
    <message>
        <source>Privacy</source>
        <translation>隐私</translation>
    </message>
    <message>
        <source>Proxy Server</source>
        <translation>代理服务器</translation>
    </message>
    <message>
        <source>Random</source>
        <translation>随机</translation>
    </message>
    <message>
        <source>Rate Limits Settings</source>
        <translation>设置速度限制</translation>
    </message>
    <message>
        <source>Receiver</source>
        <translation>接收者</translation>
    </message>
    <message>
        <source>Register</source>
        <translation>注册</translation>
    </message>
    <message>
        <source>Reload the filter</source>
        <translation>重新加载过滤规则</translation>
    </message>
    <message>
        <source>Relocate affected torrents</source>
        <translation>移动影响的 torrent</translation>
    </message>
    <message>
        <source>Relocate torrent</source>
        <translation>移动 torrent</translation>
    </message>
    <message>
        <source>Remove</source>
        <translation>删除</translation>
    </message>
    <message>
        <source>Remove backup when removing torrent</source>
        <translation>移除种子时删除备份</translation>
    </message>
    <message>
        <source>Remove torrent</source>
        <translation>删除 torrent</translation>
    </message>
    <message>
        <source>Remove torrent and its files</source>
        <translation>删除 torrent 及所属文件</translation>
    </message>
    <message>
        <source>Replaces multi-selection (hold Alt key to invert)</source>
        <translation>替换多选（按住 Alt 键反选）</translation>
    </message>
    <message>
        <source>Require encryption</source>
        <translation>强制加密</translation>
    </message>
    <message>
        <source>Resolve relative Save Path against appropriate Category path instead of Default one</source>
        <translation>根据适当的分类路径而不是默认路径解析相对的保存路径</translation>
    </message>
    <message>
        <source>RSS</source>
        <translation>RSS</translation>
    </message>
    <message>
        <source>RSS feeds will use proxy</source>
        <translation>RSS 源将使用代理</translation>
    </message>
    <message>
        <source>RSS Reader</source>
        <translation>RSS 阅读器</translation>
    </message>
    <message>
        <source>RSS Smart Episode Filter</source>
        <translation>RSS 智能剧集过滤器</translation>
    </message>
    <message>
        <source>RSS Torrent Auto Downloader</source>
        <translation>RSS Torrent 自动下载器</translation>
    </message>
    <message>
        <source>Run external program</source>
        <translation>运行外部程序</translation>
    </message>
    <message>
        <source>Run on torrent added:</source>
        <translation>新增 Torrent 时运行：</translation>
    </message>
    <message>
        <source>Run on torrent finished:</source>
        <translation>torrent 完成时运行：</translation>
    </message>
    <message>
        <source>Same host request delay:</source>
        <translation>相同的主机请求延迟：</translation>
    </message>
    <message>
        <source>Save path:</source>
        <translation>保存路径：</translation>
    </message>
    <message>
        <source>Saving Management</source>
        <translation>保存管理</translation>
    </message>
    <message>
        <source>Schedule &amp;the use of alternative rate limits</source>
        <translation>自动启用备用速度限制(&amp;T)</translation>
    </message>
    <message>
        <source>Search</source>
        <translation>搜索</translation>
    </message>
    <message>
        <source>Search engine, software updates or anything else will use proxy</source>
        <translation>搜索引擎、软件更新或其他事项将使用代理</translation>
    </message>
    <message>
        <source>Search UI</source>
        <translation>搜索用户界面</translation>
    </message>
    <message>
        <source>Security</source>
        <translation>安全</translation>
    </message>
    <message>
        <source>Seeding Limits</source>
        <translation>做种限制</translation>
    </message>
    <message>
        <source>Send test email</source>
        <translation>发送测试邮件</translation>
    </message>
    <message>
        <source>Sender</source>
        <translation>发送者</translation>
    </message>
    <message>
        <source>Server domains:</source>
        <translation>服务器域名：</translation>
    </message>
    <message>
        <source>Service:</source>
        <translation>服务：</translation>
    </message>
    <message>
        <source>Session timeout:</source>
        <translation>会话超时：</translation>
    </message>
    <message>
        <source>Sessions count limit:</source>
        <translation>会话计数限制：</translation>
    </message>
    <message>
        <source>Set to 0 to let your system pick an unused port</source>
        <translation>设为 0，让系统选择一个未使用的端口</translation>
    </message>
    <message>
        <source>Show &amp;qBittorrent in notification area</source>
        <translation>在通知区域显示 qBittorrent(&amp;Q)</translation>
    </message>
    <message>
        <source>Show console window</source>
        <translation>显示控制台窗口</translation>
    </message>
    <message>
        <source>Show external IP</source>
        <translation>显示外部 IP</translation>
    </message>
    <message>
        <source>Show free disk space</source>
        <translation>显示可用磁盘空间</translation>
    </message>
    <message>
        <source>Show qBittorrent in menu bar</source>
        <translation>在菜单栏中显示 qBittorrent</translation>
    </message>
    <message>
        <source>Show speed in Dock</source>
        <translation>在 Dock 中显示速度</translation>
    </message>
    <message>
        <source>Shows a confirmation dialog upon torrent deletion</source>
        <translation>删除 Torrent 时显示确认对话框</translation>
    </message>
    <message>
        <source>Shows a confirmation dialog when exiting with active torrents</source>
        <translation>如果退出时有 Torrent 活动则提示确认</translation>
    </message>
    <message>
        <source>SMTP encryption:</source>
        <translation>SMTP 加密：</translation>
    </message>
    <message>
        <source>SMTP server:</source>
        <translation>SMTP 服务器：</translation>
    </message>
    <message>
        <source>Some functions are unavailable with the chosen proxy type!</source>
        <translation>某些功能在所选的代理类型中不可用</translation>
    </message>
    <message>
        <source>Specify reverse proxy IPs (or subnets, e.g. 0.0.0.0/24) in order to use forwarded client address (X-Forwarded-For header). Use &apos;;&apos; to split multiple entries.</source>
        <translation>指定反向代理 IP（或子网，如 0.0.0.0/24）以使用转发的客户端地址（X-Forwarded-For 标头）。使用 “;” 符号分割多个条目。</translation>
    </message>
    <message>
        <source>Speed</source>
        <translation>速度</translation>
    </message>
    <message>
        <source>Start / stop torrent</source>
        <translation>开始 / 停止 torrent</translation>
    </message>
    <message>
        <source>Start time</source>
        <translation>开始时间</translation>
    </message>
    <message>
        <source>Status Bar</source>
        <translation>状态栏</translation>
    </message>
    <message>
        <source>Stop torrent</source>
        <translation>停止 torrent</translation>
    </message>
    <message>
        <source>Stopped torrents only</source>
        <translation>仅已停止的 torrent</translation>
    </message>
    <message>
        <source>Store backup .torrent file</source>
        <translation>存储备份 .torrent 文件</translation>
    </message>
    <message>
        <source>Store backup in:</source>
        <translation>将备份存储在：</translation>
    </message>
    <message>
        <source>Store opened tabs</source>
        <translation>存储已打开的标签页</translation>
    </message>
    <message>
        <source>Style:</source>
        <translation>样式</translation>
    </message>
    <message>
        <source>Switch affected torrents to Manual Mode</source>
        <translation>切换受影响的 torrent 至手动模式</translation>
    </message>
    <message>
        <source>Switch torrent to Manual Mode</source>
        <translation>切换 torrent 至手动模式</translation>
    </message>
    <message>
        <source>TCP and μTP</source>
        <translation>TCP 和 μTP</translation>
    </message>
    <message>
        <source>The systray icon will still be visible when closing the main window</source>
        <translation>关闭主窗体时，托盘图标保持可见</translation>
    </message>
    <message>
        <source>The torrent will be added to download list in a stopped state</source>
        <translation>torrent 将以停止状态添加到下载列表中</translation>
    </message>
    <message>
        <source>The torrent will be added to the top of the download queue</source>
        <translation>该 Torrent 将被添加至下载队列顶部</translation>
    </message>
    <message>
        <source>then</source>
        <translation>达到上限后：</translation>
    </message>
    <message>
        <source>To set qBittorrent as the default program for .torrent files and Magnet links, click the button below and add them manually:</source>
        <translation>要将 qBittorrent 设为 .torrent 文件和 Magnet 链接的默认程序，单击下方按钮并手动添加它们：</translation>
    </message>
    <message>
        <source>To:</source>
        <comment>To end time</comment>
        <translation>到：</translation>
    </message>
    <message>
        <source>To:</source>
        <comment>To receiver</comment>
        <translation>到：</translation>
    </message>
    <message>
        <source>Torrent content layout:</source>
        <translation>Torrent 内容布局：</translation>
    </message>
    <message>
        <source>Torrent Content View</source>
        <translation>种子内容视图</translation>
    </message>
    <message>
        <source>Torrent inactivity timer:</source>
        <translation>Torrent 非活动计时器：</translation>
    </message>
    <message>
        <source>Torrent stop condition:</source>
        <translation>Torrent 停止条件：</translation>
    </message>
    <message>
        <source>Transfer List</source>
        <translation>传输列表</translation>
    </message>
    <message>
        <source>Tray icon style:</source>
        <translation>托盘图标样式：</translation>
    </message>
    <message>
        <source>Trusted proxies list:</source>
        <translation>受信任的代理列表：</translation>
    </message>
    <message>
        <source>Type:</source>
        <translation>类型：</translation>
    </message>
    <message>
        <source>UI Theme file:</source>
        <translation>界面主题文件：</translation>
    </message>
    <message>
        <source>Unlimited</source>
        <translation>无限制的</translation>
    </message>
    <message>
        <source>Upda&amp;te my dynamic domain name</source>
        <translation>更新我的动态域名(&amp;T)</translation>
    </message>
    <message>
        <source>Upload rate threshold:</source>
        <translation>上传速度阈值：</translation>
    </message>
    <message>
        <source>Upload:</source>
        <translation>上传：</translation>
    </message>
    <message>
        <source>URL:</source>
        <translation>网址：</translation>
    </message>
    <message>
        <source>Use alternating row colors</source>
        <translation>使用交替的行颜色</translation>
    </message>
    <message>
        <source>Use alternative WebUI</source>
        <translation>使用备选 WebUI</translation>
    </message>
    <message>
        <source>Use another path for incomplete torrents:</source>
        <translation>对不完整的 Torrent 使用另一个路径：</translation>
    </message>
    <message>
        <source>Use Category paths in Manual Mode</source>
        <translation>在手动模式下使用分类路径</translation>
    </message>
    <message>
        <source>Use custom UI Theme</source>
        <translation>使用自定义界面主题</translation>
    </message>
    <message>
        <source>Use different text colors by torrent states</source>
        <translation>根据种子状态使用不同的文本色</translation>
    </message>
    <message>
        <source>Use icons from system theme</source>
        <translation>使用来自系统主题的图标</translation>
    </message>
    <message>
        <source>Use proxy for BitTorrent purposes</source>
        <translation>对 BitTorrent 目的使用代理</translation>
    </message>
    <message>
        <source>Use proxy for general purposes</source>
        <translation>对常规目的使用代理</translation>
    </message>
    <message>
        <source>Use proxy for peer connections</source>
        <translation>使用代理服务器进行用户连接</translation>
    </message>
    <message>
        <source>Use proxy for RSS purposes</source>
        <translation>对 RSS 目的使用代理</translation>
    </message>
    <message>
        <source>Use separate &quot;Tracker status&quot; filter</source>
        <translation>使用独立的”追踪器状态“筛选器</translation>
    </message>
    <message>
        <source>Use separate &quot;Tracker status&quot; filter. Otherwise it gets merged with &quot;Trackers&quot; filter.</source>
        <translation>使用独立的“追踪器状态”筛选器。否则，它会与“追踪器”筛选器同步。</translation>
    </message>
    <message>
        <source>Use UPnP / NAT-PMP port forwarding from my router</source>
        <translation>使用我的路由器的 UPnP / NAT-PMP 端口转发</translation>
    </message>
    <message>
        <source>Use UPnP / NAT-PMP to forward the port from my router</source>
        <translation>使用我的路由器的 UPnP / NAT-PMP 功能来转发端口</translation>
    </message>
    <message>
        <source>User</source>
        <translation>用户</translation>
    </message>
    <message>
        <source>Username:</source>
        <translation>用户名：</translation>
    </message>
    <message>
        <source>Warning! Data loss possible!</source>
        <translation>警告！该操作可能会丢失数据！</translation>
    </message>
    <message>
        <source>Web User Interface (Remote control)</source>
        <translation>Web 用户界面（远程控制）</translation>
    </message>
    <message>
        <source>WebUI</source>
        <translation>WebUI</translation>
    </message>
    <message>
        <source>Weekdays</source>
        <translation>工作日</translation>
    </message>
    <message>
        <source>Weekends</source>
        <translation>周末</translation>
    </message>
    <message>
        <source>When a torrent is downloaded, offer to add torrents from any .torrent files found inside it</source>
        <translation>当 Torrent 下载完成的同时，把其中包含的所有 .torrent 文件一并添加到 Torrent 列表中</translation>
    </message>
    <message>
        <source>When adding a duplicate torrent</source>
        <translation>添加重复种子时</translation>
    </message>
    <message>
        <source>When adding a torrent</source>
        <translation>添加 torrent 时</translation>
    </message>
    <message>
        <source>When Category Save Path changed:</source>
        <translation>当分类保存路径更改时：</translation>
    </message>
    <message>
        <source>When Default Save/Incomplete Path changed:</source>
        <translation>默认保存/不完整路径更改时：</translation>
    </message>
    <message>
        <source>When inactive seeding time reaches</source>
        <translation>达到不活跃做种时间时</translation>
    </message>
    <message>
        <source>When minimizing, the main window is closed and must be reopened from the systray icon</source>
        <translation>最小化时，主窗体同时关闭，只能通过托盘图标打开</translation>
    </message>
    <message>
        <source>When ratio reaches</source>
        <translation>当分享率达到</translation>
    </message>
    <message>
        <source>When Torrent Category changed:</source>
        <translation>当 Torrent 分类改变时：</translation>
    </message>
    <message>
        <source>When torrent finished move backup to:</source>
        <translation>种子完成后，将备份移动到：</translation>
    </message>
    <message>
        <source>When total seeding time reaches</source>
        <translation>达到总做种时间时</translation>
    </message>
    <message>
        <source>When:</source>
        <translation>时间：</translation>
    </message>
    <message>
        <source>Whether the .torrent file should be deleted after adding it</source>
        <translation>添加 .torrent 文件后是否要删除它</translation>
    </message>
    <message>
        <source>Whitelist for filtering HTTP Host header values.
In order to defend against DNS rebinding attack,
you should put in domain names used by WebUI server.

Use &apos;;&apos; to split multiple entries. Can use wildcard &apos;*&apos;.</source>
        <translation>白名单用于过滤 HTTP 头的 Host 参数。
为了预防 DNS 反向绑定攻击，
您应当指定供 Web UI 使用的域名。

使用 &apos;;&apos; 区分不同的输入。可以使用通配符 &apos;*&apos;。</translation>
    </message>
    <message>
        <source>Window state on start up:</source>
        <translation>启动时的窗口状态</translation>
    </message>
    <message>
        <source>years</source>
        <translation>年</translation>
    </message>
    <message>
        <source>Remote file retrieval</source>
        <translation>远程文件获取</translation>
    </message>
</context>
<context>
    <name>PropertiesWidget</name>
    <message>
        <source>Added On:</source>
        <translation>添加于：</translation>
    </message>
    <message>
        <source>Availability:</source>
        <translation>可用性：</translation>
    </message>
    <message>
        <source>Comment:</source>
        <translation>注释：</translation>
    </message>
    <message>
        <source>Completed On:</source>
        <translation>完成于：</translation>
    </message>
    <message>
        <source>Connections:</source>
        <translation>连接：</translation>
    </message>
    <message>
        <source>Created By:</source>
        <translation>创建：</translation>
    </message>
    <message>
        <source>Created On:</source>
        <translation>创建于：</translation>
    </message>
    <message>
        <source>Download Limit:</source>
        <translation>下载限制：</translation>
    </message>
    <message>
        <source>Download Speed:</source>
        <translation>下载速度：</translation>
    </message>
    <message>
        <source>Downloaded:</source>
        <translation>已下载：</translation>
    </message>
    <message>
        <source>ETA:</source>
        <translation>剩余时间：</translation>
    </message>
    <message>
        <source>Info Hash v1:</source>
        <translation>信息哈希值 v1：</translation>
    </message>
    <message>
        <source>Info Hash v2:</source>
        <translation>信息哈希值 v2：</translation>
    </message>
    <message>
        <source>Information</source>
        <translation>信息</translation>
    </message>
    <message>
        <source>Last Seen Complete:</source>
        <translation>最后完整可见：</translation>
    </message>
    <message>
        <source>Peers:</source>
        <translation>用户：</translation>
    </message>
    <message>
        <source>Pieces:</source>
        <translation>区块：</translation>
    </message>
    <message>
        <source>Popularity:</source>
        <translation>流行度：</translation>
    </message>
    <message>
        <source>Private:</source>
        <translation>私密：</translation>
    </message>
    <message>
        <source>Progress:</source>
        <translation>进度：</translation>
    </message>
    <message>
        <source>Ratio / Time Active (in months), indicates how popular the torrent is</source>
        <translation>分享率/活跃时间（月份为单位），表明 torrent 的流行度</translation>
    </message>
    <message>
        <source>Reannounce In:</source>
        <translation>下次汇报：</translation>
    </message>
    <message>
        <source>Save Path:</source>
        <translation>保存路径：</translation>
    </message>
    <message>
        <source>Seeds:</source>
        <translation>做种数：</translation>
    </message>
    <message>
        <source>Select All</source>
        <translation>选择所有</translation>
    </message>
    <message>
        <source>Select None</source>
        <translation>全不选</translation>
    </message>
    <message>
        <source>Share Ratio:</source>
        <translation>分享率：</translation>
    </message>
    <message>
        <source>Time Active:</source>
        <translation>活动时间：</translation>
    </message>
    <message>
        <source>Total Size:</source>
        <translation>总大小：</translation>
    </message>
    <message>
        <source>Transfer</source>
        <translation>传输</translation>
    </message>
    <message>
        <source>Upload Limit:</source>
        <translation>上传限制：</translation>
    </message>
    <message>
        <source>Upload Speed:</source>
        <translation>上传速度：</translation>
    </message>
    <message>
        <source>Uploaded:</source>
        <translation>已上传：</translation>
    </message>
    <message>
        <source>Wasted:</source>
        <translation>已丢弃：</translation>
    </message>
    <message>
        <source>Edit...</source>
        <translation>编辑...</translation>
    </message>
</context>
<context>
    <name>RemoteAddTorrentDialog</name>
    <message>
        <source>Files checked</source>
        <translation>文件已被检查</translation>
    </message>
    <message>
        <source>Metadata received</source>
        <translation>已收到元数据</translation>
    </message>
    <message>
        <source>None</source>
        <translation>无</translation>
    </message>
    <message>
        <source>Not available</source>
        <translation>不可用</translation>
    </message>
    <message>
        <source>Server default</source>
        <translation>服务器默认设置</translation>
    </message>
    <message>
        <source>Server disconnected</source>
        <translation>服务器连接已断开</translation>
    </message>
    <message>
        <source>Server:</source>
        <translation>服务器：</translation>
    </message>
    <message>
        <source>Invalid torrent file</source>
        <translation>torrent 文件无效</translation>
    </message>
    <message>
        <source>Unavailable</source>
        <translation>不可用</translation>
    </message>
</context>
<context>
    <name>RemoteBanListDialog</name>
    <message>
        <source>The entered IP is already banned.</source>
        <translation>输入的 IP 地址已在封禁列表。</translation>
    </message>
    <message>
        <source>Warning</source>
        <translation>警告</translation>
    </message>
</context>
<context>
    <name>RemoteCategoryDialog</name>
    <message>
        <source>Category creation error</source>
        <translation>分类创建错误</translation>
    </message>
    <message>
        <source>Default</source>
        <translation>默认</translation>
    </message>
    <message>
        <source>Invalid category name</source>
        <translation>无效的分类名称</translation>
    </message>
</context>
<context>
    <name>RemoteCookiesDialog</name>
    <message>
        <source>Manage Cookies</source>
        <translation>管理  </translation>
    </message>
    <message>
        <source>Domain</source>
        <translation>域名</translation>
    </message>
    <message>
        <source>Expiration Date</source>
        <translation>过期时间</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>名称</translation>
    </message>
    <message>
        <source>Path</source>
        <translation>路径</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>值</translation>
    </message>
</context>
<context>
    <name>RemoteExecutionLogWidget</name>
    <message>
        <source>Blocked IPs</source>
        <translation>被封禁的 IP</translation>
    </message>
    <message>
        <source>Clear</source>
        <translation>清空</translation>
    </message>
    <message>
        <source>Copy</source>
        <translation>复制</translation>
    </message>
    <message>
        <source>General</source>
        <translation>通用</translation>
    </message>
    <message>
        <source>%1 was banned</source>
        <translation>%1 被禁止</translation>
    </message>
    <message>
        <source>%1 was blocked. Reason: %2.</source>
        <translation>%1 被阻止，原因：%2。</translation>
    </message>
</context>
<context>
    <name>RemotePreferencesDialog</name>
    <message>
        <source> KiB</source>
        <translation>KiB</translation>
    </message>
    <message>
        <source> min</source>
        <translation>分钟</translation>
    </message>
    <message>
        <source> sec</source>
        <translation>秒</translation>
    </message>
    <message>
        <source>(None)</source>
        <translation>(无)</translation>
    </message>
    <message>
        <source>Allow encryption: Connect to peers regardless of setting
Require encryption: Only connect to peers with protocol encryption
Disable encryption: Only connect to peers without protocol encryption</source>
        <translation>允许加密：无论节点如何设置都连接
需要加密：仅当节点使用加密协议时才连接
禁用加密：仅当节点不使用加密协议时才连接</translation>
    </message>
    <message>
        <source>Connected server</source>
        <translation>已连接的服务器</translation>
    </message>
    <message>
        <source>Default port: %1</source>
        <translation>默认端口：%1</translation>
    </message>
    <message>
        <source>Delete API key</source>
        <translation>删除 API 密钥</translation>
    </message>
    <message>
        <source>File association</source>
        <translation>文件关联</translation>
    </message>
    <message>
        <source>Generate API key</source>
        <translation>生成 API 密钥</translation>
    </message>
    <message>
        <source>Hidden</source>
        <translation>隐藏</translation>
    </message>
    <message>
        <source>HTTP</source>
        <translation>HTTP</translation>
    </message>
    <message>
        <source>Minimized</source>
        <translation>最小化</translation>
    </message>
    <message>
        <source>None</source>
        <translation>无</translation>
    </message>
    <message>
        <source>Normal</source>
        <translation>正常</translation>
    </message>
    <message>
        <source>Preferences</source>
        <translation>首选项</translation>
    </message>
    <message>
        <source>Remove</source>
        <translation>删除</translation>
    </message>
    <message>
        <source>Rotate API key</source>
        <translation>重置 API key</translation>
    </message>
    <message>
        <source>Select folder to monitor</source>
        <translation>选择要监视的文件夹</translation>
    </message>
    <message>
        <source>Servers</source>
        <translation>服务器</translation>
    </message>
    <message>
        <source>SMTPS</source>
        <translation>SMTPS</translation>
    </message>
    <message>
        <source>SOCKS4</source>
        <translation>SOCKS4</translation>
    </message>
    <message>
        <source>SOCKS5</source>
        <translation>SOCKS5</translation>
    </message>
    <message>
        <source>STARTTLS</source>
        <translation>STARTTLS</translation>
    </message>
    <message>
        <source>Store backup in:</source>
        <translation>将备份存储在：</translation>
    </message>
    <message>
        <source>Supported parameters (case sensitive):</source>
        <translation>支持的参数（区分大小写）：</translation>
    </message>
    <message>
        <source>Test email</source>
        <translation>测试邮件</translation>
    </message>
    <message>
        <source>The start time and the end time can&apos;t be the same.</source>
        <translation>开始时间和结束时间不能相同。</translation>
    </message>
    <message>
        <source>Time Error</source>
        <translation>时间错误</translation>
    </message>
    <message>
        <source>Tip: Encapsulate parameter with quotation marks to avoid text being cut off at whitespace (e.g., &quot;%N&quot;)</source>
        <translation>提示：使用引号将参数扩起以防止文本被空白符分割（例如：&quot;%N&quot;）</translation>
    </message>
    <message>
        <source>When torrent finished move backup to:</source>
        <translation>种子完成后，将备份移动到：</translation>
    </message>
    <message>
        <source> MiB</source>
        <translation> MiB</translation>
    </message>
    <message>
        <source> ms</source>
        <translation> 毫秒</translation>
    </message>
    <message>
        <source> s</source>
        <translation> 秒</translation>
    </message>
    <message>
        <source>-1 (unlimited)</source>
        <translation>-1 (无限)</translation>
    </message>
    <message>
        <source>.torrent file size limit</source>
        <translation>.torrent 文件大小上限</translation>
    </message>
    <message>
        <source>0 (disabled)</source>
        <translation>0（禁用）</translation>
    </message>
    <message>
        <source>0 (permanent lease)</source>
        <translation>0（永久租约）</translation>
    </message>
    <message>
        <source>0 (system default)</source>
        <translation>0（系统默认）</translation>
    </message>
    <message>
        <source>All addresses</source>
        <translation>所有地址</translation>
    </message>
    <message>
        <source>All IPv4 addresses</source>
        <translation>所有 IPv4 地址</translation>
    </message>
    <message>
        <source>All IPv6 addresses</source>
        <translation>所有 IPv6 地址</translation>
    </message>
    <message>
        <source>Allow multiple connections from the same IP address</source>
        <translation>允许来自同一 IP 地址的多个连接</translation>
    </message>
    <message>
        <source>Allow multiple connections from the same Peer ID</source>
        <translation>允许来自同一对等节点 ID 的多个连接</translation>
    </message>
    <message>
        <source>Allow outgoing connections when seeding</source>
        <translation>做种时允许传出连接</translation>
    </message>
    <message>
        <source>Always announce to all tiers</source>
        <translation>总是向所有等级的 Tracker 汇报</translation>
    </message>
    <message>
        <source>Always announce to all trackers in a tier</source>
        <translation>总是向同级的所有 Tracker 汇报</translation>
    </message>
    <message>
        <source>Anti-leech</source>
        <translation>反吸血</translation>
    </message>
    <message>
        <source>Any interface</source>
        <translation>任意网络接口</translation>
    </message>
    <message>
        <source>Asynchronous I/O threads</source>
        <translation>异步 I/O 线程数</translation>
    </message>
    <message>
        <source>Attach &quot;Add new torrent&quot; dialog to main window</source>
        <translation>将“添加新 torrent 文件”对话框附到主窗口</translation>
    </message>
    <message>
        <source>Bdecode depth limit</source>
        <translation>Bdecode 深度限制</translation>
    </message>
    <message>
        <source>Bdecode token limit</source>
        <translation>Bdecode 令牌限制</translation>
    </message>
    <message>
        <source>Below normal</source>
        <translation>低于正常</translation>
    </message>
    <message>
        <source>BitTorrent session shutdown timeout [-1: unlimited]</source>
        <translation>BitTorrent 会话关闭超时 [-1：无限制]</translation>
    </message>
    <message>
        <source>Confirm removal of all tags</source>
        <translation>删除所有标签时提示确认</translation>
    </message>
    <message>
        <source>Confirm removal of tracker from all torrents</source>
        <translation>确认从所有 Torrent 中移除 Tracker</translation>
    </message>
    <message>
        <source>Confirm torrent recheck</source>
        <translation>重新校验 Torrent 时提示确认</translation>
    </message>
    <message>
        <source>Customize application instance name</source>
        <translation>定制程序实例名</translation>
    </message>
    <message>
        <source>Dark</source>
        <translation>深色</translation>
    </message>
    <message>
        <source>Default</source>
        <translation>默认</translation>
    </message>
    <message>
        <source>Delete files permanently</source>
        <translation>永久删除文件</translation>
    </message>
    <message>
        <source>DHT bootstrap nodes</source>
        <translation>DHT Bootstrap 节点</translation>
    </message>
    <message>
        <source>Differentiated Services Code Point (DSCP) for connections to peers</source>
        <translation>与对等节点连接的区分服务代码点 (DSCP) </translation>
    </message>
    <message>
        <source>Disable OS cache</source>
        <translation>禁用操作系统缓存</translation>
    </message>
    <message>
        <source>Disallow connection to peers on privileged ports</source>
        <translation>禁止连接到特权端口上的 peer</translation>
    </message>
    <message>
        <source>Disk cache</source>
        <translation>磁盘缓存</translation>
    </message>
    <message>
        <source>Disk cache expiry interval</source>
        <translation>磁盘缓存到期间隔</translation>
    </message>
    <message>
        <source>Disk IO read mode</source>
        <translation>磁盘 IO 读取模式</translation>
    </message>
    <message>
        <source>Disk IO type (requires restart)</source>
        <translation>磁盘 IO 类型（需要重启）</translation>
    </message>
    <message>
        <source>Disk IO write mode</source>
        <translation>磁盘 IO 写入模式</translation>
    </message>
    <message>
        <source>Disk queue size</source>
        <translation>磁盘队列大小</translation>
    </message>
    <message>
        <source>Display notifications</source>
        <translation>显示通知</translation>
    </message>
    <message>
        <source>Display notifications for added torrents</source>
        <translation>显示已添加 Torrent 的通知</translation>
    </message>
    <message>
        <source>Download tracker&apos;s favicon</source>
        <translation>下载 Tracker 的网站图标</translation>
    </message>
    <message>
        <source>Embedded tracker port</source>
        <translation>内置 Tracker 端口</translation>
    </message>
    <message>
        <source>Enable embedded tracker</source>
        <translation>启用内置 Tracker</translation>
    </message>
    <message>
        <source>Enable icons in menus</source>
        <translation>启用菜单中的图标</translation>
    </message>
    <message>
        <source>Enable Mark-of-the-Web (MOTW) for downloaded files</source>
        <translation>开启已下载文件 Mark-of-the-Web (MOTW)</translation>
    </message>
    <message>
        <source>Enable OS cache</source>
        <translation>启用操作系统缓存</translation>
    </message>
    <message>
        <source>Enable port forwarding for embedded tracker</source>
        <translation>对内置 Tracker 启用端口转发</translation>
    </message>
    <message>
        <source>Enable speed graphs</source>
        <translation>启用速度图表</translation>
    </message>
    <message>
        <source>Fastest upload</source>
        <translation>最快上传</translation>
    </message>
    <message>
        <source>Fastresume files</source>
        <translation>快速恢复文件</translation>
    </message>
    <message>
        <source>File pool size</source>
        <translation>文件池大小</translation>
    </message>
    <message>
        <source>Fixed slots</source>
        <translation>固定窗口数</translation>
    </message>
    <message>
        <source>Hashing threads</source>
        <translation>散列线程</translation>
    </message>
    <message>
        <source>I2P inbound length</source>
        <translation>I2P 传入长度</translation>
    </message>
    <message>
        <source>I2P inbound length variance</source>
        <translation>I2P 入站长度差异</translation>
    </message>
    <message>
        <source>I2P inbound quantity</source>
        <translation>I2P 传入量</translation>
    </message>
    <message>
        <source>I2P outbound length</source>
        <translation>I2P 传出长度</translation>
    </message>
    <message>
        <source>I2P outbound length variance</source>
        <translation>I2P 出站长度差异</translation>
    </message>
    <message>
        <source>I2P outbound quantity</source>
        <translation>I2P 传出量</translation>
    </message>
    <message>
        <source>Ignore SSL errors</source>
        <translation>忽略 SSL 错误</translation>
    </message>
    <message>
        <source>Internal hostname resolver cache expiry interval</source>
        <translation>内部主机名解析器缓存过期间隔</translation>
    </message>
    <message>
        <source>IP address reported to trackers (requires restart)</source>
        <translation>报告给 Tracker 的 IP 地址（需要重启）</translation>
    </message>
    <message>
        <source>libtorrent Section</source>
        <translation>libtorrent 相关</translation>
    </message>
    <message>
        <source>Light</source>
        <translation>浅色</translation>
    </message>
    <message>
        <source>Low</source>
        <translation>低</translation>
    </message>
    <message>
        <source>Max concurrent HTTP announces</source>
        <translation>最大并发 HTTP 汇报</translation>
    </message>
    <message>
        <source>Maximum outstanding block requests from a peer</source>
        <translation>对等节点的最大未完成区块请求数</translation>
    </message>
    <message>
        <source>Maximum outstanding requests to a single peer</source>
        <translation>单一对等节点的最大未完成请求数</translation>
    </message>
    <message>
        <source>Medium</source>
        <translation>中等</translation>
    </message>
    <message>
        <source>Memory mapped files</source>
        <translation>内存映射文件</translation>
    </message>
    <message>
        <source>Move files to trash (if possible)</source>
        <translation>移动文件到回收站（如果可能）</translation>
    </message>
    <message>
        <source>Network interface</source>
        <translation>网络接口</translation>
    </message>
    <message>
        <source>Notification timeout [0: infinite, -1: system default]</source>
        <translation>通知超时 [0：无限，-1：系统默认值]</translation>
    </message>
    <message>
        <source>Open</source>
        <translation>打开</translation>
    </message>
    <message>
        <source>Open documentation</source>
        <translation>打开文档</translation>
    </message>
    <message>
        <source>Optional IP address to bind to</source>
        <translation>绑定到的可选 IP 地址</translation>
    </message>
    <message>
        <source>Outgoing connections per second</source>
        <translation>每秒传出连接数</translation>
    </message>
    <message>
        <source>Outgoing ports (Max) [0: disabled]</source>
        <translation>传出端口（最高）[0：禁用]</translation>
    </message>
    <message>
        <source>Outgoing ports (Min) [0: disabled]</source>
        <translation>传出端口（最低）[0：禁用]</translation>
    </message>
    <message>
        <source>Outstanding memory when checking torrents</source>
        <translation>校验时内存使用扩增量</translation>
    </message>
    <message>
        <source>Peer proportional (throttles TCP)</source>
        <translation>按用户比重 (抑制 TCP)</translation>
    </message>
    <message>
        <source>Peer turnover disconnect interval</source>
        <translation> peer 进出断开间隔</translation>
    </message>
    <message>
        <source>Peer turnover disconnect percentage</source>
        <translation> peer 进出断开百分比</translation>
    </message>
    <message>
        <source>Peer turnover threshold percentage</source>
        <translation> peer 进出阈值百分比</translation>
    </message>
    <message>
        <source>Physical memory (RAM) usage limit</source>
        <translation>物理内存（RAM）使用限制</translation>
    </message>
    <message>
        <source>Port reported to trackers (requires restart) [0: listening port]</source>
        <translation>报告给 Trackers 的端口 （需要重启）[0：监听端口]</translation>
    </message>
    <message>
        <source>POSIX-compliant</source>
        <translation>遵循 POSIX</translation>
    </message>
    <message>
        <source>Pread/pwrite</source>
        <translation>Pread/pwrite</translation>
    </message>
    <message>
        <source>Prefer TCP</source>
        <translation>优先使用 TCP</translation>
    </message>
    <message>
        <source>Process memory priority</source>
        <translation>处理内存优先级</translation>
    </message>
    <message>
        <source>Python executable path (may require restart)</source>
        <translation>Python 可执行路径（可能需要重新启动）</translation>
    </message>
    <message>
        <source>qBittorrent Section</source>
        <translation>qBittorrent 相关</translation>
    </message>
    <message>
        <source>Reannounce to all trackers when IP or port changed</source>
        <translation>当 IP 或端口更改时重新通知所有 Tracker</translation>
    </message>
    <message>
        <source>Recheck torrents on completion</source>
        <translation>完成后重新校验 Torrent</translation>
    </message>
    <message>
        <source>Refresh interval</source>
        <translation>刷新间隔</translation>
    </message>
    <message>
        <source>Rename</source>
        <translation>重命名</translation>
    </message>
    <message>
        <source>Resolve peer countries</source>
        <translation>解析对等节点所在国家/地区</translation>
    </message>
    <message>
        <source>Resolve peer host names</source>
        <translation>解析用户主机名</translation>
    </message>
    <message>
        <source>Resume data storage type (requires restart)</source>
        <translation>恢复数据存储类型（需要重新启动）</translation>
    </message>
    <message>
        <source>Round-robin</source>
        <translation>轮流上传</translation>
    </message>
    <message>
        <source>Save path history length</source>
        <translation>保存路径的历史记录条目数</translation>
    </message>
    <message>
        <source>Save resume data interval [0: disabled]</source>
        <translation>保存恢复数据的间隔 [0：禁用]</translation>
    </message>
    <message>
        <source>Save statistics interval [0: disabled]</source>
        <translation>保存统计数据间隔 [0：停用]</translation>
    </message>
    <message>
        <source>Send buffer low watermark</source>
        <translation>发送缓冲区下限</translation>
    </message>
    <message>
        <source>Send buffer watermark</source>
        <translation>发送缓冲区上限</translation>
    </message>
    <message>
        <source>Send buffer watermark factor</source>
        <translation>发送缓冲区增长系数</translation>
    </message>
    <message>
        <source>Send upload piece suggestions</source>
        <translation>发送分块上传建议</translation>
    </message>
    <message>
        <source>Server-side request forgery (SSRF) mitigation</source>
        <translation>服务器端请求伪造（SSRF）缓解</translation>
    </message>
    <message>
        <source>Setting</source>
        <translation>设置</translation>
    </message>
    <message>
        <source>Simple pread/pwrite</source>
        <translation>简单 pread/pwrite</translation>
    </message>
    <message>
        <source>Socket backlog size</source>
        <translation>套接字 backlog 大小</translation>
    </message>
    <message>
        <source>Socket receive buffer size [0: system default]</source>
        <translation>套接字接收缓存大小 [0：系统默认值]</translation>
    </message>
    <message>
        <source>Socket send buffer size [0: system default]</source>
        <translation>套接字发送缓存大小 [0：系统默认值]</translation>
    </message>
    <message>
        <source>SQLite database (experimental)</source>
        <translation>SQLite 数据库（实验性功能）</translation>
    </message>
    <message>
        <source>Start BitTorrent session in paused state</source>
        <translation>启动处于暂停状态下的 BitTorrent 会话</translation>
    </message>
    <message>
        <source>Stop tracker timeout [0: disabled]</source>
        <translation>停止 Tracker 超时 [0：禁用]</translation>
    </message>
    <message>
        <source>STUN server for WebTorrent NAT traversal</source>
        <translation>STUN 服务器（用于 WebTorrent 的 NAT 穿透）</translation>
    </message>
    <message>
        <source>Support internationalized domain name (IDN)</source>
        <translation>支持国际化域名（IDN）</translation>
    </message>
    <message>
        <source>System</source>
        <translation>系统</translation>
    </message>
    <message>
        <source>Torrent content removing mode</source>
        <translation> Torrent 内容删除模式</translation>
    </message>
    <message>
        <source>Unavailable</source>
        <translation>不可用</translation>
    </message>
    <message>
        <source>Upload choking algorithm</source>
        <translation>上传连接策略</translation>
    </message>
    <message>
        <source>Upload rate based</source>
        <translation>基于上传速度</translation>
    </message>
    <message>
        <source>Upload slots behavior</source>
        <translation>上传窗口策略</translation>
    </message>
    <message>
        <source>UPnP lease duration [0: permanent lease]</source>
        <translation>UPnP 租期 [0：永久 ]</translation>
    </message>
    <message>
        <source>Use piece extent affinity</source>
        <translation>启用相连文件块下载模式</translation>
    </message>
    <message>
        <source>Validate HTTPS tracker certificates</source>
        <translation>验证 HTTPS tracker 证书</translation>
    </message>
    <message>
        <source>Value</source>
        <translation>值</translation>
    </message>
    <message>
        <source>Very low</source>
        <translation>极低</translation>
    </message>
    <message>
        <source>Watched Folder</source>
        <translation>监视文件夹</translation>
    </message>
    <message>
        <source>Write-through</source>
        <translation>连续写入</translation>
    </message>
</context>
<context>
    <name>RemoteRssDialog</name>
    <message>
        <source>Folder name:</source>
        <translation>文件夹名：</translation>
    </message>
    <message>
        <source>New folder...</source>
        <translation>新建文件夹...</translation>
    </message>
    <message>
        <source>New subscription...</source>
        <translation>新建订阅...</translation>
    </message>
    <message>
        <source>Remove</source>
        <translation>移除</translation>
    </message>
    <message>
        <source>Rename...</source>
        <translation>重命名...</translation>
    </message>
    <message>
        <source>RSS Downloader...</source>
        <translation>RSS 下载器...</translation>
    </message>
    <message>
        <source>Server default</source>
        <translation>服务器默认设置</translation>
    </message>
    <message>
        <source>URL:</source>
        <translation>网址：</translation>
    </message>
</context>
<context>
    <name>RemoteStatisticsDialog</name>
    <message>
        <source>All-time download:</source>
        <translation>总计下载：</translation>
    </message>
    <message>
        <source>All-time share ratio:</source>
        <translation>全局分享率：</translation>
    </message>
    <message>
        <source>All-time upload:</source>
        <translation>全局上传：</translation>
    </message>
    <message>
        <source>Average time in queue:</source>
        <translation>在队列的平均时间：</translation>
    </message>
    <message>
        <source>Cache statistics</source>
        <translation>缓存统计</translation>
    </message>
    <message>
        <source>Connected peers:</source>
        <translation>已连接的用户数：</translation>
    </message>
    <message>
        <source>Performance statistics</source>
        <translation>性能统计</translation>
    </message>
    <message>
        <source>Queued I/O jobs:</source>
        <translation>队列的 I/O 任务：</translation>
    </message>
    <message>
        <source>Queued tracker announces:</source>
        <translation>Queued tracker announces:</translation>
    </message>
    <message>
        <source>Read cache hits:</source>
        <translation>读缓存次数：</translation>
    </message>
    <message>
        <source>Read cache overload:</source>
        <translation>读取缓存超负荷：</translation>
    </message>
    <message>
        <source>Request latency:</source>
        <translation>请求延迟：</translation>
    </message>
    <message>
        <source>Session waste:</source>
        <translation>本次会话丢弃数据：</translation>
    </message>
    <message>
        <source>Statistics</source>
        <translation>统计</translation>
    </message>
    <message>
        <source>The time it takes from receiving a request from a peer until we&apos;re sending the response back on the socket</source>
        <translation>从接收到对等节点发来的请求到通过套接字发送回响应所花费的时间</translation>
    </message>
    <message>
        <source>Total buffer size:</source>
        <translation>总缓冲大小：</translation>
    </message>
    <message>
        <source>Total queued size:</source>
        <translation>总队列大小：</translation>
    </message>
    <message>
        <source>Tracker statistics</source>
        <translation>Tracker 统计数据</translation>
    </message>
    <message>
        <source>User statistics</source>
        <translation>用户统计</translation>
    </message>
    <message>
        <source>Write cache overload:</source>
        <translation>写入缓存超负荷：</translation>
    </message>
</context>
<context>
    <name>RemoteTorrentContentWidget</name>
    <message>
        <source>Do not download</source>
        <translation>不下载</translation>
    </message>
    <message>
        <source>Download Priority</source>
        <translation>下载优先级</translation>
    </message>
    <message>
        <source>High</source>
        <translation>高</translation>
    </message>
    <message>
        <source>Maximum</source>
        <translation>最高</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>名称</translation>
    </message>
    <message>
        <source>Normal</source>
        <translation>正常</translation>
    </message>
    <message>
        <source>Total Size</source>
        <translation>总大小</translation>
    </message>
    <message>
        <source>Mixed</source>
        <translation>混合</translation>
    </message>
</context>
<context>
    <name>RemoteTorrentCreatorDialog</name>
    <message>
        <source> KiB</source>
        <translation> KiB</translation>
    </message>
    <message>
        <source>[Drag and drop area]</source>
        <translation>[拖拽至此]</translation>
    </message>
    <message>
        <source>Align to piece boundary for files larger than:</source>
        <translation>当文件大于指定大小时对齐文件块边界：</translation>
    </message>
    <message>
        <source>Auto</source>
        <translation>自动</translation>
    </message>
    <message>
        <source>Calculate number of pieces:</source>
        <translation>计算分块数：</translation>
    </message>
    <message>
        <source>Comments:</source>
        <translation>注释：</translation>
    </message>
    <message>
        <source>Create Torrent</source>
        <translation>制作 Torrent</translation>
    </message>
    <message>
        <source>Disabled</source>
        <translation>已禁用</translation>
    </message>
    <message>
        <source>Fields</source>
        <translation>字段</translation>
    </message>
    <message>
        <source>Hybrid</source>
        <translation>混合</translation>
    </message>
    <message>
        <source>If checked, filenames starting with a period punctuation mark `.` will not be added to the created torrent.</source>
        <translation>如果勾选此项，以句点 `.` 开头的文件名将不会被添加到创建的 Torrent 中。</translation>
    </message>
    <message>
        <source>Ignore dotfiles</source>
        <translation>忽略点文件</translation>
    </message>
    <message>
        <source>Ignore share ratio limits for this torrent</source>
        <translation>忽略此 torrent 的分享率限制</translation>
    </message>
    <message>
        <source>Optimize alignment</source>
        <translation>优化对齐</translation>
    </message>
    <message>
        <source>Path:</source>
        <translation>路径：</translation>
    </message>
    <message>
        <source>Piece size:</source>
        <translation>分块大小：</translation>
    </message>
    <message>
        <source>Private torrent (Won&apos;t distribute on DHT network)</source>
        <translation>私有 torrent  (不会在 DHT 网络上分发)</translation>
    </message>
    <message>
        <source>Progress:</source>
        <translation>进度：</translation>
    </message>
    <message>
        <source>Select file</source>
        <translation>选择文件</translation>
    </message>
    <message>
        <source>Select file/folder to share</source>
        <translation>选择要共享的文件/文件夹</translation>
    </message>
    <message>
        <source>Select folder</source>
        <translation>选择文件夹</translation>
    </message>
    <message>
        <source>Settings</source>
        <translation>设置</translation>
    </message>
    <message>
        <source>Source:</source>
        <translation>源：</translation>
    </message>
    <message>
        <source>Start seeding immediately</source>
        <translation>完成后开始做种</translation>
    </message>
    <message>
        <source>Torrent Creator</source>
        <translation>制作 Torrent</translation>
    </message>
    <message>
        <source>Torrent format:</source>
        <translation>Torrent 格式：</translation>
    </message>
    <message>
        <source>Tracker URLs:</source>
        <translation>Tracker URL：</translation>
    </message>
    <message>
        <source>Web seed URLs:</source>
        <translation>Web 种子 URL：</translation>
    </message>
    <message>
        <source>You can separate tracker tiers / groups with an empty line.</source>
        <translation>你可以用一个空行分隔 Tracker 层级 / 组。</translation>
    </message>
    <message>
        <source>Close</source>
        <translation>关闭</translation>
    </message>
    <message>
        <source>Torrent files (*.torrent)</source>
        <translation>torrent 文件 (*.torrent)</translation>
    </message>
</context>
<context>
    <name>RemoteTrackerEntriesDialog</name>
    <message>
        <source>Edit trackers</source>
        <translation>编辑 tracker</translation>
    </message>
</context>
<context>
    <name>ServerPane</name>
    <message>
        <source>Automatic Torrent Management</source>
        <translation>自动 Torrent 管理</translation>
    </message>
    <message>
        <source>Category</source>
        <translation>分类</translation>
    </message>
    <message>
        <source>Download first and last pieces first</source>
        <translation>先下载首尾文件块</translation>
    </message>
    <message>
        <source>Download in sequential order</source>
        <translation>按顺序下载</translation>
    </message>
    <message>
        <source>Execution Log</source>
        <translation>执行日志</translation>
    </message>
    <message>
        <source>Manage content...</source>
        <translation>管理内容…</translation>
    </message>
    <message>
        <source>Open destination folder</source>
        <translation>打开目标文件夹</translation>
    </message>
    <message>
        <source>Remove</source>
        <translation>移除</translation>
    </message>
    <message>
        <source>Resize all non-hidden columns to the size of their contents</source>
        <translation>将所有非隐藏列的大小调整为其内容的大小</translation>
    </message>
    <message>
        <source>Resize columns</source>
        <translation>调整列大小</translation>
    </message>
    <message>
        <source>Super seeding mode</source>
        <translation>超级做种模式</translation>
    </message>
    <message>
        <source>Tags</source>
        <translation>标签</translation>
    </message>
    <message>
        <source>Transfers</source>
        <translation>传输</translation>
    </message>
    <message>
        <source>Add...</source>
        <translation>添加...</translation>
    </message>
    <message>
        <source>Copy</source>
        <translation>复制</translation>
    </message>
    <message>
        <source>Magnet link</source>
        <translation>磁力链接</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>名称</translation>
    </message>
    <message>
        <source>Rename...</source>
        <translation>重命名...</translation>
    </message>
    <message>
        <source>Reset</source>
        <translation>重置</translation>
    </message>
    <message>
        <source>RSS</source>
        <translation>RSS</translation>
    </message>
    <message>
        <source>Stop</source>
        <translation>停止</translation>
    </message>
</context>
<context>
    <name>SpeedLimitDialog</name>
    <message>
        <source> KiB/s</source>
        <translation> KiB/s</translation>
    </message>
    <message>
        <source>∞</source>
        <translation>∞</translation>
    </message>
    <message>
        <source>Alternative speed limits</source>
        <translation>备用速度限制</translation>
    </message>
    <message>
        <source>Download:</source>
        <translation>下载：</translation>
    </message>
    <message>
        <source>Global Speed Limits</source>
        <translation>全局速度限制</translation>
    </message>
    <message>
        <source>Speed limits</source>
        <translation>速度限制</translation>
    </message>
</context>
<context>
    <name>TorrentCategoryDialog</name>
    <message>
        <source>Default</source>
        <translation>默认</translation>
    </message>
    <message>
        <source>Name:</source>
        <translation>名称：</translation>
    </message>
    <message>
        <source>No</source>
        <translation>否</translation>
    </message>
    <message>
        <source>Path:</source>
        <translation>路径：</translation>
    </message>
    <message>
        <source>Save path for incomplete torrents:</source>
        <translation>保存不完整 Torrent 的路径：</translation>
    </message>
    <message>
        <source>Save path:</source>
        <translation>保存路径：</translation>
    </message>
    <message>
        <source>Torrent Category Properties</source>
        <translation>Torrent 分类属性</translation>
    </message>
    <message>
        <source>Torrent share limits</source>
        <translation>Torrent 分享限制</translation>
    </message>
    <message>
        <source>Use another path for incomplete torrents:</source>
        <translation>对不完整的 Torrent 使用另一个路径：</translation>
    </message>
    <message>
        <source>Yes</source>
        <translation>是</translation>
    </message>
</context>
<context>
    <name>TorrentContentLayoutDialog</name>
    <message>
        <source>Common path:</source>
        <translation>通用路径：</translation>
    </message>
    <message>
        <source>Manage Torrent Content</source>
        <translation>管理种子内容</translation>
    </message>
</context>
<context>
    <name>TorrentDetailsWidget</name>
    <message>
        <source>Add peers...</source>
        <translation>添加 peers 用户...</translation>
    </message>
    <message>
        <source>Add trackers...</source>
        <translation>添加 Tracker...</translation>
    </message>
    <message>
        <source>Add web seed:</source>
        <translation>新增 Web 种子：</translation>
    </message>
    <message>
        <source>Add web seed...</source>
        <translation>新增 Web 种子</translation>
    </message>
    <message>
        <source>Availability</source>
        <translation>可用性</translation>
    </message>
    <message>
        <source>Ban peer permanently</source>
        <translation>永久禁止用户</translation>
    </message>
    <message>
        <source>Batch rename...</source>
        <translation>批量重命名…</translation>
    </message>
    <message>
        <source>BT Protocol</source>
        <translation>BT 协议</translation>
    </message>
    <message>
        <source>By shown file order</source>
        <translation>按显示的文件顺序</translation>
    </message>
    <message>
        <source>Column visibility</source>
        <translation>显示列</translation>
    </message>
    <message>
        <source>Connection</source>
        <translation>连接</translation>
    </message>
    <message>
        <source>Copy IP:port</source>
        <translation>复制 IP:端口</translation>
    </message>
    <message>
        <source>Copy tracker URL</source>
        <translation>复制 tracker URL</translation>
    </message>
    <message>
        <source>Copy web seed URL</source>
        <translation>复制 Web 种子 URL</translation>
    </message>
    <message>
        <source>Country/Region</source>
        <translation>国家/地区</translation>
    </message>
    <message>
        <source>Do not download</source>
        <translation>不下载</translation>
    </message>
    <message>
        <source>Download Priority</source>
        <translation>下载优先级</translation>
    </message>
    <message>
        <source>Edit tracker URL...</source>
        <translation>编辑 tracker URL...</translation>
    </message>
    <message>
        <source>Edit web seed URL...</source>
        <translation>编辑 Web 种子 URL...</translation>
    </message>
    <message>
        <source>Filter files...</source>
        <translation>过滤文件...</translation>
    </message>
    <message>
        <source>Flags</source>
        <translation>标志</translation>
    </message>
    <message>
        <source>Force reannounce to all trackers</source>
        <translation>强制向所有 Tracker 重新汇报</translation>
    </message>
    <message>
        <source>Force reannounce to selected trackers</source>
        <translation>强制向选定的 Tracker 重新汇报</translation>
    </message>
    <message>
        <source>IP/Address</source>
        <translation>IP/地址</translation>
    </message>
    <message>
        <source>Leeches</source>
        <translation>下载</translation>
    </message>
    <message>
        <source>Message</source>
        <translation>消息</translation>
    </message>
    <message>
        <source>Min Announce</source>
        <translation>最小 Announce</translation>
    </message>
    <message>
        <source>Name</source>
        <translation>名称</translation>
    </message>
    <message>
        <source>New name:</source>
        <translation>新名称：</translation>
    </message>
    <message>
        <source>Next Announce</source>
        <translation>下一个 Announce</translation>
    </message>
    <message>
        <source>No</source>
        <translation>否</translation>
    </message>
    <message>
        <source>Peers</source>
        <translation>用户</translation>
    </message>
    <message>
        <source>Port</source>
        <translation>端口</translation>
    </message>
    <message>
        <source>Priority</source>
        <translation>优先级</translation>
    </message>
    <message>
        <source>Progress</source>
        <translation>进度</translation>
    </message>
    <message>
        <source>Remaining</source>
        <translation>剩余</translation>
    </message>
    <message>
        <source>Remove tracker</source>
        <translation>移除 tracker</translation>
    </message>
    <message>
        <source>Remove web seed</source>
        <translation>移除 Web 种子</translation>
    </message>
    <message>
        <source>Rename...</source>
        <translation>重命名...</translation>
    </message>
    <message>
        <source>Resize all non-hidden columns to the size of their contents</source>
        <translation>将所有非隐藏列的大小调整为其内容的大小</translation>
    </message>
    <message>
        <source>Resize columns</source>
        <translation>调整列大小</translation>
    </message>
    <message>
        <source>Save file(s) locally (experimental)...</source>
        <translation>将文件保存到本地（实验性）...</translation>
    </message>
    <message>
        <source>Seeds</source>
        <translation>种子</translation>
    </message>
    <message>
        <source>Status</source>
        <translation>状态</translation>
    </message>
    <message>
        <source>This web seed is already in the list.</source>
        <translation>该 Web 种子已在此列表中。</translation>
    </message>
    <message>
        <source>Tier</source>
        <translation>层级</translation>
    </message>
    <message>
        <source>Times Downloaded</source>
        <translation>下载次数</translation>
    </message>
    <message>
        <source>Total Size</source>
        <translation>总大小</translation>
    </message>
    <message>
        <source>Tracker editing</source>
        <translation>编辑 Tracker</translation>
    </message>
    <message>
        <source>Tracker URL:</source>
        <translation>Tracker URL：</translation>
    </message>
    <message>
        <source>URL/Announce Endpoint</source>
        <translation>URL/Announce 端点</translation>
    </message>
    <message>
        <source>Web seed editing</source>
        <translation>编辑 Web 种子</translation>
    </message>
    <message>
        <source>Web seed URL:</source>
        <translation>Web 种子 URL：</translation>
    </message>
    <message>
        <source>Yes</source>
        <translation>是</translation>
    </message>
    <message>
        <source>%1 x %2 (have %3)</source>
        <translation>%1 x %2 (已完成 %3)</translation>
    </message>
    <message>
        <source>Add trackers</source>
        <translation>添加 Tracker</translation>
    </message>
    <message>
        <source>Add web seed</source>
        <translation>新增 Web 种子</translation>
    </message>
    <message>
        <source>Available pieces</source>
        <translation>可用文件块</translation>
    </message>
    <message>
        <source>Client</source>
        <translation>客户端</translation>
    </message>
    <message>
        <source>Completed pieces</source>
        <translation>已完成的文件块</translation>
    </message>
    <message>
        <source>Contribution</source>
        <translation>贡献</translation>
    </message>
    <message>
        <source>Down Speed</source>
        <translation>下载速度</translation>
    </message>
    <message>
        <source>Downloaded</source>
        <translation>已下载</translation>
    </message>
    <message>
        <source>Files</source>
        <translation>文件</translation>
    </message>
    <message>
        <source>Missing pieces</source>
        <translation>缺失的文件块</translation>
    </message>
    <message>
        <source>Partial pieces</source>
        <translation>未完成的文件块</translation>
    </message>
    <message>
        <source>Peer ID Client</source>
        <translation>Peer ID 客户端</translation>
    </message>
    <message>
        <source>Plain text</source>
        <translation>纯文本</translation>
    </message>
    <message>
        <source>Regular expression</source>
        <translation>正则表达式</translation>
    </message>
    <message>
        <source>Relevance</source>
        <translation>文件关联</translation>
    </message>
    <message>
        <source>Unavailable pieces</source>
        <translation>不可用文件块</translation>
    </message>
    <message>
        <source>Up Speed</source>
        <translation>上传速度</translation>
    </message>
    <message>
        <source>Uploaded</source>
        <translation>已上传</translation>
    </message>
    <message>
        <source>Wildcards</source>
        <translation>通配符</translation>
    </message>
</context>
<context>
    <name>TorrentOptionsDialog</name>
    <message>
        <source> KiB/s</source>
        <translation> KiB/s</translation>
    </message>
    <message>
        <source>∞</source>
        <translation>∞</translation>
    </message>
    <message>
        <source>Automatic mode means that various torrent properties (e.g. save path) will be decided by the associated category</source>
        <translation>自动模式意味着各种 Torrent 属性（例如保存路径）将由相关的分类决定</translation>
    </message>
    <message>
        <source>Automatic Torrent Management</source>
        <translation>自动 Torrent 管理</translation>
    </message>
    <message>
        <source>Category:</source>
        <translation>分类：</translation>
    </message>
    <message>
        <source>Download first and last pieces first</source>
        <translation>先下载首尾文件块</translation>
    </message>
    <message>
        <source>Download in sequential order</source>
        <translation>按顺序下载</translation>
    </message>
    <message>
        <source>Download:</source>
        <translation>下载：</translation>
    </message>
    <message>
        <source>Save at</source>
        <translation>保存到</translation>
    </message>
    <message>
        <source>These will not exceed the global limits</source>
        <translation>这些将不会超过全局限制</translation>
    </message>
    <message>
        <source>Torrent Options</source>
        <translation>Torrent 选项</translation>
    </message>
    <message>
        <source>Torrent Share Limits</source>
        <translation>Torrent 分享率限制</translation>
    </message>
    <message>
        <source>Torrent Speed Limits</source>
        <translation>Torrent 速度限制</translation>
    </message>
    <message>
        <source>Upload:</source>
        <translation>上传：</translation>
    </message>
    <message>
        <source>Use another path for incomplete torrent</source>
        <translation>对不完整的 Torrent 使用另一个路径</translation>
    </message>
</context>
<context>
    <name>TorrentShareLimitsWidget</name>
    <message>
        <source> min</source>
        <translation> 分钟</translation>
    </message>
    <message>
        <source>Action when the limit is reached:</source>
        <translation>达到限制时采取的操作：</translation>
    </message>
    <message>
        <source>Inactive seeding time:</source>
        <translation>不活跃的做种时间：</translation>
    </message>
    <message>
        <source>Mode:</source>
        <translation>模式：</translation>
    </message>
    <message>
        <source>Ratio:</source>
        <translation>比率</translation>
    </message>
    <message>
        <source>Seeding time:</source>
        <translation>做种时间：</translation>
    </message>
</context>
<context>
    <name>TrackerEntriesDialog</name>
    <message>
        <source>Edit trackers</source>
        <translation>编辑 tracker</translation>
    </message>
    <message>
        <source>One tracker URL per line.

- You can split the trackers into groups by inserting blank lines.
- All trackers within the same group will belong to the same tier.
- The group on top will be tier 0, the next group tier 1 and so on.
- Below will show the common subset of trackers of the selected torrents.</source>
        <translation>每行一个 tracker URL.

- 您可以通过插入空行将 trackers 分成不同的组。
- 所有同一组的 trackers 归属于同一层级。
- 第一组会成为层级 0，下一组会成为层级 1，以此类推。
- 每组下面都会显示选中的 torrent 的 tracker 子集。</translation>
    </message>
</context>
<context>
    <name>TorrentModel</name>
    <message>
        <source>Name</source>
        <translation>名称</translation>
    </message>
    <message>
        <source>Size</source>
        <translation>选定大小</translation>
    </message>
    <message>
        <source>Progress</source>
        <translation>进度</translation>
    </message>
    <message>
        <source>Status</source>
        <translation>状态</translation>
    </message>
    <message>
        <source>Seeds</source>
        <translation>做种数</translation>
    </message>
    <message>
        <source>Peers</source>
        <translation>用户</translation>
    </message>
    <message>
        <source>Down Speed</source>
        <translation>下载速度</translation>
    </message>
    <message>
        <source>Up Speed</source>
        <translation>上传速度</translation>
    </message>
    <message>
        <source>ETA</source>
        <translation>剩余时间</translation>
    </message>
    <message>
        <source>Ratio</source>
        <translation>比率</translation>
    </message>
    <message>
        <source>Category</source>
        <translation>分类</translation>
    </message>
    <message>
        <source>Tags</source>
        <translation>标签</translation>
    </message>
    <message>
        <source>Availability</source>
        <translation>可用性</translation>
    </message>
    <message>
        <source>Added On</source>
        <translation>添加于</translation>
    </message>
    <message>
        <source>Completed On</source>
        <translation>完成于</translation>
    </message>
    <message>
        <source>Created On</source>
        <translation>创建于</translation>
    </message>
    <message>
        <source>Tracker</source>
        <translation>Tracker</translation>
    </message>
    <message>
        <source>Down Limit</source>
        <translation>下载限制</translation>
    </message>
    <message>
        <source>Up Limit</source>
        <translation>上传限制</translation>
    </message>
    <message>
        <source>Downloaded</source>
        <translation>已下载</translation>
    </message>
    <message>
        <source>Uploaded</source>
        <translation>已上传</translation>
    </message>
    <message>
        <source>Session Downloaded</source>
        <translation>会话已下载</translation>
    </message>
    <message>
        <source>Session Uploaded</source>
        <translation>会话已上传</translation>
    </message>
    <message>
        <source>Remaining</source>
        <translation>剩余</translation>
    </message>
    <message>
        <source>Time Active</source>
        <translation>有效时间</translation>
    </message>
    <message>
        <source>Save Path</source>
        <translation>保存路径</translation>
    </message>
    <message>
        <source>Incomplete Save Path</source>
        <translation>保存路径不完整</translation>
    </message>
    <message>
        <source>Completed</source>
        <translation>已完成</translation>
    </message>
    <message>
        <source>Ratio Limit</source>
        <translation>比率限制</translation>
    </message>
    <message>
        <source>Last Seen Complete</source>
        <translation>最后完整可见</translation>
    </message>
    <message>
        <source>Last Activity</source>
        <translation>最近活动</translation>
    </message>
    <message>
        <source>Total Size</source>
        <translation>总大小</translation>
    </message>
    <message>
        <source>Info Hash v1</source>
        <translation>信息哈希值 v1</translation>
    </message>
    <message>
        <source>Info Hash v2</source>
        <translation>信息哈希值 v2</translation>
    </message>
    <message>
        <source>Reannounce In</source>
        <translation>下次重新汇报</translation>
    </message>
    <message>
        <source>Private</source>
        <translation>私密</translation>
    </message>
    <message>
        <source>Popularity</source>
        <translation>流行度</translation>
    </message>
    <message>
        <source>Queue Position</source>
        <translation>队列位置</translation>
    </message>
    <message>
        <source>Downloading</source>
        <translation>下载</translation>
    </message>
    <message>
        <source>Downloading metadata</source>
        <translation>下载元数据</translation>
    </message>
    <message>
        <source>Forced downloading metadata</source>
        <translation>强制下载元数据</translation>
    </message>
    <message>
        <source>Allocating</source>
        <translation>正在分配空间</translation>
    </message>
    <message>
        <source>Queued for checking</source>
        <translation>排队等待校验</translation>
    </message>
    <message>
        <source>Forced downloading</source>
        <translation>强制下载</translation>
    </message>
    <message>
        <source>Stalled downloading</source>
        <translation>下载停滞</translation>
    </message>
    <message>
        <source>Seeding</source>
        <translation>做种</translation>
    </message>
    <message>
        <source>Forced seeding</source>
        <translation>强制做种</translation>
    </message>
    <message>
        <source>Paused</source>
        <translation>已暂停</translation>
    </message>
    <message>
        <source>Stopped</source>
        <translation>已停止</translation>
    </message>
    <message>
        <source>Queued</source>
        <translation>排队</translation>
    </message>
    <message>
        <source>Checking</source>
        <translation>校验</translation>
    </message>
    <message>
        <source>Moving</source>
        <translation>移动中</translation>
    </message>
    <message>
        <source>Errored</source>
        <translation>错误</translation>
    </message>
    <message>
        <source>Missing files</source>
        <translation>文件丢失</translation>
    </message>
    <message>
        <source>Yes</source>
        <translation>是</translation>
    </message>
    <message>
        <source>No</source>
        <translation>否</translation>
    </message>
    <message>
        <source>N/A</source>
        <translation>N/A</translation>
    </message>
</context>
<context>
    <name>QObject</name>
    <message>
        <source>%1d %2h</source>
        <translation>%1 天 %2 小时</translation>
    </message>
    <message>
        <source>%1h %2m</source>
        <translation>%1 小时 %2 分钟</translation>
    </message>
    <message>
        <source>%1m</source>
        <translation>%1 分钟</translation>
    </message>
    <message>
        <source>Browse the selected server&apos;s filesystem</source>
        <translation>浏览所选服务器的文件系统</translation>
    </message>
    <message>
        <source>Disabled for this torrent</source>
        <translation>对此 Torrent 禁用</translation>
    </message>
    <message>
        <source>Locally mounted NAS directory</source>
        <translation>本地挂载的 NAS 目录</translation>
    </message>
    <message>
        <source>N/A</source>
        <translation>N/A</translation>
    </message>
    <message>
        <source>No save path reported</source>
        <translation>服务器未报告保存路径</translation>
    </message>
    <message>
        <source>No saved password is available.</source>
        <translation>没有可用的已保存密码。</translation>
    </message>
    <message>
        <source>Not contacted yet</source>
        <translation>未联系</translation>
    </message>
    <message>
        <source>Not working</source>
        <translation>未工作</translation>
    </message>
    <message>
        <source>Remove torrent</source>
        <translation>删除 torrent</translation>
    </message>
    <message>
        <source>Remove torrent and content</source>
        <translation>删除 torrent 和内容</translation>
    </message>
    <message>
        <source>Tracker error</source>
        <translation>Tracker 错误</translation>
    </message>
    <message>
        <source>Unavailable</source>
        <translation>不可用</translation>
    </message>
    <message>
        <source>Unknown</source>
        <translation>未知</translation>
    </message>
    <message>
        <source>Unreachable</source>
        <translation>无法连接</translation>
    </message>
    <message>
        <source>Updating...</source>
        <translation>更新...</translation>
    </message>
    <message>
        <source>Working</source>
        <translation>工作</translation>
    </message>
</context>
<context>
    <name>Remote::RemoteSession</name>
    <message>
        <source>Add tags</source>
        <translation>添加标签</translation>
    </message>
    <message>
        <source>Add torrent links</source>
        <translation>添加 torrent 链接</translation>
    </message>
    <message>
        <source>Automatic Torrent Management</source>
        <translation>自动 Torrent 管理</translation>
    </message>
    <message>
        <source>Download first and last pieces first</source>
        <translation>先下载首尾文件块</translation>
    </message>
    <message>
        <source>Download in sequential order</source>
        <translation>按顺序下载</translation>
    </message>
    <message>
        <source>Export .torrent</source>
        <translation>导出 .torrent</translation>
    </message>
    <message>
        <source>Export RSS rules</source>
        <translation>导出 RSS 规则</translation>
    </message>
    <message>
        <source>Force start torrents</source>
        <translation>强制开始 Torrent</translation>
    </message>
    <message>
        <source>Import RSS rules</source>
        <translation>导入 RSS 规则</translation>
    </message>
    <message>
        <source>Send test email</source>
        <translation>发送测试邮件</translation>
    </message>
    <message>
        <source>Set file priorities</source>
        <translation>设置文件优先级</translation>
    </message>
    <message>
        <source>Start torrents</source>
        <translation>启动 torrent</translation>
    </message>
    <message>
        <source>Stop torrents</source>
        <translation>停止 torrent</translation>
    </message>
    <message>
        <source>Super seeding mode</source>
        <translation>超级做种模式</translation>
    </message>
</context>
<context>
    <name>RemoteFileDialog</name>
    <message>
        <source>Name</source>
        <translation>名称</translation>
    </message>
    <message>
        <source>Select file</source>
        <translation>选择文件</translation>
    </message>
    <message>
        <source>Select folder</source>
        <translation>选择文件夹</translation>
    </message>
</context>
<context>
    <name>RemoteSession</name>
    <message>
        <source>Add to top of queue</source>
        <translation>添加到队列顶部</translation>
    </message>
    <message>
        <source>Automatic Torrent Management</source>
        <translation>自动 Torrent 管理</translation>
    </message>
    <message>
        <source>Seed mode</source>
        <translation>种子模式</translation>
    </message>
    <message>
        <source>Tags</source>
        <translation>标签</translation>
    </message>
</context>
<context>
    <name>RemoteSpeedLimitsDialog</name>
    <message>
        <source>Unavailable</source>
        <translation>不可用</translation>
    </message>
</context>
<context>
    <name>RemoteTorrentOptionsDialog</name>
    <message>
        <source>Invalid remote location</source>
        <translation>远程位置无效</translation>
    </message>
    <message>
        <source>Unavailable</source>
        <translation>不可用</translation>
    </message>
</context>
</TS>

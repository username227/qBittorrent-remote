<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<!-- Experimental; upstream qBittorrent translations (GPL-3.0-or-later), commit f3cfbccd42dc07e7aa174b525f6d6dfd2d0595a0, src/lang/qbittorrent_zh_CN.ts. Remote-specific additions are AI-assisted; completion batch uses Meta M2M-100 (MIT), model facebook/m2m100_418M@55c2e61bbf05dfb8d7abccdc3fae6fc8512fd636. Not human-reviewed. -->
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
            <source>Save as .torrent file...</source>
            <translation>保存为 .torrent 文件...</translation>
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
            <source>Don't create subfolder</source>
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
            <source>When checked, the .torrent file will not be deleted regardless of the settings at the "Download" page of the Options dialog</source>
            <translation>勾选后，无论选项对话框的“下载”页面如何设置，均不会删除 .torrent 文件。</translation>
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
        <name>CompletionNotifier</name>
        <message>
            <source>Torrent download completed — %1</source>
            <translation>托伦特下载完成 - %1</translation>
        </message>
        <message numerus="yes">
            <source>%n torrent(s) completed — %1</source>
            <translation>
                <numerusform>%n 个 torrent 已完成 — %1</numerusform>
            </translation>
        </message>
        <message numerus="yes">
            <source>
…and %n more</source>
            <translation>
                <numerusform>
…以及其他 %n 个</numerusform>
            </translation>
        </message>
        <message>
            <source>Torrent added — %1</source>
            <translation>添加 Torrent — %1</translation>
        </message>
        <message numerus="yes">
            <source>%n torrent(s) added — %1</source>
            <translation>
                <numerusform>已添加 %n 个 torrent — %1</numerusform>
            </translation>
        </message>
        <message>
            <source>qBittorrent Remote</source>
            <translation>qBittorrent Remote</translation>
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
            <source>http://server:8080 or https://server:8080</source>
            <translation>http://server:8080 或 https://server:8080</translation>
        </message>
        <message>
            <source>Password:</source>
            <translation>密码：</translation>
        </message>
        <message>
            <source>Passwords are never stored in profile settings. When Remember password is selected, the operating system's protected credential store is used. A blank password is allowed for servers configured for passwordless access. HTTPS certificate trust remains separate.</source>
            <translation>密码绝不会保存在配置设置中。选择“记住密码”后，将使用操作系统受保护的凭据存储。配置为无密码访问的服务器允许使用空密码。HTTPS 证书信任独立管理。</translation>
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
            <source>Remove the saved server "%1"?</source>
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
        <name>CredentialVault</name>
        <message>
            <source>Invalid saved server profile.</source>
            <translation>Invalid 保存服务器个人资料。</translation>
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
            <source>%1 (%2)</source>
            <translation>%1 (%2)</translation>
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
            <source>Remove torrents</source>
            <translation>取消 torrents</translation>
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
            <source>Select All to show every torrent. Directory counts and filtering match only their exact save paths unless Include subfolders is enabled in the right-click menu.</source>
            <translation>选择“全部”以显示所有种子。目录计数及筛选仅匹配确切的保存路径，除非在右键菜单中启用“包含子文件夹”。</translation>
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
        <message>
            <source>Downloading</source>
            <translation>正在下载</translation>
        </message>
        <message>
            <source>Seeding</source>
            <translation>正在做种</translation>
        </message>
        <message>
            <source>Completed</source>
            <translation>已完成</translation>
        </message>
        <message>
            <source>Running</source>
            <translation>运行中</translation>
        </message>
        <message>
            <source>Stopped</source>
            <translation>已停止</translation>
        </message>
        <message>
            <source>Active</source>
            <translation>活动</translation>
        </message>
        <message>
            <source>Inactive</source>
            <translation>非活动</translation>
        </message>
        <message>
            <source>Stalled</source>
            <translation>停滞</translation>
        </message>
        <message>
            <source>Stalled Uploading</source>
            <translation>上传停滞</translation>
        </message>
        <message>
            <source>Stalled Downloading</source>
            <translation>下载停滞</translation>
        </message>
        <message>
            <source>Checking</source>
            <translation>正在校验</translation>
        </message>
        <message>
            <source>Moving</source>
            <translation>正在移动</translation>
        </message>
        <message>
            <source>Errored</source>
            <translation>出错</translation>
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
            <translation> （已断开连接）</translation>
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
            <source>qBittorrent Remote</source>
            <translation>qBittorrent Remote</translation>
        </message>
        <message>
            <source>Last external addresses reported by the selected server, not this computer.</source>
            <translation>最后的外部地址由选择的服务器报告,而不是这个计算机。</translation>
        </message>
        <message>
            <source>DHT: —</source>
            <translation>DHT: —</translation>
        </message>
        <message>
            <source>DHT nodes reported by the selected server.</source>
            <translation>DHT 节点由所选择的服务器报告。</translation>
        </message>
        <message>
            <source>Torrents: —</source>
            <translation>多伦多: -</translation>
        </message>
        <message>
            <source>Torrents visible after all filters / total on the selected server</source>
            <translation>所有过滤器 / 总在所选择的服务器后可见的托伦特</translation>
        </message>
        <message>
            <source>D: —</source>
            <translation>D: —</translation>
        </message>
        <message>
            <source>U: —</source>
            <translation>U: —</translation>
        </message>
        <message>
            <source>Free: —</source>
            <translation>可用空间：—</translation>
        </message>
        <message>
            <source>Free space on the selected server's default save drive, not this computer.</source>
            <translation>所选服务器默认保存磁盘的可用空间，而非本计算机的可用空间。</translation>
        </message>
        <message>
            <source>%1 Preferences...</source>
            <translation>%1 偏好</translation>
        </message>
        <message>
            <source>Check for Updates...</source>
            <translation>查看更新...</translation>
        </message>
        <message>
            <source>Install qBittorrent Remote with its Windows installer before using integrated updates.</source>
            <translation>安装 qBittorrent Remote 与其 Windows 安装器之前使用集成更新。</translation>
        </message>
        <message>
            <source>Another operation is pending. Finish it before installing an update.</source>
            <translation>另一个操作正在等待,在安装更新之前完成。</translation>
        </message>
        <message>
            <source>&lt;h2&gt;qBittorrent Remote&lt;/h2&gt;&lt;p&gt;Version %1&lt;/p&gt;&lt;p&gt;A native Qt desktop client for remote qBittorrent servers.&lt;/p&gt;&lt;p&gt;Built with Qt %2 (runtime %3).&lt;/p&gt;&lt;p&gt;Licensed under GPL-3.0-or-later. Based on the upstream qBittorrent interface; original copyright and license terms are retained.&lt;/p&gt;&lt;p&gt;&lt;a href='https://github.com/username227/qBittorrent-remote'&gt;Project repository&lt;/a&gt; · &lt;a href='https://github.com/username227/qBittorrent-remote/blob/master/LICENSE'&gt;License&lt;/a&gt;&lt;br&gt;&lt;a href='https://www.qbittorrent.org/'&gt;Upstream qBittorrent&lt;/a&gt; · &lt;a href='https://wiki.qbittorrent.org/'&gt;Upstream documentation&lt;/a&gt;&lt;/p&gt;</source>
            <translation>&lt;h2&gt;qBittorrent Remote&lt;/h2&gt;&lt;p&gt;版本 %1&lt;/p&gt;&lt;p&gt;原住民 Qt 桌面客户端远程 qBittorrent 服务器&lt;/p&gt;&lt;p&gt;由 Qt 构建 %2 (重定向) %3).&lt;/p&gt;&lt;p&gt;根据 GPL 3.0 或更晚的许可。 qBittorrent 接口;原始版权和许可条款保留。&lt;/p&gt;&lt;p&gt;&lt;a href='https://github.com/username227/qBittorrent-remote'&gt;项目备份&lt;/a&gt; · &lt;a href='https://github.com/username227/qBittorrent-remote/blob/master/LICENSE'&gt;许可证&lt;/a&gt;&lt;br&gt;&lt;a href='https://www.qbittorrent.org/'&gt;升流 qBittorrent&lt;/a&gt; · &lt;a href='https://wiki.qbittorrent.org/'&gt;Upstream 文档&lt;/a&gt;&lt;/p&gt;</translation>
        </message>
        <message>
            <source>This torrent is already present on %1. Trackers cannot be merged because it is a private torrent.</source>
            <translation>这个 torrent 已经存在于 %1. 跟踪器不能合并,因为它是一个私人 torrent。</translation>
        </message>
        <message>
            <source>This torrent is already present on %1, but its private status is not available. Trackers were not merged.</source>
            <translation>此种子已存在于 %1，但无法确定它是否为私有种子。未合并 Tracker。</translation>
        </message>
        <message>
            <source>This torrent is already present on %1. No trackers were provided to merge.</source>
            <translation>这个 torrent 已经存在于 %1. 没有跟踪器提供合并。</translation>
        </message>
        <message>
            <source>This torrent is already present on %1. Do you want to merge its trackers?</source>
            <translation>这个 torrent 已经存在于 %1. 你想合并其跟踪器吗?</translation>
        </message>
        <message>
            <source>Tracker URLs from the new torrent will be added to the existing torrent on this server. The torrent will not be added again.</source>
            <translation>新种子的 Tracker URL 将添加到此服务器上的现有种子中。不会重复添加种子。</translation>
        </message>
        <message>
            <source>Download from URLs — %1</source>
            <translation>从URL下载 — %1</translation>
        </message>
        <message>
            <source>The selected server disconnected before the torrent could be submitted. Nothing was added.</source>
            <translation>所选服务器在提交种子前断开连接。未添加任何种子。</translation>
        </message>
        <message>
            <source>Change file priorities in the existing torrent's Content tab. Nothing was added.</source>
            <translation>在现有 torrent 的内容选项卡中更改文件优先事项 没有添加任何内容。</translation>
        </message>
        <message>
            <source>Cannot open torrent file</source>
            <translation>无法打开 torrent 文件</translation>
        </message>
        <message>
            <source>Cannot read %1: %2</source>
            <translation>無法閱讀 %1: %2</translation>
        </message>
        <message>
            <source>%1 is empty, exceeds 32 MiB, or exceeds the 128 MiB batch limit.</source>
            <translation>%1 是空的,超过 32 MiB,或超过 128 MiB 集限。</translation>
        </message>
        <message>
            <source>Cannot read torrent file</source>
            <translation>无法读取 torrent 文件</translation>
        </message>
        <message>
            <source>Could not read all the metadata in %1.</source>
            <translation>无法在 %1 中阅读所有代码。</translation>
        </message>
        <message>
            <source>Too many torrent files</source>
            <translation>太多的托伦特文件</translation>
        </message>
        <message>
            <source>Select no more than 256 .torrent files at once.</source>
            <translation>选择不超过 256 .torrent 文件一次。</translation>
        </message>
        <message>
            <source>%1 original .torrent file(s) retained because they changed or could not be deleted.</source>
            <translation>%1 原始 .torrent 文件(s)保留,因为它们改变或无法删除。</translation>
        </message>
        <message>
            <source>The selected server disconnected before the torrents could be submitted. Nothing was added.</source>
            <translation>所选服务器在提交这些种子前断开连接。未添加任何种子。</translation>
        </message>
        <message>
            <source>%1 could not be decoded: %2. No files were uploaded.</source>
            <translation>%1 无法解码: %2. 没有上传文件。</translation>
        </message>
        <message>
            <source>%1 torrent(s) already exist on %2 or are duplicates in this batch. They will not be uploaded or have trackers modified.</source>
            <translation>%1 个种子已存在于 %2 或在本批次中重复。不会上传这些种子，也不会修改其 Tracker。</translation>
        </message>
        <message>
            <source>

Uploading the remaining %1 torrent(s).</source>
            <translation>

下载剩余的 %1 torrent(s)。</translation>
        </message>
        <message>
            <source>Cannot save changed connection</source>
            <translation>无法保存更改的连接</translation>
        </message>
        <message>
            <source>The new connection was verified, but the local profile could not be updated. Use Reconnect to enter the new settings.</source>
            <translation>新连接已通过验证，但无法更新本地配置。请使用“重新连接”输入新设置。</translation>
        </message>
        <message>
            <source>Cannot save certificate trust</source>
            <translation>不能保存信任证书</translation>
        </message>
        <message>
            <source>The new profile was saved, but certificate trust could not be saved. Use Reconnect and verify the certificate again.</source>
            <translation>新配置已保存，但无法保存证书信任设置。请重新连接并再次验证证书。</translation>
        </message>
        <message>
            <source>Set Location</source>
            <translation>设置位置</translation>
        </message>
        <message>
            <source>New save path on %1:</source>
            <translation>在 %1 上的新保存路径:</translation>
        </message>
        <message>
            <source>Enter an absolute path on the remote server (for example /share/Downloads), or use remote or mapped local browsing.</source>
            <translation>在远程服务器上输入绝对路径(例如 /share/Downloads),或者使用远程或地图的本地浏览。</translation>
        </message>
        <message>
            <source>qBittorrent will move the selected torrents' data on the remote server. The destination must be writable on that server.</source>
            <translation>qBittorrent 将在远程服务器上移动所选种子的数据。该服务器必须具有目标位置的写入权限。</translation>
        </message>
        <message>
            <source>Enter a non-root absolute server path on %1, or browse a mapped local NAS folder.</source>
            <translation>在 %1 上输入非根绝对服务器路径,或浏览地图的本地NAS文件夹。</translation>
        </message>
        <message>
            <source>No accessible local mapped folder was found for:
%1

Check the mounted NAS share and its mapping under Preferences → Servers. The remote torrent location was not changed.</source>
            <translation>没有可用的地点地图文件夹被发现为:
%1

在偏好 → 服务器中查看安装的 NAS 份额及其地图,远程托伦特位置没有改变。</translation>
        </message>
        <message>
            <source>The server has not reported its session pause state.</source>
            <translation>服务器没有报告其会议休息状态。</translation>
        </message>
        <message>
            <source>Torrents: %1 / %2</source>
            <translation>标签: %1 / %2</translation>
        </message>
        <message>
            <source>Not connected to %1: %2</source>
            <translation>未连接到 %1: %2</translation>
        </message>
        <message>
            <source>BitTorrent connectivity has not been reported by the selected server.</source>
            <translation>BitTorrent 连接已未被选择的服务器报告。</translation>
        </message>
        <message>
            <source>&lt;b&gt;Connection Status:&lt;/b&gt;&lt;br&gt;%1</source>
            <translation>&lt;b&gt;连接状态:&lt;/b&gt;&lt;br&gt;%1</translation>
        </message>
        <message>
            <source>Alternative speed limit mode is unavailable from the selected server.</source>
            <translation>替代速度限制模式不适用于所选择的服务器。</translation>
        </message>
        <message>
            <source>The queued torrent's server disconnected before the Add Torrent dialog could open. Nothing was added.</source>
            <translation>排队种子所在的服务器在添加种子对话框打开前断开连接。未添加任何种子。</translation>
        </message>
        <message>
            <source>Torrent opening is waiting for a server connection.</source>
            <translation>Torrent 正在等待服务器连接。</translation>
        </message>
        <message>
            <source>D: %1</source>
            <translation>D: %1</translation>
        </message>
        <message>
            <source>U: %1</source>
            <translation>U: %1</translation>
        </message>
        <message>
            <source>Free: %1</source>
            <translation>可用空间：%1</translation>
        </message>
        <message>
            <source>Current transfer speed: %1
Rate limit: %2
Session transferred: %3</source>
            <translation>现行传输速度:%1
速度限制: %2
會議轉移: %3</translation>
        </message>
        <message>
            <source>External IP: %1</source>
            <translation>外部 IP: %1</translation>
        </message>
        <message>
            <source>Remove torrents</source>
            <translation>取消 torrents</translation>
        </message>
        <message>
            <source>Remove %1 selected torrent(s) from %2?</source>
            <translation>删除 %1 选择的 torrent(s) 从 %2?</translation>
        </message>
        <message>
            <source>Review whether to remove the downloaded files on the selected server before confirming.</source>
            <translation>检查是否要删除下载的文件在选择的服务器之前确认。</translation>
        </message>
        <message>
            <source>Also delete downloaded files from the REMOTE server</source>
            <translation>从 REMOTE 服务器中删除下载的文件</translation>
        </message>
        <message>
            <source>%1 selected file(s) are incomplete and cannot be retrieved. Save the %2 completed file(s)?</source>
            <translation>选中的 %1 个文件尚未下载完成，无法获取。是否保存已完成的 %2 个文件？</translation>
        </message>
        <message>
            <source>%1: unsafe or duplicate destination</source>
            <translation>%1:不安全或双重目的地</translation>
        </message>
        <message>
            <source>A file already exists at:
%1
Replace it after the new file has been fully downloaded?</source>
            <translation>一个文件已经存在于:
%1
在新文件已完全下载后取代它?</translation>
        </message>
        <message>
            <source>Replace</source>
            <translation>替代</translation>
        </message>
        <message>
            <source>Skip</source>
            <translation>滑雪</translation>
        </message>
        <message>
            <source>%1: existing file skipped</source>
            <translation>%1:现有文件转换</translation>
        </message>
        <message>
            <source>Force recheck of %1 selected torrent(s) on this server?</source>
            <translation>%1 在此服务器上选择的 torrent(s)的强制撤销?</translation>
        </message>
        <message>
            <source>Could not save exported torrent: %1</source>
            <translation>不能保存出口的托伦特:%1</translation>
        </message>
        <message>
            <source>Category unavailable</source>
            <translation>分类不适用</translation>
        </message>
        <message>
            <source>The server has not supplied this category's save path.</source>
            <translation>服务器没有提供此类别的存储路径。</translation>
        </message>
        <message>
            <source>Change category save path</source>
            <translation>改变类别 拯救路径</translation>
        </message>
        <message>
            <source>Automatically managed torrents may be relocated or switched to Manual Mode on the server. Continue?</source>
            <translation>自动管理的种子可能在服务器上被移动或切换至手动模式。是否继续？</translation>
        </message>
        <message>
            <source>Category changed</source>
            <translation>分类变更</translation>
        </message>
        <message>
            <source>The server updated this category while the dialog was open. Reopen it to avoid overwriting current paths.</source>
            <translation>服务器更新了这个类别,而对话是开放的,重新打开它,以避免过度写现行路径。</translation>
        </message>
        <message>
            <source>Tag name:</source>
            <translation>标签名:</translation>
        </message>
        <message>
            <source>Tag names cannot contain commas or line breaks.</source>
            <translation>标签名称不能包含 commas 或行断。</translation>
        </message>
        <message>
            <source>Membership unavailable</source>
            <translation>加入不可用</translation>
        </message>
        <message>
            <source>The server has not supplied all torrent memberships.</source>
            <translation>服务器没有提供所有 torrent 会员资格。</translation>
        </message>
        <message>
            <source>Remove this category and its subcategories? Existing torrents may change category or location on the server.</source>
            <translation>删除此类别及其子类别? 现有 torrents 可能会在服务器上更改类别或位置。</translation>
        </message>
        <message>
            <source>Are you sure you want to remove tracker "%1" from all torrents on %2?</source>
            <translation>您是否确定您希望从 %2 的所有转换器中删除“%1”跟踪器?</translation>
        </message>
        <message>
            <source>The server has not supplied the tracker memberships needed for safe removal.</source>
            <translation>服务器没有提供安全删除所需的跟踪器会员资格。</translation>
        </message>
        <message>
            <source>Remove all tags from %1 selected torrent(s) on this server? Global tag definitions will be kept.</source>
            <translation>是否移除此服务器上所选 %1 个种子的所有标签？全局标签定义将保留。</translation>
        </message>
        <message>
            <source>Enable Automatic Torrent Management?</source>
            <translation>是否启用自动种子管理？</translation>
        </message>
        <message>
            <source>qBittorrent may move downloaded files for %1 selected torrent(s) on server %2.</source>
            <translation>qBittorrent 可在 %2 服务器上移动下载的 %1 所选择的 torrent(s) 文件。</translation>
        </message>
        <message>
            <source>The remote server controls where files are stored, including category-based paths and its Saving Management settings. Enabling this option may relocate existing data.</source>
            <translation>远程服务器控制文件的保存位置，包括分类路径和保存管理设置。启用此选项可能会移动现有数据。</translation>
        </message>
        <message>
            <source>Server Certificate Changed</source>
            <translation>服务器证书变更</translation>
        </message>
        <message>
            <source>Certificate Identity Mismatch</source>
            <translation>证书身份不匹配</translation>
        </message>
        <message>
            <source>Saved</source>
            <translation>拯救</translation>
        </message>
        <message>
            <source>Quit qBittorrent Remote?</source>
            <translation>qBittorrent Remote 是什么意思?</translation>
        </message>
        <message>
            <source>Close qBittorrent Remote? Remote server torrents will continue running.</source>
            <translation>接近 qBittorrent Remote? 远程服务器 torrents 将继续运行。</translation>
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
            <source>The saved server presents a different HTTPS certificate.</source>
            <translation>保存的服务器提供不同的 HTTPS 证书。</translation>
        </message>
        <message>
            <source>This server's HTTPS certificate is not trusted by the system.</source>
            <translation>该服务器的 HTTPS 证书不受系统的信任。</translation>
        </message>
        <message>
            <source>The certificate does not match the server address you entered. This can happen with a default NAS certificate, but can also indicate that you are connecting to the wrong server.</source>
            <translation>该证书不符合您输入的服务器地址. 这可能发生在默认 NAS 证书中,但也可能表明您正在连接到错误的服务器。</translation>
        </message>
        <message>
            <source>Server: %1
Subject: %2
Issuer: %3
Valid from: %4
Valid until: %5

Presented SHA-256 fingerprint:
%6</source>
            <translation>服务器:%1
主題:%2
源:%3
已有效: %4
有效至: %5

SHA-256 指纹:
%6</translation>
        </message>
        <message>
            <source>

Previously trusted SHA-256 fingerprint:
%1</source>
            <translation>

SHA-256 指纹:
%1</translation>
        </message>
        <message>
            <source>

Verification issues:
%1</source>
            <translation>

验证问题:
%1</translation>
        </message>
        <message>
            <source>

Only approve if you've verified this fingerprint against the certificate installed on your server. Trust applies only to this exact certificate and saved server address.</source>
            <translation>

仅批准,如果您已验证了此指纹对您的服务器上安装的证书。</translation>
        </message>
        <message>
            <source>Reject</source>
            <translation>拒绝</translation>
        </message>
        <message>
            <source>Cannot Save Certificate Trust</source>
            <translation>无法保存证书信任</translation>
        </message>
        <message>
            <source>Certificate trust could not be saved. Connection remains blocked.</source>
            <translation>证书信任无法保存,连接仍然被阻止。</translation>
        </message>
        <message>
            <source>Original .torrent files retained: server addition was not fully confirmed.</source>
            <translation>原始 .torrent 文件保留:服务器添加未完全确认。</translation>
        </message>
        <message>
            <source>Remote torrent operation outcome uncertain</source>
            <translation>远程托伦特操作结果不确定</translation>
        </message>
        <message>
            <source>%1 on %2: %3</source>
            <translation>%1 在 %2 上: %3</translation>
        </message>
        <message>
            <source>Remote torrent operation failed</source>
            <translation>远程托伦特运营失败</translation>
        </message>
        <message>
            <source>%1 on %2 failed: %3</source>
            <translation>%1 在 %2 失败: %3</translation>
        </message>
        <message>
            <source>%1: %2 file(s) saved; %3 not saved.</source>
            <translation>%1: %2 文件(s)保存; %3 未保存。</translation>
        </message>
        <message>
            <source>The original torrent or server connection is no longer available.</source>
            <translation>原始托伦特或服务器连接不再可用。</translation>
        </message>
        <message>
            <source>%1: destination is no longer safe</source>
            <translation>%1:目的地不再安全</translation>
        </message>
        <message>
            <source>Replace the existing file after a successful retry?
%1</source>
            <translation>成功退休后更换现有文件吗?
%1</translation>
        </message>
        <message>
            <source>Remote file retrieval — %1</source>
            <translation>远程文件回收 — %1</translation>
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
            <source>%1h %2m %3s</source>
            <translation>%1h %2m %3s</translation>
        </message>
        <message>
            <source>%1 / %2 • %3 saved, %4 pending • Average %5 • ETA %6</source>
            <translation>%1 / %2 • %3 保存, %4 延伸 • 平均 %5 • ETA %6</translation>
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
            <source>L&amp;ock qBittorrent Remote</source>
            <translation>關閉 qBittorrent Remote (&amp;O)</translation>
        </message>
        <message>
            <source>&amp;Lock now</source>
            <translation>现在锁 (&amp;L)</translation>
        </message>
        <message>
            <source>Clear UI lock password</source>
            <translation>清晰的UI锁密码</translation>
        </message>
        <message>
            <source>Enter the current interface lock password to remove it.</source>
            <translation>输入当前的界面锁密码以删除它。</translation>
        </message>
        <message>
            <source>Choose a password for the local desktop interface. It is independent of server credentials. Keep it somewhere safe.</source>
            <translation>选择一个密码为本地桌面接口. 它是独立的服务器认证. 保持它在某个地方安全。</translation>
        </message>
        <message>
            <source>Current password:</source>
            <translation>现行密码:</translation>
        </message>
        <message>
            <source>New password:</source>
            <translation>新密码:</translation>
        </message>
        <message>
            <source>Confirm password:</source>
            <translation>确认密码:</translation>
        </message>
        <message>
            <source>Incorrect current password.</source>
            <translation>当前密码不正确。</translation>
        </message>
        <message>
            <source>Enter a nonempty password and matching confirmation.</source>
            <translation>输入一个不合格的密码和匹配确认。</translation>
        </message>
        <message>
            <source>The password change could not be saved.</source>
            <translation>密码更改无法保存。</translation>
        </message>
        <message>
            <source>Lock interface</source>
            <translation>锁界面</translation>
        </message>
        <message>
            <source>Close open dialogs and finish the current interactive operation before locking.</source>
            <translation>关闭开放对话,并在关闭之前完成当前的互动操作。</translation>
        </message>
        <message>
            <source>The stored password verifier is invalid. The interface was not locked.</source>
            <translation>存储的密码验证器是无效的,接口未被锁定。</translation>
        </message>
        <message>
            <source>The lock state could not be saved.</source>
            <translation>封锁状态无法挽救。</translation>
        </message>
        <message>
            <source>qBittorrent Remote — Locked</source>
            <translation>qBittorrent Remote - 锁定</translation>
        </message>
        <message>
            <source>Enter the local interface password to unlock.
Remote torrents continue running.</source>
            <translation>输入本地接口密码以解锁。
远程涡轮机继续运行。</translation>
        </message>
        <message>
            <source>Interface lock password</source>
            <translation>接口锁密码</translation>
        </message>
        <message>
            <source>Unlock</source>
            <translation>解锁</translation>
        </message>
        <message>
            <source>Quit</source>
            <translation>退出</translation>
        </message>
        <message>
            <source>The stored password verifier is invalid. The interface remains locked.</source>
            <translation>存储的密码验证器是无效的,接口仍然锁定。</translation>
        </message>
        <message>
            <source>Incorrect password.</source>
            <translation>密码不正确。</translation>
        </message>
        <message>
            <source>The unlocked state could not be saved. The interface remains locked.</source>
            <translation>解锁状态无法保存,接口仍然锁定。</translation>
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
            <source>Received</source>
            <translation>接收</translation>
        </message>
        <message>
            <source>Size</source>
            <translation>尺寸</translation>
        </message>
        <message>
            <source>Hide this window and continue downloading. Reopen it from View &gt; File Transfers.</source>
            <translation>隐藏此窗口并继续下载. 在 View &gt; File Transfers 中重新打开。</translation>
        </message>
        <message>
            <source>%1 — Transfer %2 (%3 file(s))</source>
            <translation>%1 — 传输 %2 (%3 文件(s))</translation>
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
        <name>MappedContentTreeWidget</name>
        <message>
            <source>Cannot open content</source>
            <translation>不能打开内容</translation>
        </message>
        <message>
            <source>The mapped local file or folder could not be opened.</source>
            <translation>地图文件或文件夹无法打开。</translation>
        </message>
        <message>
            <source>Select one accessible file or folder using this server's local path mappings.</source>
            <translation>选择一个可访问的文件或文件夹,使用该服务器的本地路径地图。</translation>
        </message>
        <message>
            <source>Open</source>
            <translation>打开</translation>
        </message>
        <message>
            <source>Preview incomplete file</source>
            <translation>预览不完整的文件</translation>
        </message>
        <message>
            <source>Preview a partially downloaded audio or video file at its actual mapped storage location. Requires an associated local application.</source>
            <translation>在其实际地图存储位置预览部分下载的音频或视频文件,需要相关的本地应用程序。</translation>
        </message>
        <message>
            <source>Open containing folder</source>
            <translation>打开包含文件夹</translation>
        </message>
        <message>
            <source>Copy local path</source>
            <translation>复制本地路线</translation>
        </message>
    </context>
    <context>
        <name>NativeSpeedGraph</name>
        <message>
            <source>Download: %1     Upload: %2</source>
            <translation>下载: %1 下载: %2</translation>
        </message>
    </context>
    <context>
        <name>OptionsDialog</name>
        <message>
            <source> KiB</source>
            <translation> KiB</translation>
        </message>
        <message>
            <source> KiB/s</source>
            <translation> KiB/s</translation>
        </message>
        <message>
            <source> min</source>
            <extracomment>minutes</extracomment>
            <translation> 分钟</translation>
        </message>
        <message>
            <source> sec</source>
            <extracomment>seconds</extracomment>
            <translation> 秒</translation>
        </message>
        <message>
            <source>(&lt;a href="https://github.com/qbittorrent/qBittorrent/wiki/Anonymous-Mode"&gt;More information&lt;/a&gt;)</source>
            <translation>(&lt;a href="https://github.com/qbittorrent/qBittorrent/wiki/Anonymous-Mode"&gt;更多信息&lt;/a&gt;)</translation>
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
            <source>&lt;a href="https://github.com/qbittorrent/qBittorrent/wiki/List-of-known-alternate-WebUIs"&gt;List of alternative WebUI&lt;/a&gt;</source>
            <translation>&lt;a href="https://github.com/qbittorrent/qBittorrent/wiki/List-of-known-alternate-WebUIs"&gt;替代 WebUI 清单&lt;/a&gt;</translation>
        </message>
        <message>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;If "mixed mode" is enabled I2P torrents are allowed to also get peers from other sources than the tracker, and connect to regular IPs, not providing any anonymization. This may be useful if the user is not interested in the anonymization of I2P, but still wants to be able to connect to I2P peers.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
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
            <extracomment>The torrent will be added to the top of the download queue</extracomment>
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
Files matching any of the filters in this list will have their priority automatically set to "Do not download".

Use newlines to separate multiple entries. Can use wildcards as outlined below.
*: matches zero or more of any characters.
?: matches any single character.
[...]: sets of characters can be represented in square brackets.

Examples
*.exe: filter '.exe' file extension.
readme.txt: filter exact file name.
?.txt: filter 'a.txt', 'b.txt' but not 'aa.txt'.
readme[0-9].txt: filter 'readme1.txt', 'readme2.txt' but not 'readme10.txt'.</source>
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
            <extracomment>The systray icon will still be visible when closing the main window</extracomment>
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
            <extracomment>Delete backup logs older than 10 days</extracomment>
            <translation>天</translation>
        </message>
        <message>
            <source>De&amp;lete .torrent file afterwards </source>
            <translation>之后删除 .torrent 文件(&amp;L) </translation>
        </message>
        <message>
            <source>Default port: </source>
            <translation>默认端口： </translation>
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
            <extracomment>The torrent will be added to download list in a stopped state</extracomment>
            <translation>不要自动开始下载</translation>
        </message>
        <message>
            <source>Domain name:</source>
            <translation>域名：</translation>
        </message>
        <message>
            <source>Don't create subfolder</source>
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
            <source>Preselect removal of downloaded files when deleting torrents</source>
            <translation>在删除 torrents 时预先选择下载文件的删除</translation>
        </message>
        <message>
            <source>Only changes the initial choice in the local confirmation dialog. Downloaded files are never removed without confirmation.</source>
            <translation>只有在本地确认对话中更改初始选项,下载的文件永远不会在没有确认的情况下被删除。</translation>
        </message>
        <message>
            <source>Use different progress bar colors by torrent states</source>
            <translation>根据 torrent 状态使用不同的进展栏颜色</translation>
        </message>
        <message>
            <source>Display full URL in Tracker column</source>
            <translation>在 Tracker 列中显示完整的 URL</translation>
        </message>
        <message>
            <source>Use decimal units (KB, MB, GB, TB)</source>
            <translation>使用十数单位(KB、MB、GB、TB)</translation>
        </message>
        <message>
            <source>Date format:</source>
            <translation>日期格式:</translation>
        </message>
        <message>
            <source>Action on double-click:</source>
            <translation>二重点击操作:</translation>
        </message>
        <message>
            <source>Open selected content by pressing Enter</source>
            <translation>打开选择的内容,按 Enter</translation>
        </message>
        <message>
            <source>Start qBittorrent Remote when system starts</source>
            <translation>启动 qBittorrent Remote 系统启动时</translation>
        </message>
        <message>
            <source>qBittorrent Remote window state on startup</source>
            <translation>qBittorrent Remote 窗口状态在启动</translation>
        </message>
        <message>
            <source>Confirm before quitting qBittorrent Remote</source>
            <translation>退出 qBittorrent Remote 之前确认</translation>
        </message>
        <message>
            <source>Notifications</source>
            <translation>通知</translation>
        </message>
        <message>
            <source>Show notification upon torrent completion</source>
            <translation>显示 torrent 完成后通知</translation>
        </message>
        <message>
            <source>Play sound upon torrent completion</source>
            <translation>在Torrent完成时播放音频</translation>
        </message>
        <message>
            <source>Set qBittorrent Remote as default for .torrent files</source>
            <translation>设置 qBittorrent Remote 默认为 .torrent 文件</translation>
        </message>
        <message>
            <source>Set qBittorrent Remote as default for magnet links</source>
            <translation>设置 qBittorrent Remote 作为磁链接的默认设置</translation>
        </message>
        <message>
            <source>Preserve torrent directory structure</source>
            <translation>保存 torrent 目录结构</translation>
        </message>
        <message>
            <source>Files whose name has no extension (e.g. 'readme', 'setup.') will have their priority automatically set to "Do not download".</source>
            <translation>其名称没有扩展的文件(例如“阅读”,“设置”)将自动设置“不要下载”的优先事项。</translation>
        </message>
        <message>
            <source>Exclude files without an extension</source>
            <translation>删除文件没有扩展</translation>
        </message>
        <message>
            <source>Enable anonymous mode</source>
            <translation>启用匿名模式</translation>
        </message>
        <message>
            <source>A&amp;utomatically append these trackers to new downloads:</source>
            <translation>自动附加这些 tracker 到新下载： (&amp;U)</translation>
        </message>
        <message>
            <source>Article display (local)</source>
            <translation>文章显示(本地)</translation>
        </message>
        <message>
            <source>Load external images in RSS articles</source>
            <translation>在 RSS 文章中加载外部图像</translation>
        </message>
        <message>
            <source>Enable auto downloading of RSS torrents</source>
            <translation>启用 RSS Torrent 自动下载</translation>
        </message>
        <message>
            <source>IP address:</source>
            <translation>IP 地址：</translation>
        </message>
        <message>
            <source>&lt;a href="https://httpd.apache.org/docs/current/ssl/ssl_faq.html#aboutcerts"&gt;Information about certificates&lt;/a&gt;</source>
            <translation>&lt;a href="https://httpd.apache.org/docs/current/ssl/ssl_faq.html#aboutcerts"&gt;关于证书的信息&lt;/a&gt;</translation>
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
Specify an IPv4 or IPv6 address. You can specify "0.0.0.0" for any IPv4 address,
"::" for any IPv6 address, or "*" for both IPv4 and IPv6.</source>
            <translation>Web UI 将绑定到的 IP 地址。
指定 IPv4 或 IPv6 地址。您可以指定 "0.0.0.0"，为任何 IPv4 地址，
"::" 为任何 IPv6 地址，或 "*" 为 IPv4 和 IPv6。</translation>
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
            <source>Keep unselected files in ".unwanted" folder</source>
            <translation>将未选中的文件保留在 ".unwanted" 文件夹中</translation>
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
            <translation>单色</translation>
        </message>
        <message>
            <source>months</source>
            <extracomment>Delete backup logs older than 10 months</extracomment>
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
            <source>Specify reverse proxy IPs (or subnets, e.g. 0.0.0.0/24) in order to use forwarded client address (X-Forwarded-For header). Use ';' to split multiple entries.</source>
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
            <source>&lt;a href="https://github.com/qbittorrent/qBittorrent/wiki#reverse-proxy-setup-for-webui-access"&gt;Reverse proxy setup examples&lt;/a&gt;</source>
            <translation>&lt;a href="https://github.com/qbittorrent/qBittorrent/wiki#reverse-proxy-setup-for-webui-access"&gt; 回复 proxy 设置示例&lt;/a&gt;</translation>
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
            <extracomment>In table elements, every other row will have a grey background.</extracomment>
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
            <source>Use separate "Tracker status" filter</source>
            <translation>使用独立的”追踪器状态“筛选器</translation>
        </message>
        <message>
            <source>Use separate "Tracker status" filter. Otherwise it gets merged with "Trackers" filter.</source>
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

Use ';' to split multiple entries. Can use wildcard '*'.</source>
            <translation>白名单用于过滤 HTTP 头的 Host 参数。
为了预防 DNS 反向绑定攻击，
您应当指定供 Web UI 使用的域名。

使用 ';' 区分不同的输入。可以使用通配符 '*'。</translation>
        </message>
        <message>
            <source>Window state on start up:</source>
            <translation>启动时的窗口状态</translation>
        </message>
        <message>
            <source>years</source>
            <extracomment>Delete backup logs older than 10 years</extracomment>
            <translation>年</translation>
        </message>
        <message>
            <source>Remote file retrieval</source>
            <translation>远程文件获取</translation>
        </message>
    </context>
    <context>
        <name>PropTabBar</name>
        <message>
            <source>General</source>
            <translation>普通</translation>
        </message>
        <message>
            <source>Trackers</source>
            <translation>Tracker</translation>
        </message>
        <message>
            <source>Peers</source>
            <translation>用户</translation>
        </message>
        <message>
            <source>HTTP Sources</source>
            <translation>HTTP 源</translation>
        </message>
        <message>
            <source>Content</source>
            <translation>内容</translation>
        </message>
        <message>
            <source>Speed</source>
            <translation>速度</translation>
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
            <extracomment>Time (duration) the torrent is active (not stopped)</extracomment>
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
            <source>Local / Remote Directory Mapping</source>
            <translation>本地与远程目录映射</translation>
        </message>
        <message>
            <source>Browse…</source>
            <translation>浏览...</translation>
        </message>
        <message>
            <source>Choose locally mounted NAS directory</source>
            <translation>选择本地挂载的 NAS 目录</translation>
        </message>
        <message>
            <source>Local directory:</source>
            <translation>本地目录：</translation>
        </message>
        <message>
            <source>Browse the selected server's filesystem</source>
            <translation>浏览所选服务器的文件系统</translation>
        </message>
        <message>
            <source>Connect to this saved server to browse its filesystem. Manual entry remains available.</source>
            <translation>连接到此保存服务器浏览其文件系统. 手动输入仍然可用。</translation>
        </message>
        <message>
            <source>Server directory:</source>
            <translation>服务器目录：</translation>
        </message>
        <message>
            <source>The local directory is a mount on THIS computer. The server directory must be an absolute path visible to qBittorrent on the selected server. Browse each filesystem independently or enter the paths manually.</source>
            <translation>本地目录挂载在本计算机上。服务器目录必须是所选服务器上的 qBittorrent 可以访问的绝对路径。请分别浏览两个文件系统，或手动输入路径。</translation>
        </message>
        <message>
            <source>Invalid mapping</source>
            <translation>路径映射无效</translation>
        </message>
        <message>
            <source>Not implemented in qBittorrent Remote. Displayed defaults are not live values from the selected server.</source>
            <translation>未在 qBittorrent Remote 中实施. 显示的默认值不来自所选择的服务器的现场值。</translation>
        </message>
        <message>
            <source>All / Any</source>
            <translation>所有 / 任何</translation>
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
            <source>Cannot Remember Password</source>
            <translation>无法记住密码</translation>
        </message>
        <message>
            <source>Connected successfully, but the password was not saved: %1</source>
            <translation>成功连接,但密码未保存: %1</translation>
        </message>
        <message>
            <source>Cannot remove previous password</source>
            <translation>无法删除前密码</translation>
        </message>
        <message>
            <source>The new password was saved, but the old credential could not be removed: %1</source>
            <translation>新密码被保存,但旧身份证无法删除: %1</translation>
        </message>
        <message>
            <source>Could not read saved password: %1</source>
            <translation>无法阅读保存密码: %1</translation>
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
            <source>&lt; 1m</source>
            <translation>&lt; 1m</translation>
        </message>
        <message>
            <source>Updating...</source>
            <translation>更新...</translation>
        </message>
        <message>
            <source>Disabled</source>
            <translation>残疾人</translation>
        </message>
        <message>
            <source>Working</source>
            <translation>工作</translation>
        </message>
        <message>
            <source>Cannot Forget Password</source>
            <translation>不能忘记密码</translation>
        </message>
        <message>
            <source>Both paths must be absolute directories. The remote path must be a POSIX path starting with /, and neither mapping root can be /.</source>
            <translation>两个路径都必须是绝对目录路径。远程路径必须是以 / 开头的 POSIX 路径，两个映射的根目录均不能为 /。</translation>
        </message>
        <message>
            <source>Each remote directory may appear only once in a server's mappings. Local directories may be shared.</source>
            <translation>每个远程目录在一台服务器的映射中只能出现一次。本地目录可以共用。</translation>
        </message>
        <message>
            <source>Select a saved server before editing mappings.</source>
            <translation>编辑映射前，请选择已保存的服务器。</translation>
        </message>
        <message>
            <source>Could not save filesystem mappings.</source>
            <translation>无法保存路径映射。</translation>
        </message>
        <message>
            <source>Could not parse the selected .torrent metadata.</source>
            <translation>无法解析所选 .torrent 文件的元数据。</translation>
        </message>
        <message>
            <source>Secure password storage is unavailable. Install QtKeychain and a supported system credential service.</source>
            <translation>安全密码存储不适用 安装 QtKeychain 和支持的系统认证服务。</translation>
        </message>
        <message>
            <source>Cannot open torrent</source>
            <translation>不能打开Torrent</translation>
        </message>
        <message>
            <source>qBittorrent Remote</source>
            <translation>qBittorrent Remote</translation>
        </message>
    </context>
    <context>
        <name>RemoteAddTorrentDialog</name>
        <message>
            <source>None</source>
            <translation>无</translation>
        </message>
        <message>
            <source>Not available</source>
            <translation>不可用</translation>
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
            <source>Add Torrent — %1</source>
            <translation>添加 Torrent - %1</translation>
        </message>
        <message>
            <source>Absolute path on %1, not on this computer. Leave empty to use the qBittorrent server's default download directory.</source>
            <translation>绝对路径在 %1,而不是在这个计算机上. 放空使用 qBittorrent 服务器的默认下载目录。</translation>
        </message>
        <message>
            <source>Absolute incomplete-download path on %1.</source>
            <translation>绝对不完整的下载路径在%1上。</translation>
        </message>
        <message>
            <source>Select tags — %1</source>
            <translation>选择标签 — %1</translation>
        </message>
        <message>
            <source>Select existing tags:</source>
            <translation>选择现有标签:</translation>
        </message>
        <message>
            <source>No existing tags are available on this server.</source>
            <translation>在此服务器上没有现有标签。</translation>
        </message>
        <message>
            <source>New tags (comma separated):</source>
            <translation>新标签(如分开):</translation>
        </message>
        <message>
            <source>Add %1 torrents — %2</source>
            <translation>添加 %1 旋转器 — %2</translation>
        </message>
        <message>
            <source>Server default download folder</source>
            <translation>服务器默认下载文件夹</translation>
        </message>
        <message>
            <source>Server default incomplete-download folder</source>
            <translation>服务器默认未完成下载文件夹</translation>
        </message>
        <message>
            <source>Comma-separated server tags (optional)</source>
            <translation>以逗号分隔的服务器标签（可选）</translation>
        </message>
        <message>
            <source>Not implemented in qBittorrent Remote.</source>
            <translation>未在 qBittorrent Remote 中实施。</translation>
        </message>
        <message>
            <source>Keep all original local .torrent files for this addition, including if cancelled.</source>
            <translation>保留所有原始本地 .torrent 文件为此添加,包括如果取消。</translation>
        </message>
        <message>
            <source>Skip the Add Torrent options dialog for future additions. Change this in Preferences → Downloads.</source>
            <translation>将添加 Torrent 选项对话转移到未来的添加。</translation>
        </message>
        <message>
            <source>Filter…</source>
            <translation>过滤器...</translation>
        </message>
        <message>
            <source>File priorities must be changed after adding the torrent using the bottom Content panel (server Web API limitation).</source>
            <translation>文件优先事项必须在使用底部内容面板(服务器 Web API 限制)添加后进行更改。</translation>
        </message>
        <message>
            <source>Unavailable on the selected server version.</source>
            <translation>无法在所选择的服务器版本上使用。</translation>
        </message>
        <message>
            <source>Select existing tags or enter new ones.</source>
            <translation>选择现有标签或输入新标签。</translation>
        </message>
        <message>
            <source>Forcing a new subfolder requires qBittorrent 4.3.2 or later.</source>
            <translation>强制一个新的子文件夹需要 qBittorrent 4.3.2 或更高版本。</translation>
        </message>
        <message>
            <source>Partially checked: preserve the server's start preference, which could not be read. Check or uncheck to override it.</source>
            <translation>半选中：保留无法读取的服务器启动首选项。勾选或取消勾选以覆盖该设置。</translation>
        </message>
        <message>
            <source>Partially checked: preserve the server's queue-position preference. Check or uncheck to override it.</source>
            <translation>部分检查:保留服务器的曲线位置偏好. 检查或不检查以超越它。</translation>
        </message>
        <message>
            <source>This server version does not accept an automatic-management override. Its configured mode may ignore an explicit save path.</source>
            <translation>此服务器版本不接受自动管理过渡,其配置模式可能会忽略明确的存储路径。</translation>
        </message>
        <message>
            <source>The server's management preference could not be read. Leave Server default selected to preserve it, or choose Manual or Automatic to override.</source>
            <translation>无法阅读服务器的管理偏好. 请留下服务器默认选择保存它,或者选择手动或自动转换。</translation>
        </message>
        <message>
            <source>Check to use an incomplete-download folder (leave the path empty for the server-resolved default). Uncheck to download directly to the save path.</source>
            <translation>勾选以使用未完成下载文件夹（留空则使用服务器确定的默认路径）。取消勾选后将直接下载到保存路径。</translation>
        </message>
        <message>
            <source>The server's incomplete-download preference could not be read. Leaving this control unchanged preserves it; toggle to override.</source>
            <translation>服务器的不完整下载偏好不能被阅读. 留下此控制不变保留它; toggle 到 override。</translation>
        </message>
        <message>
            <source>Change all file priorities before adding.</source>
            <translation>在添加之前更改所有文件优先事项。</translation>
        </message>
        <message>
            <source>Retrieve supported link metadata first, or change priorities after adding.</source>
            <translation>首先恢复支持的链接代数据,或者在添加后更改优先事项。</translation>
        </message>
        <message>
            <source>Save the retrieved .torrent locally without adding it.</source>
            <translation>保存获取的 .torrent 本地,而无需添加。</translation>
        </message>
        <message>
            <source>Retrieve supported torrent metadata first.</source>
            <translation>请先获取受支持种子的元数据。</translation>
        </message>
        <message>
            <source>Retrieve metadata without adding the torrent.</source>
            <translation>获取元数据而不添加种子。</translation>
        </message>
        <message>
            <source>Pre-add link metadata requires qBittorrent 5.2.0 or later with a supported Web API.</source>
            <translation>提前添加链接 meta 数据需要 qBittorrent 5.2.0 或更高版本,支持 Web API。</translation>
        </message>
        <message>
            <source>Stop-condition support is not available from this server.</source>
            <translation>此服务器不支持停止条件。</translation>
        </message>
        <message>
            <source>Reading the selected server's torrent defaults…</source>
            <translation>正在读取所选服务器的种子默认设置…</translation>
        </message>
        <message>
            <source>Torrent link(s)</source>
            <translation>托伦特链接(s)</translation>
        </message>
        <message>
            <source>Paste a magnet, HTTP or HTTPS link, one per line</source>
            <translation>粘贴磁力、HTTP 或 HTTPS 链接，每行一个</translation>
        </message>
        <message>
            <source>Retrieve metadata</source>
            <translation>获取元数据</translation>
        </message>
        <message>
            <source>Preview canceled locally; the server may continue retrieving metadata.</source>
            <translation>预览取消了本地;服务器可能会继续接收代数据。</translation>
        </message>
        <message>
            <source>Not available until metadata is downloaded</source>
            <translation>未获取,直到下载代码</translation>
        </message>
        <message>
            <source>Magnet metadata is retrieved by the remote server after adding.</source>
            <translation>添加磁力链接后，远程服务器将获取其元数据。</translation>
        </message>
        <message>
            <source>File selection is available after adding, in the Content tab.</source>
            <translation>文件选项在添加后可在内容选项卡中找到。</translation>
        </message>
        <message>
            <source>Selected torrent files (%1)</source>
            <translation>选择的托伦特文件(%1)</translation>
        </message>
        <message>
            <source>Multiple torrents</source>
            <translation>多种Torrent</translation>
        </message>
        <message>
            <source>Shared options apply to all selected torrent files.</source>
            <translation>共享选项适用于所有选择的 torrent 文件。</translation>
        </message>
        <message>
            <source>Individual torrent files can be managed in the Content tab after adding.</source>
            <translation>单个 torrent 文件可以在添加后在内容选项卡中进行管理。</translation>
        </message>
        <message>
            <source>Save .torrent metadata</source>
            <translation>保存 .torrent 元数据</translation>
        </message>
        <message>
            <source>Torrent files (*.torrent);;All files (*)</source>
            <translation>托伦特文件(*.torrent);;所有文件 (*)</translation>
        </message>
        <message>
            <source>Save failed</source>
            <translation>拯救失败</translation>
        </message>
        <message>
            <source>Could not write the .torrent metadata.</source>
            <translation>无法写入 .torrent 元数据。</translation>
        </message>
        <message>
            <source>Metadata has not been retrieved.</source>
            <translation>尚未获取元数据。</translation>
        </message>
        <message>
            <source>Could not write the .torrent metadata locally.</source>
            <translation>无法在本地写入 .torrent 元数据。</translation>
        </message>
        <message>
            <source>Torrent metadata saved locally. No torrent was added.</source>
            <translation>种子元数据已保存到本地。未添加任何种子。</translation>
        </message>
        <message>
            <source>Could not save torrent metadata: %1</source>
            <translation>无法保存种子元数据：%1</translation>
        </message>
        <message>
            <source>Saving metadata timed out. Try retrieving metadata again.</source>
            <translation>保存元数据超时。请尝试重新获取元数据。</translation>
        </message>
        <message>
            <source>Server disconnected. Retrieve metadata again, or edit the link to continue without preview.</source>
            <translation>服务器已断开连接。请重新获取元数据，或编辑链接以在不预览的情况下继续。</translation>
        </message>
        <message>
            <source>Cancel retrieval</source>
            <translation>取消退款</translation>
        </message>
        <message>
            <source>Retrieving metadata on the selected server…</source>
            <translation>正在所选服务器上获取元数据…</translation>
        </message>
        <message>
            <source>Metadata preview timed out. The server may continue retrieval.</source>
            <translation>元数据预览超时。服务器可能仍在获取元数据。</translation>
        </message>
        <message>
            <source>The originating server is no longer connected.</source>
            <translation>起源服务器不再连接。</translation>
        </message>
        <message>
            <source>Preparing file selection on the selected server…</source>
            <translation>在所选择的服务器上准备文件选择...</translation>
        </message>
        <message>
            <source>Select files and priorities before adding.</source>
            <translation>在添加之前选择文件和优先事项。</translation>
        </message>
        <message>
            <source>Server metadata parsing failed. File priorities can be changed after adding.</source>
            <translation>服务器转换数据失败 文件优先事项可以在添加后更改。</translation>
        </message>
        <message>
            <source>Connection lost. Reopen the dialog to select files again; nothing was added.</source>
            <translation>连接已断开。请重新打开对话框并选择文件；未添加任何种子。</translation>
        </message>
        <message>
            <source>Connection lost. File selection is unavailable.</source>
            <translation>连接丢失. 文件选择不适用。</translation>
        </message>
        <message>
            <source>Could not preview metadata; the server will validate the file.</source>
            <translation>无法预览元数据；服务器将验证文件。</translation>
        </message>
        <message>
            <source>Not applicable</source>
            <translation>不适用</translation>
        </message>
        <message>
            <source>File priorities can be changed after adding.</source>
            <translation>文件优先事项可以在添加后更改。</translation>
        </message>
        <message>
            <source>Cannot open directory</source>
            <translation>无法打开目录</translation>
        </message>
        <message>
            <source>The desktop could not open the mapped directory.</source>
            <translation>本计算机无法打开映射的目录。</translation>
        </message>
        <message>
            <source>Choose mapped local NAS directory</source>
            <translation>选择已映射的本地 NAS 目录</translation>
        </message>
        <message>
            <source>Unmapped local directory</source>
            <translation>未映射的本地目录</translation>
        </message>
        <message>
            <source>The chosen directory is not covered by a mapping for %1. No save path has been changed.</source>
            <translation>所选目录不在 %1 的路径映射范围内。保存路径未更改。</translation>
        </message>
        <message>
            <source>Enter an absolute server path on %1, or use Browse.</source>
            <translation>在 %1 上输入绝对服务器路径,或使用浏览器。</translation>
        </message>
        <message>
            <source>%1 is no longer connected. Select a connected server or reconnect before adding this torrent.</source>
            <translation>%1 不再连接 选择连接的服务器或重新连接,在添加此 torrent 之前。</translation>
        </message>
        <message>
            <source>Invalid torrent link</source>
            <translation>无效的Torrent链接</translation>
        </message>
        <message>
            <source>Provide valid magnet, HTTP or HTTPS URLs.</source>
            <translation>提供有效磁铁,HTTP或HTTPS URL。</translation>
        </message>
        <message>
            <source>No torrent links</source>
            <translation>没有托伦特链接</translation>
        </message>
        <message>
            <source>Enter at least one torrent link.</source>
            <translation>输入至少一个 torrent 链接。</translation>
        </message>
        <message>
            <source>Invalid torrent files</source>
            <translation>无效的托伦特文件</translation>
        </message>
        <message>
            <source>Select at least two .torrent files for a batch.</source>
            <translation>选择至少两个 .torrent 文件为一组。</translation>
        </message>
        <message>
            <source>Invalid torrent file</source>
            <translation>torrent 文件无效</translation>
        </message>
        <message>
            <source>The selected torrent metadata is empty or exceeds 32 MiB.</source>
            <translation>选择的 torrent 数据是空的,或超过 32 MiB。</translation>
        </message>
        <message>
            <source>Invalid remote destination</source>
            <translation>不合格的远程目的地</translation>
        </message>
        <message>
            <source>Invalid remote incomplete path</source>
            <translation>远程未完成下载路径无效</translation>
        </message>
        <message>
            <source>Unavailable</source>
            <translation>不可用</translation>
        </message>
    </context>
    <context>
        <name>RemoteBanListDialog</name>
        <message>
            <source>Enter an IPv4 or IPv6 address, address range, or CIDR prefix.</source>
            <translation>输入 IPv4 或 IPv6 地址、地址范围或 CIDR 预定。</translation>
        </message>
        <message>
            <source>This server supports individual IPv4 and IPv6 addresses only.</source>
            <translation>此服务器仅支持单个 IPv4 和 IPv6 地址。</translation>
        </message>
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
            <source>Path on the remote server. Empty uses the inherited default; relative paths are resolved by qBittorrent.</source>
            <translation>远程服务器上的路径。留空则使用继承的默认值；相对路径由 qBittorrent 解析。</translation>
        </message>
        <message>
            <source>The connected server has not advertised category-specific incomplete paths.</source>
            <translation>连接的服务器没有广告类别特定的不完整的路径。</translation>
        </message>
        <message>
            <source>The connected server has not advertised category share limits.</source>
            <translation>连接服务器没有广告类别共享限制。</translation>
        </message>
        <message>
            <source>Invalid category name</source>
            <translation>无效的分类名称</translation>
        </message>
        <message>
            <source>Category name cannot contain '\', start/end with '/', or contain '//'.</source>
            <translation>类别名称不能包含“\”,开始/结束与“/”,或包含“//”。</translation>
        </message>
        <message>
            <source>This server cannot safely preserve leading or trailing spaces in category names.</source>
            <translation>此服务器无法安全保存类别名称中的引导或跟踪空间。</translation>
        </message>
        <message>
            <source>Category with the given name already exists. Please choose a different name.</source>
            <translation>已有指定名称的类别,请选择另一个名称。</translation>
        </message>
        <message>
            <source>Invalid server path</source>
            <translation>无效服务器路线</translation>
        </message>
        <message>
            <source>Enter a valid server path, or browse a mapped directory.</source>
            <translation>输入有效的服务器路径,或浏览地图目录。</translation>
        </message>
        <message>
            <source>Remove torrent content</source>
            <translation>删除 torrent 内容</translation>
        </message>
        <message>
            <source>The server may automatically delete downloaded files when these share limits are reached. Continue?</source>
            <translation>达到这些分享限制时，服务器可能自动删除已下载的文件。是否继续？</translation>
        </message>
        <message>
            <source>The server has not provided the category's configured share limits.</source>
            <translation>服务器没有提供类别的配置股份限制。</translation>
        </message>
    </context>
    <context>
        <name>RemoteCookiesDialog</name>
        <message>
            <source>Manage Cookies</source>
            <translation>管理</translation>
        </message>
        <message>
            <source>Manage Cookies — %1</source>
            <translation>管理Cookie - %1</translation>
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
        <message>
            <source>Loading server download cookies…</source>
            <translation>加载服务器下载Cookie</translation>
        </message>
        <message>
            <source>Add cookie</source>
            <translation>添加Cookie</translation>
        </message>
        <message>
            <source>Remove selected cookies</source>
            <translation>删除所选择的Cookies</translation>
        </message>
        <message>
            <source>Server disconnected.</source>
            <translation>服务器连接已断开。</translation>
        </message>
        <message>
            <source>Server disconnected. No further changes can be saved.</source>
            <translation>服务器已关闭,未能保存任何更改。</translation>
        </message>
        <message>
            <source>Unsupported cookie response. Editing disabled.</source>
            <translation>未支持的 Cookie 回复. 编辑被禁用。</translation>
        </message>
        <message>
            <source>Cookies used by the server's download manager, not Web API login cookies.</source>
            <translation>由服务器的下载管理员使用的 Cookie,而不是 Web API 登录 Cookie。</translation>
        </message>
        <message>
            <source>Every cookie needs a domain and name, with no duplicate domain/path/name or invalid characters.</source>
            <translation>每个 Cookie 都需要一个域名和名称,没有双重域名/路径/名称或无效的字符。</translation>
        </message>
        <message>
            <source>Checking for changes made elsewhere…</source>
            <translation>查看其他地方发生的变化</translation>
        </message>
        <message>
            <source>Cookies changed on the server. Reopen this dialog before editing.</source>
            <translation>在服务器上更改了Cookies. 在编辑之前重新打开此对话。</translation>
        </message>
        <message>
            <source>Saving cookies…</source>
            <translation>保存Cookie...</translation>
        </message>
    </context>
    <context>
        <name>RemoteExecutionLogWidget</name>
        <message>
            <source>Blocked IPs</source>
            <translation>被封禁的 IP</translation>
        </message>
        <message>
            <source>Waiting for server log…</source>
            <translation>等待服务器登记...</translation>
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
        <name>RemoteFileDialog</name>
        <message>
            <source>Select remote directory — %1</source>
            <translation>选择远程目录 — %1</translation>
        </message>
        <message>
            <source>Select remote file — %1</source>
            <translation>选择远程文件 — %1</translation>
        </message>
        <message>
            <source>Look in:</source>
            <translation>看看:</translation>
        </message>
        <message>
            <source>Go</source>
            <translation>去吧</translation>
        </message>
        <message>
            <source>Parent directory</source>
            <translation>父母指南</translation>
        </message>
        <message>
            <source>Refresh</source>
            <translation>清新</translation>
        </message>
        <message>
            <source>Name</source>
            <translation>名称</translation>
        </message>
        <message>
            <source>Size</source>
            <translation>尺寸</translation>
        </message>
        <message>
            <source>Date modified</source>
            <translation>日期修改</translation>
        </message>
        <message>
            <source>Select file</source>
            <translation>选择文件</translation>
        </message>
        <message>
            <source>Select folder</source>
            <translation>选择文件夹</translation>
        </message>
        <message>
            <source>The selected server is no longer connected.</source>
            <translation>选择的服务器不再连接。</translation>
        </message>
        <message>
            <source>Enter an absolute server directory path without dot segments.</source>
            <translation>输入一个绝对的服务器目录路径,没有点部分。</translation>
        </message>
        <message>
            <source>Reading remote directory…</source>
            <translation>阅读远程目录</translation>
        </message>
        <message>
            <source>%1 entries</source>
            <translation>%1 输入</translation>
        </message>
    </context>
    <context>
        <name>RemoteFileSystemPathComboEdit</name>
        <message>
            <source>Browse remote or locally mounted filesystem</source>
            <translation>浏览远程或本地安装的文件系统</translation>
        </message>
    </context>
    <context>
        <name>RemoteFilesystemBrowseButton</name>
        <message>
            <source>Browse remote filesystem…</source>
            <translation>浏览远程文件系统</translation>
        </message>
        <message>
            <source>Browse locally mounted filesystem…</source>
            <translation>浏览本地挂载的文件系统…</translation>
        </message>
        <message>
            <source>Open in file manager</source>
            <translation>在文件管理器中打开</translation>
        </message>
        <message>
            <source>Browse locally mounted filesystem</source>
            <translation>浏览本地挂载的文件系统</translation>
        </message>
        <message>
            <source>Browse remote filesystem</source>
            <translation>浏览远程文件系统</translation>
        </message>
        <message>
            <source>No filesystem browser currently available</source>
            <translation>目前没有文件系统浏览器可用</translation>
        </message>
        <message>
            <source>Cannot open directory</source>
            <translation>无法打开目录</translation>
        </message>
        <message>
            <source>The desktop could not open the mapped directory.</source>
            <translation>本计算机无法打开映射的目录。</translation>
        </message>
        <message>
            <source>Choose mapped local NAS directory</source>
            <translation>选择已映射的本地 NAS 目录</translation>
        </message>
        <message>
            <source>Choose mapped local NAS file</source>
            <translation>选择地图的NAS文件</translation>
        </message>
        <message>
            <source>Unmapped local directory</source>
            <translation>未映射的本地目录</translation>
        </message>
        <message>
            <source>Unmapped local file</source>
            <translation>无地图的本地文件</translation>
        </message>
        <message>
            <source>The selected path is not covered by a mapping for this connected server. The server path has not been changed.</source>
            <translation>所选路径不在当前连接服务器的映射范围内。服务器路径未更改。</translation>
        </message>
    </context>
    <context>
        <name>RemotePiecesBar</name>
        <message>
            <source>Piece availability is unavailable.</source>
            <translation>零件可用性不可用。</translation>
        </message>
        <message>
            <source>Overall progress (piece data unavailable).</source>
            <translation>总进展(部分数据不可用)。</translation>
        </message>
        <message>
            <source>Unavailable pieces</source>
            <translation>不可用文件块</translation>
        </message>
        <message>
            <source>Available pieces</source>
            <translation>可用文件块</translation>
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
            <source>Completed pieces</source>
            <translation>已完成的文件块</translation>
        </message>
    </context>
    <context>
        <name>RemotePreferencesDialog</name>
        <message>
            <source> KiB</source>
            <translation> KiB</translation>
        </message>
        <message>
            <source> min</source>
            <translation> 分钟</translation>
        </message>
        <message>
            <source> sec</source>
            <translation> 秒</translation>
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
            <source>-1 (system default)</source>
            <translation>1(系统故障)</translation>
        </message>
        <message>
            <source>Local notification duration in milliseconds. The desktop notification service controls the final display duration.</source>
            <translation>局部通知时间为千秒,桌面通知服务控制最终显示时间。</translation>
        </message>
        <message>
            <source>Local desktop polling interval for all connected servers. Short intervals increase server and network load.</source>
            <translation>桌面应用程序轮询所有已连接服务器的时间间隔。较短的间隔会增加服务器和网络负载。</translation>
        </message>
        <message>
            <source>Applies to the selected remote daemon, not this desktop. Use Apply to save.</source>
            <translation>适用于所选远程守护进程，而非本计算机。使用“应用”保存设置。</translation>
        </message>
        <message>
            <source>Network binding on the selected server. Changes may interrupt torrent connectivity.</source>
            <translation>网络连接到所选择的服务器. 变化可能会中断 torrent 连接。</translation>
        </message>
        <message>
            <source>Invalid server network binding</source>
            <translation>服务器网络绑定无效</translation>
        </message>
        <message>
            <source>Choose a verified server interface and address before applying.</source>
            <translation>在申请之前选择验证的服务器界面和地址。</translation>
        </message>
        <message>
            <source>Invalid outgoing ports</source>
            <translation>无效的出站端口</translation>
        </message>
        <message>
            <source>The server must expose both outgoing port limits and the minimum must not exceed the maximum.</source>
            <translation>服务器必须提供出站端口的两个限制值，且最小值不得超过最大值。</translation>
        </message>
        <message>
            <source>Change Advanced server settings</source>
            <translation>更改先进服务器设置</translation>
        </message>
        <message>
            <source>These settings modify the selected server's torrent engine and may affect performance, security or tracker connectivity. Ensure you have independent server access. Settings marked as requiring restart must be activated by restarting the daemon separately; this application will not restart it. Apply the changes?</source>
            <translation>这些设置会修改所选服务器的 BitTorrent 引擎，并可能影响性能、安全性或与 Tracker 的连接。请确保您能够通过其他方式访问服务器。需要重启的设置必须通过单独重启守护进程来启用；本应用程序不会重启该进程。是否应用更改？</translation>
        </message>
        <message>
            <source>Server and Remote Paths</source>
            <translation>服务器和远程路径</translation>
        </message>
        <message>
            <source>Saved server:</source>
            <translation>已保存的服务器：</translation>
        </message>
        <message>
            <source>Map local NAS mounts to directories on the selected server. Each server has its own mappings.</source>
            <translation>将本地挂载的 NAS 目录映射到所选服务器上的目录。每台服务器都有各自的路径映射。</translation>
        </message>
        <message>
            <source>Local mounted directory</source>
            <translation>本地挂载目录</translation>
        </message>
        <message>
            <source>Remote server directory</source>
            <translation>服务器目录</translation>
        </message>
        <message>
            <source>Add…</source>
            <translation>添加...</translation>
        </message>
        <message>
            <source>Edit…</source>
            <translation>编辑...</translation>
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
            <source>Make Preferred</source>
            <translation>设为首选</translation>
        </message>
        <message>
            <source>Move this mapping to the top. If multiple mappings match the same local directory, the first equally specific mapping is used for remote destinations.</source>
            <translation>将此映射移至列表顶部。如果多个映射匹配同一个本地目录，远程目标将使用匹配精度相同的第一个映射。</translation>
        </message>
        <message>
            <source>Check Local Mount</source>
            <translation>检查本地挂载</translation>
        </message>
        <message>
            <source>Multiple remote directories may share a local mount. The most specific mapping wins; for equal local roots, the first listed mapping is preferred. Mount check is local only.</source>
            <translation>多个远程目录可以共用同一个本地挂载点。优先使用最具体的映射；本地根目录相同时，优先使用列表中的第一个映射。挂载检查仅在本地进行。</translation>
        </message>
        <message>
            <source>A local mount check cannot verify the server filesystem. Filesystem mapping never alters or deletes any files.</source>
            <translation>本地挂载检查无法验证服务器的文件系统。路径映射绝不会修改或删除任何文件。</translation>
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
            <source>The start time and the end time can't be the same.</source>
            <translation>开始时间和结束时间不能相同。</translation>
        </message>
        <message>
            <source>Desktop preferences are local. Remote preferences load from the server selected when this dialog opens. Unsupported controls remain disabled.</source>
            <translation>桌面首选项仅在本地生效。远程首选项从打开此对话框时所选的服务器加载。不受支持的控件将保持禁用状态。</translation>
        </message>
        <message>
            <source>Preferences — %1</source>
            <translation>偏好 - %1</translation>
        </message>
        <message>
            <source>Remote settings apply only to this server. Desktop settings apply to the application. The local path-mapping selector does not change the remote target.</source>
            <translation>远程设置仅适用于此服务器。桌面设置适用于本应用程序。本地路径映射的服务器选择器不会更改远程设置的目标服务器。</translation>
        </message>
        <message>
            <source>Server settings: %1</source>
            <translation>服务器设置: %1</translation>
        </message>
        <message>
            <source>No connected server — local settings only</source>
            <translation>没有连接服务器 - 只有本地设置</translation>
        </message>
        <message>
            <source>Requires an installed desktop entry and xdg-mime.</source>
            <translation>需要安装桌面输入和 xdg-mime。</translation>
        </message>
        <message>
            <source>Default handler could not be determined.</source>
            <translation>无法确定默认处理程序。</translation>
        </message>
        <message>
            <source>Current default: qBittorrent Remote</source>
            <translation>现行默认: qBittorrent Remote</translation>
        </message>
        <message>
            <source>No default handler</source>
            <translation>没有虚假交易</translation>
        </message>
        <message>
            <source>Current default: %1</source>
            <translation>现行默认: %1</translation>
        </message>
        <message>
            <source>Change the current user's desktop default immediately. To select another application later, use your desktop's default application settings.</source>
            <translation>立即更改当前用户的桌面默认设置. 若要随后选择另一个应用程序,请使用桌面默认应用程序设置。</translation>
        </message>
        <message>
            <source>The desktop did not confirm the requested default handler. Use your desktop's default application settings.</source>
            <translation>桌面没有确认所要求的默认操作员 使用桌面默认应用程序设置。</translation>
        </message>
        <message>
            <source>Choose qBittorrent Remote for .torrent files and magnet links in Windows Default Apps. The installed application is registered as an available handler; existing defaults are not changed automatically.</source>
            <translation>在 Windows 默认应用程序中选择 qBittorrent Remote for .torrent 文件和磁链接. 安装的应用程序已注册为可用的交易者;现有默认文件不会自动更改。</translation>
        </message>
        <message>
            <source>Could not open Windows Default Apps. Open Settings &gt; Apps &gt; Default apps manually.</source>
            <translation>无法打开 Windows 默认应用程序. 手动打开设置 &gt; 应用程序 &gt; 默认应用程序。</translation>
        </message>
        <message>
            <source>File association controls are unavailable on this platform.</source>
            <translation>文件连接控制器在该平台上不可用。</translation>
        </message>
        <message>
            <source>Preselect removal of remote downloaded files in the confirmation dialog. With confirmation disabled, only the torrent is removed.</source>
            <translation>在确认对话中预先选择远程下载的文件的删除. 确认禁用,只有 torrent 被删除。</translation>
        </message>
        <message>
            <source>Show the complete tracker URL in the transfer list. URLs may contain private tracker passkeys.</source>
            <translation>在传输列表中显示完整的 Tracker URL。URL 可能包含私有 Tracker 的访问密钥。</translation>
        </message>
        <message>
            <source>Display sizes and transfer rates using powers of 1000 instead of 1024. Server settings and actual byte values are unchanged.</source>
            <translation>显示尺寸和转换率使用 1000 的功率而不是 1024. 服务器设置和实际比特值不变。</translation>
        </message>
        <message>
            <source>System default</source>
            <translation>系统故障</translation>
        </message>
        <message>
            <source>Local desktop appearance. Requires application restart.</source>
            <translation>现场桌面外观. 需要应用程序重新启动。</translation>
        </message>
        <message>
            <source>Requires Qt 6.8 or newer.</source>
            <translation>Qt 6.8 或更高。</translation>
        </message>
        <message>
            <source>Open accessible mapped content or rename the selected item on the server.</source>
            <translation>打开可用的地图内容或重新命名服务器上所选择的项目。</translation>
        </message>
        <message>
            <source>Open a single accessible file or folder through this server's local path mappings.</source>
            <translation>通过本服务器的本地路径地图打开一个可访问的文件或文件夹。</translation>
        </message>
        <message>
            <source>Allow dragging files from the Content tab into a file manager. Hold Alt to invert drag versus selection behavior. The files must be accessible through this server's path mappings.</source>
            <translation>允许从内容选项卡拖到一个文件管理器的文件。 保持 Alt 转换拖对选择行为. 文件必须通过该服务器的路径地图访问。</translation>
        </message>
        <message>
            <source>Show the last external IPv4/IPv6 addresses reported by the selected server. No external lookup is performed.</source>
            <translation>显示所选服务器最近报告的外部 IPv4/IPv6 地址。不会执行外部查询。</translation>
        </message>
        <message>
            <source>The system tray is unavailable in this desktop session. Your saved preference is retained.</source>
            <translation>在此桌面会议中,系统轨道不可用,您的保存偏好保留。</translation>
        </message>
        <message>
            <source>Start qBittorrent Remote when system starts</source>
            <translation>启动 qBittorrent Remote 系统启动时</translation>
        </message>
        <message>
            <source>Start when you sign in to your desktop session (Linux), or when you sign in to Windows. This does not start a system daemon.</source>
            <translation>登录桌面会话 (Linux) 或 Windows 时启动。此设置不会启动系统守护进程。</translation>
        </message>
        <message>
            <source>Show available space on the connected server's default save drive, as reported by its Web API. This is not your desktop's free space.</source>
            <translation>显示已连接服务器通过 Web API 报告的默认保存磁盘的可用空间，而不是本计算机的可用空间。</translation>
        </message>
        <message>
            <source>Local setting for all servers. Images are fetched directly by this desktop, which may reveal your IP address to their hosts. Disabled by default.</source>
            <translation>适用于所有服务器的本地设置。图片由本计算机直接获取，这可能向图片托管方透露您的 IP 地址。默认禁用。</translation>
        </message>
        <message>
            <source>Fetch RSS feeds on the connected server, even when this application is closed.</source>
            <translation>Fetch RSS 在连接的服务器上播放,即使该应用程序被关闭。</translation>
        </message>
        <message>
            <source>Default feed refresh interval in minutes on the connected server.</source>
            <translation>默认 feed 在连接的服务器上几分钟内更新间隔。</translation>
        </message>
        <message>
            <source>Delay between requests to the same host in seconds.</source>
            <translation>请求与同一个主机之间的延迟几秒钟。</translation>
        </message>
        <message>
            <source>Maximum number of stored articles per feed on the connected server.</source>
            <translation>在连接的服务器上每 feed 存储的文章的最大数量。</translation>
        </message>
        <message>
            <source>Automatically add torrents matching existing RSS rules on the connected server.</source>
            <translation>自动在连接服务器上添加符合现有 RSS 规则的 torrents。</translation>
        </message>
        <message>
            <source>Allow REPACK and PROPER releases when a rule uses the smart episode filter.</source>
            <translation>允许 REPACK 和 PROPER 发布,当规则使用智能节点过滤器时。</translation>
        </message>
        <message>
            <source>Server smart episode filter patterns, one per line. Preserve the server's text format.</source>
            <translation>Server smart episode filter patterns, one per line. 保存服务器的文本格式。</translation>
        </message>
        <message>
            <source>Edit server RSS rules. Rule changes take effect immediately, independently of Preferences Apply/Cancel.</source>
            <translation>编辑服务器上的 RSS 规则。规则更改立即生效，不受首选项中的“应用”或“取消”影响。</translation>
        </message>
        <message>
            <source>Enable server RSS downloads</source>
            <translation>允许服务器 RSS 下载</translation>
        </message>
        <message>
            <source>The connected server may immediately evaluate existing RSS auto-download rules and add matching torrents. This can continue when qBittorrent Remote is closed. Apply these settings?</source>
            <translation>已连接的服务器可能立即评估现有 RSS 自动下载规则并添加匹配的种子。即使 qBittorrent Remote 已关闭，此行为仍可能继续。是否应用这些设置？</translation>
        </message>
        <message>
            <source>Changing this server setting requires a fresh connection and verification before updating the saved profile.</source>
            <translation>更改此服务器设置需要新连接和验证之前更新保存的个人资料。</translation>
        </message>
        <message>
            <source>Enter a new password only when changing it. The current password is never returned by the server. If authentication is bypassed, a fresh connection may not independently verify the new password.</source>
            <translation>只在更改时输入一个新的密码. 目前的密码从未由服务器返回. 如果身份验证过时,新连接可能不会独立验证新的密码。</translation>
        </message>
        <message>
            <source>Server API key (masked). Use Copy to retrieve it. Key changes take effect immediately.</source>
            <translation>服务器 API 密钥(隐藏)。使用复制以获取它. 关键更改立即生效。</translation>
        </message>
        <message>
            <source>Forward the WebUI port on the server's router. This may expose the WebUI beyond the local network.</source>
            <translation>在服务器路由器上的 WebUI 端口前面,这可能将 WebUI 曝光在本地网络之外。</translation>
        </message>
        <message>
            <source>Allow unauthenticated requests from the server's loopback interface.</source>
            <translation>允许从服务器的 loopback 界面进行不确定的请求。</translation>
        </message>
        <message>
            <source>Allow unauthenticated requests from the configured server-side IP subnets.</source>
            <translation>允许不确认的请求从配置的服务器侧IP子网。</translation>
        </message>
        <message>
            <source>Edit the server's authentication bypass list. One IP address or CIDR subnet per line.</source>
            <translation>编辑服务器的验证 bypass 列表 一个 IP 地址或 CIDR 子网每行。</translation>
        </message>
        <message>
            <source>IP subnet whitelist</source>
            <translation>IP 白网</translation>
        </message>
        <message>
            <source>Clients from these IP addresses or subnets may access the WebUI without authentication. Enter one per line.</source>
            <translation>来自这些 IP 地址或子网的客户端无需身份验证即可访问 WebUI。每行输入一项。</translation>
        </message>
        <message>
            <source>Invalid subnet</source>
            <translation>残疾子网</translation>
        </message>
        <message>
            <source>Enter a valid IPv4 or IPv6 address or CIDR subnet on each line.</source>
            <translation>在每个行中输入一个有效的 IPv4 或 IPv6 地址或 CIDR 子网。</translation>
        </message>
        <message>
            <source>Changes the connected server's native browser WebUI, not qBittorrent Remote.</source>
            <translation>更改连接服务器的原始浏览器 WebUI,而不是 qBittorrent Remote。</translation>
        </message>
        <message>
            <source>Directory on the connected server, not the desktop. Changes its native browser WebUI, not qBittorrent Remote.</source>
            <translation>连接服务器上的目录,而不是桌面. 更改其本地浏览器 WebUI,而不是 qBittorrent Remote。</translation>
        </message>
        <message>
            <source>Request secure session cookies on trustworthy origins (HTTPS or localhost). A fresh connection will verify continued access.</source>
            <translation>对可信来源（HTTPS 或 localhost）请求安全会话 Cookie。将通过新的连接验证访问是否仍然可用。</translation>
        </message>
        <message>
            <source>Validate the server's HTTP Host header to protect against DNS rebinding.</source>
            <translation>验证服务器的 HTTP Host 标题,以保护您免受 DNS 连接。</translation>
        </message>
        <message>
            <source>Allowed server domain names, separated by semicolons. Wildcards (*) are supported.</source>
            <translation>允许的服务器域名,由半字符分开. Wildcards (*) 支持。</translation>
        </message>
        <message>
            <source>Set custom response headers on the server. These may affect browser security or API connectivity.</source>
            <translation>在服务器上设置自定义响应标题,这些可能会影响浏览器安全或API连接性。</translation>
        </message>
        <message>
            <source>One Header: value pair per line.</source>
            <translation>One Header:值对一行。</translation>
        </message>
        <message>
            <source>Allow the server to use forwarded client addresses from explicitly trusted reverse proxies.</source>
            <translation>允许服务器使用从明确信任的逆向 proxies 发送的客户端地址。</translation>
        </message>
        <message>
            <source>Trusted reverse-proxy IP addresses or CIDR subnets, separated by semicolons. Only trust proxies you control.</source>
            <translation>可信反向代理的 IP 地址或 CIDR 子网，以分号分隔。只信任您自己控制的代理。</translation>
        </message>
        <message>
            <source>The selected server updates its public DNS record, not the desktop client.</source>
            <translation>选择的服务器更新其公共DNS记录,而不是桌面客户端。</translation>
        </message>
        <message>
            <source>Dynamic DNS provider credential stored on the server only.</source>
            <translation>Dynamic DNS 提供商的认证仅存储在服务器上。</translation>
        </message>
        <message>
            <source>The connected server has not supplied an API key preference.</source>
            <translation>连接的服务器没有提供 API 关键偏好。</translation>
        </message>
        <message>
            <source>Connection changes are available for direct server connections only. For a proxy or a different externally mapped port, use independent server access.</source>
            <translation>连接变更仅适用于直接服务器连接,对于一个代理或另一个外部地图端口,请使用独立的服务器访问。</translation>
        </message>
        <message>
            <source>Delete the selected server's API key? It will immediately stop working.</source>
            <translation>删除所选择的服务器的 API 密钥? 它会立即停止工作。</translation>
        </message>
        <message>
            <source>Generate an API key for the selected server?</source>
            <translation>为所选择的服务器创建 API 密钥?</translation>
        </message>
        <message>
            <source>Rotate the selected server's API key? The existing key will immediately stop working.</source>
            <translation>旋转所选择的服务器的API密钥?现有密钥将立即停止工作。</translation>
        </message>
        <message>
            <source>

This action takes effect immediately; Cancel in Preferences cannot undo it.</source>
            <translation>

此行动即时生效;在偏好中取消不能取消。</translation>
        </message>
        <message>
            <source>Invalid Dynamic DNS settings</source>
            <translation>无效的Dynamic DNS设置</translation>
        </message>
        <message>
            <source>Select a supported provider and enter a valid domain name, username and password (at least four characters each for the credentials).</source>
            <translation>选择支持的提供商,并输入有效的域名、用户名和密码(至少为每个身份证的四个字符)。</translation>
        </message>
        <message>
            <source>Change Dynamic DNS settings</source>
            <translation>更改Dynamic DNS设置</translation>
        </message>
        <message>
            <source>The selected server will manage these DNS settings. Updating its DNS record may affect access by hostname. The client does not change its saved server address or contact the DNS provider. Apply these changes?</source>
            <translation>所选服务器将管理这些 DNS 设置。更新其 DNS 记录可能影响通过主机名访问服务器。客户端不会更改已保存的服务器地址，也不会联系 DNS 提供商。是否应用这些更改？</translation>
        </message>
        <message>
            <source>Alternative WebUI</source>
            <translation>替代 WebUI</translation>
        </message>
        <message>
            <source>Enter the server directory containing the alternative WebUI.</source>
            <translation>输入包含替代 WebUI 的服务器目录。</translation>
        </message>
        <message>
            <source>Change server WebUI settings</source>
            <translation>更改服务器 WebUI 设置</translation>
        </message>
        <message>
            <source>These settings affect access to the selected server. Authentication bypass and router forwarding may expose the WebUI; changes to session and security policy may interrupt existing clients. Ensure you have independent access to the server before applying. Continue?</source>
            <translation>这些设置会影响对所选服务器的访问。绕过身份验证及路由器端口转发可能使 WebUI 暴露；更改会话和安全策略可能中断现有客户端的连接。应用前，请确保能够通过其他方式访问服务器。是否继续？</translation>
        </message>
        <message>
            <source>Rate limit on the selected server in KiB/s; 0 means unlimited.</source>
            <translation>在 KiB/s 中选择的服务器的利率限制; 0 意味着无限。</translation>
        </message>
        <message>
            <source>Schedule alternative rate limits using the connected server's local time.</source>
            <translation>使用连接服务器的本地时间安排替代利率限制。</translation>
        </message>
        <message>
            <source>Time on the connected server, not this desktop.</source>
            <translation>时间在连接的服务器上,而不是这个桌面上。</translation>
        </message>
        <message>
            <source>Days on which the connected server uses the alternative rate schedule.</source>
            <translation>连接服务器使用替代利率时间表的日期。</translation>
        </message>
        <message>
            <source>Unavailable schedule</source>
            <translation>不适用的时间表</translation>
        </message>
        <message>
            <source>The connected server has not provided a complete, valid alternative rate schedule.</source>
            <translation>连接的服务器没有提供完整的有效的替代利率时间表。</translation>
        </message>
        <message>
            <source>Time Error</source>
            <translation>时间错误</translation>
        </message>
        <message>
            <source>Reduce identifying information sent by the connected server. This does not enable a VPN or proxy or hide its IP address.</source>
            <translation>减少已连接服务器发送的身份识别信息。此功能不会启用 VPN 或代理，也不会隐藏服务器的 IP 地址。</translation>
        </message>
        <message>
            <source>Limit on the connected server; -1 means unlimited.</source>
            <translation>连接服务器的限制; -1 意味着无限。</translation>
        </message>
        <message>
            <source>Slow torrents are excluded from the active download and upload limits. The maximum active torrents limit remains a hard cap.</source>
            <translation>缓慢的 torrents 被排除在活跃的下载和上传限制中. 最大活跃的 torrents 限制仍然是一个硬封锁。</translation>
        </message>
        <message>
            <source>Download threshold in KiB/s on the connected server.</source>
            <translation>在连接的服务器上下载 KiB/s 的边界。</translation>
        </message>
        <message>
            <source>Upload threshold in KiB/s on the connected server.</source>
            <translation>在连接的服务器上加载 KiB/s 的边界。</translation>
        </message>
        <message>
            <source>Inactivity timer in seconds on the connected server.</source>
            <translation>在连接的服务器上数秒的无活动时间表。</translation>
        </message>
        <message>
            <source>Global limit on the connected server; uncheck to disable.</source>
            <translation>连接服务器的全球限制;不检查禁用。</translation>
        </message>
        <message>
            <source>Action performed by the remote server when its configured seeding limits are reached.</source>
            <translation>由远程服务器执行的操作,当其配置的种植限制达到时。</translation>
        </message>
        <message>
            <source>Match any or all enabled seeding limits on the connected server.</source>
            <translation>匹配连接服务器上的任何或所有允许的种植限制。</translation>
        </message>
        <message>
            <source>Unknown seeding-limit action</source>
            <translation>未知的种子限制行动</translation>
        </message>
        <message>
            <source>The connected server has not supplied a valid action. Do not enable or change active limits until its action is known.</source>
            <translation>连接的服务器没有提供有效的操作 不要允许或更改活跃限制,直到其行动已知。</translation>
        </message>
        <message>
            <source>Change automatic torrent removal</source>
            <translation>更改自动 torrent 移除</translation>
        </message>
        <message>
            <source>The connected server may automatically remove torrents%1 when these limits are met, including existing torrents using global limits. These actions can occur even when qBittorrent Remote is closed. Apply changes?</source>
            <translation>达到这些限制时，已连接的服务器可能自动移除种子%1，包括使用全局限制的现有种子。即使 qBittorrent Remote 已关闭，这些操作也可能发生。是否应用更改？</translation>
        </message>
        <message>
            <source> and delete their downloaded files</source>
            <translation> 删除下载的文件</translation>
        </message>
        <message>
            <source>Append trackers to new downloads on the connected server. Known private torrents are excluded by the server, but trackers may be contacted during magnet metadata retrieval before privacy is known.</source>
            <translation>向已连接服务器上的新下载添加 Tracker。服务器会排除已知的私有种子，但在获取磁力链接元数据、尚未确定私有状态时，仍可能联系 Tracker。</translation>
        </message>
        <message>
            <source>One tracker URL per line. Preserve blank lines separating tiers.</source>
            <translation>1 跟踪器 URL 每行. 保留分离第三方的白线。</translation>
        </message>
        <message>
            <source>The connected server fetches this list and appends trackers to new downloads.</source>
            <translation>连接的服务器捕获了这个列表,并将跟踪器添加到新的下载。</translation>
        </message>
        <message>
            <source>Tracker-list source fetched by the connected server, not this desktop.</source>
            <translation>跟踪列表源由连接的服务器,而不是这个桌面。</translation>
        </message>
        <message>
            <source>Fetched trackers (last reported by server)</source>
            <translation>折叠跟踪器(最近由服务器报告)</translation>
        </message>
        <message>
            <source>Read-only list from the last server preferences response. The server fetches asynchronously; reopen Preferences for a fresh snapshot.</source>
            <translation>从最后一个服务器偏好回复中阅读单列表. 服务器无同步捕获; 重新打开新鲜的截图的偏好。</translation>
        </message>
        <message>
            <source>The connected server has not supplied a fetched tracker list.</source>
            <translation>连接的服务器没有提供一个被抓住的跟踪列表。</translation>
        </message>
        <message>
            <source>Unavailable tracker settings</source>
            <translation>不适用的跟踪器设置</translation>
        </message>
        <message>
            <source>The connected server has not provided the associated tracker list or source URL.</source>
            <translation>连接的服务器没有提供相关的跟踪列表或源 URL。</translation>
        </message>
        <message>
            <source>Peer connection protocol used by the connected server.</source>
            <translation>Peer 连接协议由连接服务器使用。</translation>
        </message>
        <message>
            <source>Incoming BitTorrent port on the connected server, not its Web API port. Set to 0 (Any) to let the server select an unused port.</source>
            <translation>接入 BitTorrent 端口在连接的服务器上,而不是它的 Web API 端口. 设置为 0 (任何) 让服务器选择未使用的端口。</translation>
        </message>
        <message>
            <source>Request UPnP / NAT-PMP forwarding for the connected server's BitTorrent port.</source>
            <translation>请求 UPnP / NAT-PMP 传输连接服务器的 BitTorrent 端口。</translation>
        </message>
        <message>
            <source>Limit on the selected server. Uncheck for unlimited.</source>
            <translation>在选择的服务器上限制. Uncheck for unlimited.</translation>
        </message>
        <message>
            <source>This setting is unavailable from the connected server. Displayed values are not live.</source>
            <translation>此设置无法从连接的服务器中获取,显示的值不存在。</translation>
        </message>
        <message>
            <source>SAM bridge host as seen by the connected server, not this desktop.</source>
            <translation>SAM桥主机是由连接的服务器看到的,而不是这个桌面。</translation>
        </message>
        <message>
            <source>SAM bridge port on the connected server's network.</source>
            <translation>连接服务器网络上的 SAM 桥梁端口。</translation>
        </message>
        <message>
            <source>Mixed mode allows I2P torrents to discover and connect to regular IP peers. This does not provide anonymization.</source>
            <translation>混合模式允许 I2P 种子发现普通 IP 对等节点并与其连接。此模式不提供匿名保护。</translation>
        </message>
        <message>
            <source>Enable I2P peer exchange on the server. Requires libtorrent 2.1 or later and a server restart; changing this preference does not restart the server.</source>
            <translation>允许 I2P 服务器上的交换,需要 libtorrent 2.1 或更晚,并重新启动服务器;更改此偏好不会重新启动服务器。</translation>
        </message>
        <message>
            <source>Checking server libtorrent version...</source>
            <translation>查看服务器 libtorrent 版本</translation>
        </message>
        <message>
            <source>Server libtorrent version could not be verified.</source>
            <translation>服务器 libtorrent 版本无法验证。</translation>
        </message>
        <message>
            <source>Unavailable for server libtorrent %1.</source>
            <translation>不适用于服务器 libtorrent %1。</translation>
        </message>
        <message>
            <source>I2P PeX requires server libtorrent 2.1 or later.</source>
            <translation>I2P PeX 需要 libtorrent 2.1 或更高版本的服务器。</translation>
        </message>
        <message>
            <source>Proxy host as seen by the connected server.</source>
            <translation>Proxy 主机如连接服务器所看到的。</translation>
        </message>
        <message>
            <source>If checked, hostname lookups are done via the proxy.</source>
            <translation>如果检查,主机名称搜索通过proxy进行。</translation>
        </message>
        <message>
            <source>Otherwise, the proxy server is only used for tracker connections.</source>
            <translation>否则,proxy 服务器仅用于跟踪连接。</translation>
        </message>
        <message>
            <source>RSS feeds will use proxy.</source>
            <translation>RSS feed 将使用 proxy。</translation>
        </message>
        <message>
            <source>Search engine, software updates or anything else on the server will use proxy.</source>
            <translation>搜索引擎、软件更新或服务器上的其他任何东西都会使用proxy。</translation>
        </message>
        <message>
            <source>Absolute IP filter file path on the connected server. Browse remotely, select a mapped NAS file, or enter the server path.</source>
            <translation>连接服务器上的绝对 IP 过滤文件路径 远程浏览,选择地图的 NAS 文件,或输入服务器路径。</translation>
        </message>
        <message>
            <source>All supported filters (*.dat *.p2p *.p2b);;.dat (*.dat);;.p2p (*.p2p);;.p2b (*.p2b)</source>
            <translation>所有支持的过滤器 (*.dat *.p2p *.p2b); .dat (*.dat); .p2p (*.p2p); .p2b (*.p2b)</translation>
        </message>
        <message>
            <source>The Web API has no explicit filter reload operation. Reload on the server itself.</source>
            <translation>Web API 没有明确的过滤器重新加载操作. 在服务器本身重新加载。</translation>
        </message>
        <message>
            <source>Edit manually banned addresses on the selected server. Changes are staged until Apply or OK.</source>
            <translation>在选择的服务器上手动编辑禁止的地址. 变更在应用或OK之前进行。</translation>
        </message>
        <message>
            <source>Unavailable filter path</source>
            <translation>不适用过滤路径</translation>
        </message>
        <message>
            <source>The server has not reported a usable IP filter path.</source>
            <translation>服务器没有找到可用的 IP 过滤路径。</translation>
        </message>
        <message>
            <source>Invalid filter path</source>
            <translation>无效过滤路径</translation>
        </message>
        <message>
            <source>Enter an absolute server file path, or choose a mapped local NAS filter file.</source>
            <translation>输入一个绝对的服务器文件路径,或者选择一个地图的NAS过滤文件。</translation>
        </message>
        <message>
            <source>Directory on the connected server, not this desktop.</source>
            <translation>连接的服务器上的目录,而不是这个桌面。</translation>
        </message>
        <message>
            <source>Show the desktop Add Torrent options dialog. Otherwise add to the active server using its defaults.</source>
            <translation>显示桌面 添加 Torrent 选项对话. 否则,使用默认选项添加到活跃的服务器。</translation>
        </message>
        <message>
            <source>Request activation of the Add Torrent window. The desktop compositor may decline.</source>
            <translation>请求启用添加 Torrent 窗口. 桌面编辑器可能会下降。</translation>
        </message>
        <message>
            <source>Ask before merging trackers for a manually added duplicate. When unchecked, use the selected server's merge setting.</source>
            <translation>手动添加重复种子时，在合并 Tracker 前询问。取消勾选后，将使用所选服务器的合并设置。</translation>
        </message>
        <message>
            <source>Warning: this permanently deletes the original .torrent files selected on this computer, not downloaded content. Files are removed after the selected server confirms their addition. Cancelled files are removed only if you explicitly cancel the Add Torrent dialog and allow deletion. Use Do not delete .torrent file to retain the originals.</source>
            <translation>警告:此永久删除原始 .torrent 在此计算机上选择的文件,未下载的内容. 文件在选择的服务器确认其添加后被删除. 被取消的文件仅被删除,如果您明确取消添加 Torrent 对话并允许删除。 .torrent 文件保留原件。</translation>
        </message>
        <message>
            <source>Local desktop preference. Preserve the original torrent-relative folders when saving remote files, including a single selected file. Does not affect server downloads.</source>
            <translation>地方桌面偏好. 保存原始 torrent 相关文件夹,当保存远程文件,包括一个单个选定的文件. 不影响服务器下载。</translation>
        </message>
        <message>
            <source>Server default for duplicate torrents. Private torrents are never merged.</source>
            <translation>服务器默认可复制 torrents. 隐私 torrents 永远不会合并。</translation>
        </message>
        <message>
            <source>Files matching any filter will have their priority automatically set to "Do not download".
Use newlines to separate entries. Wildcards: * (zero or more characters), ? (one character), [...] (character set).
Examples: *.exe, readme.txt, ?.txt, readme[0-9].txt.</source>
            <translation>匹配任何过滤器的文件将自动设置“不要下载”的优先事项。
使用新字符分开输入. Wildcards: * (零或多个字符), ? (一个字符), [...] (字符集)。
例如: *.exe, readme.txt, .txt, readme[0-9].txt。</translation>
        </message>
        <message>
            <source>Files whose name has no extension (e.g. 'readme', 'setup.') will have their priority automatically set to "Do not download".</source>
            <translation>其名称没有扩展的文件(例如“阅读”,“设置”)将自动设置“不要下载”的优先事项。</translation>
        </message>
        <message>
            <source>SMTP host or host:port, accessed from the connected server.</source>
            <translation>SMTP 主机或主机:端口,从连接的服务器访问。</translation>
        </message>
        <message>
            <source>Use SSL connection</source>
            <translation>使用 SSL 连接</translation>
        </message>
        <message>
            <source>Programs run on the connected server, not this desktop, even when qBittorrent Remote is closed.</source>
            <translation>程序在连接的服务器上运行,而不是这个桌面上,即使 qBittorrent Remote 关闭。</translation>
        </message>
        <message>
            <source>    %N: Torrent name</source>
            <translation>    %N: Torrent 名称</translation>
        </message>
        <message>
            <source>    %L: Category</source>
            <translation>    %L: 类别</translation>
        </message>
        <message>
            <source>    %G: Tags (separated by comma)</source>
            <translation>    %G:标签(由comma分开)</translation>
        </message>
        <message>
            <source>    %F: Content path (same as root path for multifile torrent)</source>
            <translation>    %F:内容路径(与多元流的根路径相同)</translation>
        </message>
        <message>
            <source>    %R: Root path (first torrent subdirectory path)</source>
            <translation>    %R:根路(第一个转折点子路)</translation>
        </message>
        <message>
            <source>    %D: Save path</source>
            <translation>    %D:保存路径</translation>
        </message>
        <message>
            <source>    %C: Number of files</source>
            <translation>    %C:文件数量</translation>
        </message>
        <message>
            <source>    %Z: Torrent size (bytes)</source>
            <translation>    %Z: Torrent 尺寸(比特)</translation>
        </message>
        <message>
            <source>    %T: Current tracker</source>
            <translation>    %T:当前跟踪器</translation>
        </message>
        <message>
            <source>    %I: Info hash v1 (or '-' if unavailable)</source>
            <translation>    %I: Info hash v1 (或“-” 如果不可用)</translation>
        </message>
        <message>
            <source>    %J: Info hash v2 (or '-' if unavailable)</source>
            <translation>    %J: Info hash v2 (或如果不可用)</translation>
        </message>
        <message>
            <source>    %K: Torrent ID (either sha-1 info hash for v1 torrent or truncated sha-256 info hash for v2/hybrid torrent)</source>
            <translation>    %K: Torrent ID(或 sha-1 info hash for v1 torrent 或 truncated sha-256 info hash for v2/hybrid torrent)</translation>
        </message>
        <message>
            <source>    %M: Comment (on servers supporting this parameter)</source>
            <translation>    %M:评论(支持此参数的服务器)</translation>
        </message>
        <message>
            <source>Tip: Encapsulate parameter with quotation marks to avoid text being cut off at whitespace (e.g., "%N")</source>
            <translation>提示：使用引号将参数扩起以防止文本被空白符分割（例如："%N"）</translation>
        </message>
        <message>
            <source>Apply the changed email settings before sending a test email.</source>
            <translation>在发送测试电子邮件之前,应用更改的电子邮件设置。</translation>
        </message>
        <message>
            <source>Ask the connected server to send a test email using its saved settings.</source>
            <translation>请连接服务器通过其保存设置发送测试电子邮件。</translation>
        </message>
        <message>
            <source>Remove the server's backup .torrent metadata when a torrent is removed.</source>
            <translation>删除服务器的备份 .torrent 数据,当一个 torrent 被删除时。</translation>
        </message>
        <message>
            <source>Legacy server export: uncheck and Apply to clear the server's saved destination.</source>
            <translation>Legacy server export: uncheck and Apply to clear the server’s saved destination. 继承服务器的出口:不检查并应用,以清除服务器的保存目的地。</translation>
        </message>
        <message>
            <source>Server watched folders. The Web API exposes only monitored directories and save destinations.</source>
            <translation>服务器观看文件夹. Web API 仅显示监控的目录,并保存目的地。</translation>
        </message>
        <message>
            <source>Legacy server export: disabling and applying clears the saved server destination.</source>
            <translation>继承服务器出口:禁用和应用清除保存的服务器目的地。</translation>
        </message>
        <message>
            <source>Absolute directory on the connected server, or choose a mapped local NAS directory.</source>
            <translation>连接服务器上的绝对目录,或者选择地图的本地 NAS 目录。</translation>
        </message>
        <message>
            <source>Copy .torrent files to:</source>
            <translation>将 .torrent 文件复制到:</translation>
        </message>
        <message>
            <source>When torrent finished move backup to:</source>
            <translation>种子完成后，将备份移动到：</translation>
        </message>
        <message>
            <source>Copy .torrent files for finished downloads to:</source>
            <translation>复制 .torrent 文件完成下载到:</translation>
        </message>
        <message>
            <source>Download destination</source>
            <translation>下载目的地</translation>
        </message>
        <message>
            <source>Watched folder</source>
            <translation>观看文件夹</translation>
        </message>
        <message>
            <source>Default save path</source>
            <translation>默认保存路径</translation>
        </message>
        <message>
            <source>Only server paths and download destinations are available through the Web API.</source>
            <translation>只有服务器路径和下载目的地通过Web API可用。</translation>
        </message>
        <message>
            <source>Watched folder settings are unavailable from the selected server.</source>
            <translation>观看的文件夹设置无法从所选择的服务器中获取。</translation>
        </message>
        <message>
            <source>Watched folder options</source>
            <translation>查看文件夹选项</translation>
        </message>
        <message>
            <source>Custom save path</source>
            <translation>自定义保存路径</translation>
        </message>
        <message>
            <source>The server's legacy Web API cannot reset an existing explicit destination to the default save path.</source>
            <translation>服务器的遗产 Web API 无法重新设置现有明确目的地到默认保存路径。</translation>
        </message>
        <message>
            <source>Watched folder:</source>
            <translation>观看文件夹:</translation>
        </message>
        <message>
            <source>Download destination:</source>
            <translation>下载目的地:</translation>
        </message>
        <message>
            <source>Custom save path:</source>
            <translation>自定义保存路径：</translation>
        </message>
        <message>
            <source>Invalid server directory</source>
            <translation>Invalid 服务器目录</translation>
        </message>
        <message>
            <source>Enter an absolute server directory without relative components, and do not duplicate an existing watched folder.</source>
            <translation>输入没有相对组件的绝对服务器目录,不要复制现有观看文件夹。</translation>
        </message>
        <message>
            <source>Absolute directory on the connected server. Type a server path, browse remotely, or select a mapped local NAS directory.</source>
            <translation>连接服务器上的绝对目录 输入服务器路径,远程浏览,或选择地图的本地 NAS 目录。</translation>
        </message>
        <message>
            <source>Pre-allocate files on the connected server's disk before downloading.</source>
            <translation>在下载之前将文件提前分配到连接服务器的磁盘上。</translation>
        </message>
        <message>
            <source>The server appends .!qB to incomplete files. Changing this may rename existing incomplete files.</source>
            <translation>服务器将 .!qB 添加到不完整的文件. 更改此可能改名现有不完整的文件。</translation>
        </message>
        <message>
            <source>Keep unselected files in the server's .unwanted folder.</source>
            <translation>将未选择的文件保留在服务器的 . 不需要的文件夹中。</translation>
        </message>
        <message>
            <source>Default management mode for newly added torrents on the server.</source>
            <translation>默认管理模式为服务器上新增的托伦特。</translation>
        </message>
        <message>
            <source>When a torrent category changes, relocate it or switch it to Manual Mode.</source>
            <translation>当一个 torrent 类别发生变化时,将其移动或转换为手动模式。</translation>
        </message>
        <message>
            <source>When a default save or incomplete path changes, relocate affected torrents or switch them to Manual Mode.</source>
            <translation>当默认保存或不完整的路径变化时,转移受影响的旋转器或将其转换为手动模式。</translation>
        </message>
        <message>
            <source>When a category save path changes, relocate affected torrents or switch them to Manual Mode.</source>
            <translation>当一个类别保存路径变化时,转移受影响的旋转器或将其转换为手动模式。</translation>
        </message>
        <message>
            <source>Resolve relative save paths against the category path instead of the default path.</source>
            <translation>解决相对保存路径与类别路径相反而不是默认路径。</translation>
        </message>
        <message>
            <source>Missing server command</source>
            <translation>失去服务器命令</translation>
        </message>
        <message>
            <source>Enter a supported, non-empty server command before enabling an external program.</source>
            <translation>在启用外部程序之前输入支持的,不空的服务器命令。</translation>
        </message>
        <message>
            <source>Change server external programs</source>
            <translation>更改服务器外部程序</translation>
        </message>
        <message>
            <source>These commands will run on the connected server when the configured torrent events occur, even when this application is closed. Verify the commands and server paths. Apply these changes?</source>
            <translation>配置的种子事件发生时，这些命令将在已连接的服务器上执行，即使本应用程序已关闭也是如此。请核实命令及服务器路径。是否应用这些更改？</translation>
        </message>
        <message>
            <source>Enter an absolute directory on the connected server, or choose a mapped local NAS directory.</source>
            <translation>在连接的服务器上输入一个绝对的目录,或者选择一个地图的NAS目录。</translation>
        </message>
        <message>
            <source>Unsupported watched folder change</source>
            <translation>未支持的观看文件夹变更</translation>
        </message>
        <message>
            <source>The legacy server API cannot reset an existing explicit destination to the default save path.</source>
            <translation>继承服务器 API 无法将现有明确目的地重新设置到默认保存路径。</translation>
        </message>
        <message>
            <source>Change watched folders</source>
            <translation>更改观看文件夹</translation>
        </message>
        <message>
            <source>The selected server will start monitoring new folders and stop monitoring removed folders. Existing .torrent files in monitored folders may be added automatically. Only folder paths and save destinations are exposed by the Web API. Apply these changes?</source>
            <translation>所选服务器将开始监视新文件夹，并停止监视从列表移除的文件夹。受监视文件夹中已有的 .torrent 文件可能被自动添加。Web API 仅提供文件夹路径及保存目标。是否应用这些更改？</translation>
        </message>
        <message>
            <source>Change server download locations</source>
            <translation>更改服务器下载位置</translation>
        </message>
        <message>
            <source>These settings affect the connected server. Depending on its torrent management policies, existing torrents may be relocated or switched to Manual Mode. The server performs those changes, even if this application is closed. Apply these settings?</source>
            <translation>这些设置会影响已连接的服务器。根据种子管理策略，现有种子可能被移动或切换至手动模式。即使本应用程序已关闭，服务器也会执行这些更改。是否应用这些设置？</translation>
        </message>
        <message>
            <source>Not supported or not verified for the connected server's build.</source>
            <translation>未支持或未验证连接服务器的构建。</translation>
        </message>
        <message>
            <source>Choose a random port between 1024 and 65535. Apply to change the server.</source>
            <translation>在 1024 至 65535. 之间选择随机端口,请申请更改服务器。</translation>
        </message>
        <message>
            <source>The connected server does not expose a supported listening port.</source>
            <translation>连接的服务器不会显示支持的听力端口。</translation>
        </message>
        <message>
            <source>Server settings: %1 (disconnected)</source>
            <translation>服务器设置: %1(不连接)</translation>
        </message>
        <message>
            <source>Server</source>
            <translation>服务器</translation>
        </message>
        <message>
            <source>The server disconnected. The test email request could not be confirmed.</source>
            <translation>服务器已关闭. 测试电子邮件请求无法确认。</translation>
        </message>
        <message>
            <source>The selected server disconnected. The update could not be confirmed.</source>
            <translation>选择的服务器已关闭,更新无法确认。</translation>
        </message>
        <message>
            <source>Cannot confirm server preferences</source>
            <translation>无法确认服务器偏好</translation>
        </message>
        <message>
            <source>Not yet available from the selected server. This is not a live value.</source>
            <translation>从所选择的服务器尚未提供,这不是现场价值。</translation>
        </message>
        <message>
            <source>Local desktop preference. Does not change any server settings.</source>
            <translation>局部桌面偏好. 不改变任何服务器设置。</translation>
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
            <source>Maximum directory depth when loading torrents</source>
            <translation>加载 torrents 时最大目录深度</translation>
        </message>
        <message>
            <source> s</source>
            <translation> 秒</translation>
        </message>
        <message>
            <source>Invalid filesystem mapping</source>
            <translation>缺陷文件系统地图</translation>
        </message>
        <message>
            <source>Local mount check</source>
            <translation>本地挂载检查</translation>
        </message>
        <message>
            <source>The local directory is currently accessible: %1
This does not verify that the remote server can access its mapping.</source>
            <translation>当前可以访问本地目录：%1
这不能确认远程服务器能够访问对应目录。</translation>
        </message>
        <message>
            <source>The local directory is not accessible: %1
You can keep the mapping for a share that is mounted later.</source>
            <translation>无法访问本地目录：%1
您可以保留此映射，供以后挂载的共享目录使用。</translation>
        </message>
        <message>
            <source>The server is no longer available. Reopen Preferences after reconnecting.</source>
            <translation>服务器不再可用 重新打开重新连接后的偏好。</translation>
        </message>
        <message>
            <source>Apply connection settings separately</source>
            <translation>单独应用连接设置</translation>
        </message>
        <message>
            <source>Revert the other remote edits and apply them separately from connection changes.</source>
            <translation>转换其他远程编辑,并将其单独应用于连接变更。</translation>
        </message>
        <message>
            <source>Apply or revert local settings separately before changing the connection.</source>
            <translation>在更改连接之前,单独应用或转换本地设置。</translation>
        </message>
        <message>
            <source>Invalid WebUI security settings</source>
            <translation>Invalid WebUI 安全设置</translation>
        </message>
        <message>
            <source>The server does not expose its allowed domain list.</source>
            <translation>服务器不显示其允许的域名列表。</translation>
        </message>
        <message>
            <source>Enter domain names or wildcard patterns separated by semicolons, not URLs.</source>
            <translation>请输入以分号分隔的域名或通配符模式，而不是 URL。</translation>
        </message>
        <message>
            <source>The allowed domains do not include the current server hostname (%1).</source>
            <translation>允许的域不包含当前服务器主机名称(%1)。</translation>
        </message>
        <message>
            <source>The server does not expose its custom HTTP headers.</source>
            <translation>服务器不显示其自定义 HTTP 标题。</translation>
        </message>
        <message>
            <source>Enter a valid HTTP header name and value separated by a colon on each line.</source>
            <translation>输入一个有效的 HTTP 标题名称和值,分为每个行中的一个列。</translation>
        </message>
        <message>
            <source>The server does not expose its trusted proxy list.</source>
            <translation>服务器不会显示其可靠的proxy列表。</translation>
        </message>
        <message>
            <source>Enter valid proxy IP addresses or CIDR subnets separated by semicolons.</source>
            <translation>输入有效的代理 IP 地址或 CIDR 子网,分为半分子。</translation>
        </message>
        <message>
            <source>Specify at least one trusted proxy IP address or subnet.</source>
            <translation>指定至少一个可靠的代理 IP 地址或子网。</translation>
        </message>
        <message>
            <source>Invalid connection settings</source>
            <translation>无效连接设置</translation>
        </message>
        <message>
            <source>Enter a valid bind IP or *, a username of at least three characters without a colon, a new password of at least six characters if changing it, and server certificate/key paths for HTTPS.</source>
            <translation>输入有效的连接 IP 或 *,至少有三个字符的用户名,没有列,如果更改,至少有六个字符的新密码,以及服务器证书/关键路径为 HTTPS。</translation>
        </message>
        <message>
            <source>Change server connection</source>
            <translation>更改服务器连接</translation>
        </message>
        <message>
            <source>These WebUI security settings can interrupt access or affect other clients. Trust only proxies you control. A fresh login at %1 will verify continued access; the saved endpoint and credentials will not be changed. Ensure you have independent recovery access.%2

Continue?</source>
            <translation>这些 WebUI 安全设置可能会阻止访问或影响其他客户。 信任只会阻止您控制。 %1 将验证持续访问;保存的终点和认证不会被更改。%2

继续吗?</translation>
        </message>
        <message>
            <source>This will change the selected server's WebUI settings and close Preferences after a verified reconnect. The new connection will use %1. Ensure this is the same server and that you have independent access to restore its settings if the change fails. The saved profile will not be changed until a fresh connection confirms the requested values.%2

Continue?</source>
            <translation>这将改变所选择的服务器 WebUI 设置和关闭 经过验证重新连接后偏好. 新连接将使用 %1确保这是相同的服务器,并且您有独立的访问,以恢复其设置,如果更改失败,保存的个人资料不会被更改,直到新连接确认所需值。%2

继续吗?</translation>
        </message>
        <message>
            <source>

HTTP transmits login credentials without TLS protection.</source>
            <translation>

HTTP 无 TLS 保护传输登录认证。</translation>
        </message>
        <message>
            <source>Verify server login</source>
            <translation>查看Login服务器</translation>
        </message>
        <message>
            <source>Enter the password for the new connection (blank only if authentication is bypassed):</source>
            <translation>输入新连接的密码(仅在身份验证过时白色):</translation>
        </message>
        <message>
            <source>Password required</source>
            <translation>需要密码</translation>
        </message>
        <message>
            <source>Enter the password for the new connection.</source>
            <translation>输入新连接的密码。</translation>
        </message>
        <message>
            <source>Verify new WebUI certificate</source>
            <translation>查看新 WebUI 证书</translation>
        </message>
        <message>
            <source>Verify this certificate independently before sending credentials to the changed endpoint.</source>
            <translation>在向更改的终点发送认证之前,独立检查此证书。</translation>
        </message>
        <message>
            <source>Endpoint: %1
SHA-256: %2
%3</source>
            <translation>终点:%1
SHA-256: %2
%3</translation>
        </message>
        <message>
            <source>Cannot verify connection change</source>
            <translation>无法验证连接变更</translation>
        </message>
        <message>
            <source>%1

The saved profile is unchanged. The server may already have applied some changes. Use independent server access or File → Reconnect to recover; do not assume the old settings were restored.</source>
            <translation>%1

保存的个人资料是不可改变的. 服务器可能已经实施了一些更改. 使用独立的服务器访问或文件 → 重新连接恢复; 不要假设旧设置已恢复。</translation>
        </message>
        <message>
            <source>Tray required</source>
            <translation>Tray 需要</translation>
        </message>
        <message>
            <source>A hidden startup window requires an enabled, available system tray. Choose Normal or Minimized instead.</source>
            <translation>一个隐藏的启动窗口需要启用,可用的系统跟踪,选择正常或最小。</translation>
        </message>
        <message>
            <source>Cannot save Remote Paths</source>
            <translation>无法保存遥远的路径</translation>
        </message>
        <message>
            <source>Could not change autostart</source>
            <translation>不能改变开车</translation>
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
            <source>Coalesce reads &amp; writes</source>
            <translation>合并读写</translation>
        </message>
        <message>
            <source> %</source>
            <translation> %</translation>
        </message>
        <message>
            <source>uTP-TCP mixed mode algorithm</source>
            <translation>UTP-TCP 混合模式算法</translation>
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
            <source>Attach "Add new torrent" dialog to main window</source>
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
            <translation>与对等节点连接的区分服务代码点 (DSCP)</translation>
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
            <source>Download tracker's favicon</source>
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
            <translation>peer 进出断开间隔</translation>
        </message>
        <message>
            <source>Peer turnover disconnect percentage</source>
            <translation>peer 进出断开百分比</translation>
        </message>
        <message>
            <source>Peer turnover threshold percentage</source>
            <translation>peer 进出阈值百分比</translation>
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
            <translation>Torrent 内容删除模式</translation>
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
            <source>RSS — %1</source>
            <translation>RSS — %1</translation>
        </message>
    </context>
    <context>
        <name>RemoteRssWidget</name>
        <message>
            <source>Rule changes are applied immediately to this server.</source>
            <translation>规则变更即时适用于此服务器。</translation>
        </message>
        <message>
            <source>New subscription...</source>
            <translation>新建订阅...</translation>
        </message>
        <message>
            <source>New folder...</source>
            <translation>新建文件夹...</translation>
        </message>
        <message>
            <source>Edit URL...</source>
            <translation>编辑 URL...</translation>
        </message>
        <message>
            <source>Refresh interval...</source>
            <translation>冷却间隔...</translation>
        </message>
        <message>
            <source>Rename / move...</source>
            <translation>改名 / 移动</translation>
        </message>
        <message>
            <source>Remove</source>
            <translation>取消</translation>
        </message>
        <message>
            <source>Refresh</source>
            <translation>清新</translation>
        </message>
        <message>
            <source>RSS Downloader...</source>
            <translation>RSS 下载器...</translation>
        </message>
        <message>
            <source>Subscriptions</source>
            <translation>订阅</translation>
        </message>
        <message>
            <source>Status</source>
            <translation>状态</translation>
        </message>
        <message>
            <source>Article</source>
            <translation>文章</translation>
        </message>
        <message>
            <source>Date</source>
            <translation>日期</translation>
        </message>
        <message>
            <source>Feed</source>
            <translation>食物</translation>
        </message>
        <message>
            <source>Mark feed(s) read</source>
            <translation>Mark Feed(s) 阅读</translation>
        </message>
        <message>
            <source>Mark article read</source>
            <translation>马克文章阅读</translation>
        </message>
        <message>
            <source>Download torrent...</source>
            <translation>下载Torrent</translation>
        </message>
        <message>
            <source>RSS reader</source>
            <translation>RSS 阅读器</translation>
        </message>
        <message>
            <source>New rule...</source>
            <translation>新规则......</translation>
        </message>
        <message>
            <source>Edit rule...</source>
            <translation>编辑规则...</translation>
        </message>
        <message>
            <source>Rename...</source>
            <translation>重命名...</translation>
        </message>
        <message>
            <source>Duplicate rule...</source>
            <translation>双重规则......</translation>
        </message>
        <message>
            <source>Import rules...</source>
            <translation>进口规则...</translation>
        </message>
        <message>
            <source>Export rules...</source>
            <translation>出口规则...</translation>
        </message>
        <message>
            <source>Matching articles</source>
            <translation>相匹配文章</translation>
        </message>
        <message>
            <source>Enabled: %1
Must contain: %2
Must not contain: %3
Episode filter: %4
Feeds: %5</source>
            <translation>启用: %1
必須包含: %2
必須不包含: %3
片段过滤器: %4
标签: %5</translation>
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
            <source>Automatic downloading rules</source>
            <translation>自动下载规则</translation>
        </message>
        <message>
            <source>Reload</source>
            <translation>重新充电</translation>
        </message>
        <message>
            <source>Server disconnected. Reopen RSS after reconnecting.</source>
            <translation>连接后重新打开 RSS。</translation>
        </message>
        <message>
            <source>RSS request failed or could not be confirmed. Reload from the server.</source>
            <translation>RSS 请求失败或无法确认。请从服务器重新加载。</translation>
        </message>
        <message>
            <source>Reading server RSS data...</source>
            <translation>阅读服务器 RSS 数据...</translation>
        </message>
        <message>
            <source>All feeds</source>
            <translation>所有食物</translation>
        </message>
        <message>
            <source>Error</source>
            <translation>错误</translation>
        </message>
        <message>
            <source>Loading</source>
            <translation>充电</translation>
        </message>
        <message>
            <source>%1 (%2)</source>
            <translation>%1 (%2)</translation>
        </message>
        <message>
            <source>All feeds (%1)</source>
            <translation>所有食物(%1)</translation>
        </message>
        <message>
            <source>Open original article</source>
            <translation>开启原创文章</translation>
        </message>
        <message>
            <source>Sending RSS change to server...</source>
            <translation>发送 RSS 转换到服务器</translation>
        </message>
        <message>
            <source>New RSS folder</source>
            <translation>新 RSS 文件夹</translation>
        </message>
        <message>
            <source>New RSS subscription</source>
            <translation>新 RSS 订阅</translation>
        </message>
        <message>
            <source>Folder name:</source>
            <translation>文件夹名：</translation>
        </message>
        <message>
            <source>Subscription name:</source>
            <translation>订阅名称:</translation>
        </message>
        <message>
            <source>URL:</source>
            <translation>网址：</translation>
        </message>
        <message>
            <source>Invalid subscription</source>
            <translation>无效订阅</translation>
        </message>
        <message>
            <source>Enter a name without backslashes and, for a feed, a valid HTTP or HTTPS URL.</source>
            <translation>输入一个名称没有背景漏洞,并在 feed 中输入一个有效的 HTTP 或 HTTPS URL。</translation>
        </message>
        <message>
            <source>Edit feed URL</source>
            <translation>编辑 feed URL</translation>
        </message>
        <message>
            <source>Feed URL:</source>
            <translation>点击 URL:</translation>
        </message>
        <message>
            <source>Invalid feed URL</source>
            <translation>不合格的 feed URL</translation>
        </message>
        <message>
            <source>Use a valid HTTP or HTTPS URL.</source>
            <translation>使用有效的 HTTP 或 HTTPS URL。</translation>
        </message>
        <message>
            <source>Feed refresh interval</source>
            <translation>食用新鲜间隔</translation>
        </message>
        <message>
            <source>Use global interval</source>
            <translation>使用全球间隔</translation>
        </message>
        <message>
            <source>Refresh interval (seconds):</source>
            <translation>冷却间隔(秒):</translation>
        </message>
        <message>
            <source>Rename or move subscription</source>
            <translation>改名或移动订阅</translation>
        </message>
        <message>
            <source>Destination path (backslash separates folders):</source>
            <translation>目的地路径(backslash 分开文件夹):</translation>
        </message>
        <message>
            <source>Remove RSS subscription</source>
            <translation>删除 RSS 订阅</translation>
        </message>
        <message>
            <source>Remove the selected subscription or folder and its articles from this server? Existing torrents will not be removed.</source>
            <translation>从此服务器中删除所选择的订阅或文件夹及其文章? 现有 torrents 不会被删除。</translation>
        </message>
        <message>
            <source>Download RSS torrent</source>
            <translation>首頁 〉外文書 〉西洋文學 〉RSS torrent</translation>
        </message>
        <message>
            <source>Add this article's torrent to the selected server using its default torrent settings?</source>
            <translation>使用默认的 torrent 设置将本文的 torrent 添加到所选择的服务器?</translation>
        </message>
        <message>
            <source>New RSS rule</source>
            <translation>新 RSS 规则</translation>
        </message>
        <message>
            <source>Rule name:</source>
            <translation>规则名称:</translation>
        </message>
        <message>
            <source>RSS rule</source>
            <translation>RSS 规则</translation>
        </message>
        <message>
            <source>A rule with that name already exists.</source>
            <translation>这个名字的规则已经存在了。</translation>
        </message>
        <message>
            <source>RSS rule — %1</source>
            <translation>RSS 规则 — %1</translation>
        </message>
        <message>
            <source>Enabled</source>
            <translation>启用</translation>
        </message>
        <message>
            <source>Use regular expressions</source>
            <translation>使用正则表达式</translation>
        </message>
        <message>
            <source>Must contain</source>
            <translation>必须包含</translation>
        </message>
        <message>
            <source>Must not contain</source>
            <translation>不得包含</translation>
        </message>
        <message>
            <source>Episode filter</source>
            <translation>集片 Filter</translation>
        </message>
        <message>
            <source>Smart episode filter</source>
            <translation>智能节目过滤器</translation>
        </message>
        <message>
            <source>Ignore subsequent matches for days</source>
            <translation>忽略后续比赛几天</translation>
        </message>
        <message>
            <source>Rule priority is unavailable on this server.</source>
            <translation>优先规则不适用于此服务器。</translation>
        </message>
        <message>
            <source>Priority</source>
            <translation>优先级</translation>
        </message>
        <message>
            <source>Unavailable feed %1</source>
            <translation>可用的食物 %1</translation>
        </message>
        <message>
            <source>Affected feeds</source>
            <translation>受影响的食物</translation>
        </message>
        <message>
            <source>Torrent options...</source>
            <translation>多伦多选项...</translation>
        </message>
        <message>
            <source>Unchanged torrent options and match history are preserved.</source>
            <translation>未改变的托伦特选项和比赛历史被保留。</translation>
        </message>
        <message>
            <source>Invalid rule</source>
            <translation>残疾规则</translation>
        </message>
        <message>
            <source>Check the regular expressions.</source>
            <translation>检查常规表达式。</translation>
        </message>
        <message>
            <source>Enable RSS rule</source>
            <translation>启用 RSS 规则</translation>
        </message>
        <message>
            <source>This rule may automatically add matching torrents on the server. Save it?</source>
            <translation>此规则可能在服务器上自动添加匹配的种子。是否保存？</translation>
        </message>
        <message>
            <source>RSS rule torrent options</source>
            <translation>RSS 规则 torrent 选项</translation>
        </message>
        <message>
            <source>Server default</source>
            <translation>服务器默认设置</translation>
        </message>
        <message>
            <source>Category:</source>
            <translation>分类：</translation>
        </message>
        <message>
            <source>Remote save path:</source>
            <translation>远程保存路径:</translation>
        </message>
        <message>
            <source>Start torrent:</source>
            <translation>启动 Torrent：</translation>
        </message>
        <message>
            <source>Content layout:</source>
            <translation>内容布局：</translation>
        </message>
        <message>
            <source>Original</source>
            <translation>原始</translation>
        </message>
        <message>
            <source>Create subfolder</source>
            <translation>创建子文件夹</translation>
        </message>
        <message>
            <source>Do not create subfolder</source>
            <translation>不要创建字段</translation>
        </message>
        <message>
            <source>Create subfolder:</source>
            <translation>创建下文件夹:</translation>
        </message>
        <message>
            <source>Torrent management mode:</source>
            <translation>托伦特管理模式:</translation>
        </message>
        <message>
            <source>Manual</source>
            <translation>手动</translation>
        </message>
        <message>
            <source>Automatic</source>
            <translation>自动</translation>
        </message>
        <message>
            <source>Use incomplete path:</source>
            <translation>使用不完整的路径:</translation>
        </message>
        <message>
            <source>Remote incomplete path:</source>
            <translation>遥远不完整的路径:</translation>
        </message>
        <message>
            <source>Add to top of queue:</source>
            <translation>添加到队列顶部：</translation>
        </message>
        <message>
            <source>Stop condition:</source>
            <translation>停止条件：</translation>
        </message>
        <message>
            <source>None</source>
            <translation>无</translation>
        </message>
        <message>
            <source>Metadata received</source>
            <translation>已收到元数据</translation>
        </message>
        <message>
            <source>Files checked</source>
            <translation>文件已被检查</translation>
        </message>
        <message>
            <source>Seed mode:</source>
            <translation>种子模式:</translation>
        </message>
        <message>
            <source>Tags (comma separated):</source>
            <translation>标签(如分开):</translation>
        </message>
        <message>
            <source>Rules changed on the server. Review the updated list and retry.</source>
            <translation>在服务器上改变了规则. 查看更新列表和退出。</translation>
        </message>
        <message>
            <source>Rename RSS rule</source>
            <translation>名称 RSS 规则</translation>
        </message>
        <message>
            <source>New name:</source>
            <translation>新名称：</translation>
        </message>
        <message>
            <source>That name already exists.</source>
            <translation>这个名字已经存在了。</translation>
        </message>
        <message>
            <source>Duplicate RSS rule</source>
            <translation>重复 RSS 规则</translation>
        </message>
        <message>
            <source>New rule name:</source>
            <translation>新规则名称:</translation>
        </message>
        <message>
            <source> (copy)</source>
            <translation> (复印件)</translation>
        </message>
        <message>
            <source>Export RSS rules</source>
            <translation>导出 RSS 规则</translation>
        </message>
        <message>
            <source>JSON rules (*.json)</source>
            <translation>JSON 规则(JSON)</translation>
        </message>
        <message>
            <source>Could not save the rules file.</source>
            <translation>无法保存规则文件。</translation>
        </message>
        <message>
            <source>RSS rules exported. Keep the file private; it may contain feed credentials.</source>
            <translation>RSS 规则出口. 保持文件隐私; 它可能包含 feed 认证。</translation>
        </message>
        <message>
            <source>Import RSS rules</source>
            <translation>导入 RSS 规则</translation>
        </message>
        <message>
            <source>RSS rules</source>
            <translation>RSS 规则</translation>
        </message>
        <message>
            <source>Cannot read the rules file or it exceeds 32 MiB.</source>
            <translation>无法阅读规则文件或超过 32 MiB。</translation>
        </message>
        <message>
            <source>Select a valid nonempty qBittorrent JSON rules file.</source>
            <translation>选择一个有效的无空 qBittorrent JSON 规则文件。</translation>
        </message>
        <message>
            <source>Import %1 rules to this server? Existing rules with the same name may be replaced. Enabled rules may automatically add matching torrents.</source>
            <translation>是否向此服务器导入 %1 条规则？现有同名规则可能被替换。已启用的规则可能自动添加匹配的种子。</translation>
        </message>
        <message>
            <source>Remove RSS rule</source>
            <translation>取消 RSS 规则</translation>
        </message>
        <message>
            <source>Remove this automatic downloading rule from the server?</source>
            <translation>从服务器中删除此自动下载规则吗?</translation>
        </message>
        <message>
            <source>No matching articles.</source>
            <translation>没有匹配的文章。</translation>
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
            <source>TLS certificate is missing, expired or not yet valid.</source>
            <translation>TLS 证书缺失、已过期或尚未生效。</translation>
        </message>
        <message>
            <source>TLS certificate rejected: a verification error cannot be overridden.</source>
            <translation>TLS 证书被拒绝：验证错误无法忽略。</translation>
        </message>
        <message>
            <source>Legacy certificate without Subject Alternative Names; the server IP matches its Common Name. Regenerating with an IP SAN is recommended.</source>
            <translation>旧版证书没有主题备用名称 (SAN)，服务器 IP 与其通用名称 (CN) 一致。建议重新生成包含 IP SAN 的证书。</translation>
        </message>
        <message>
            <source>Certificate identity mismatch: the certificate does not identify the requested server address.</source>
            <translation>证书身份错误:证书不确定所要求的服务器地址。</translation>
        </message>
        <message>
            <source>Certificate trust declined or the certificate changed.</source>
            <translation>证书信任下降或证书变更。</translation>
        </message>
        <message>
            <source>TLS certificate is invalid or expired.</source>
            <translation>TLS 证书无效或已过期。</translation>
        </message>
        <message>
            <source>Certificate identity mismatch: the certificate does not identify the requested server IP address.</source>
            <translation>证书身份不匹配:证书不识别所要求的服务器 IP 地址。</translation>
        </message>
        <message>
            <source>The server certificate changed and was not trusted.</source>
            <translation>服务器证书改变,并未被信任。</translation>
        </message>
        <message>
            <source>This connection is already active.</source>
            <translation>这个连接已经活跃了。</translation>
        </message>
        <message>
            <source>The server URL is invalid.</source>
            <translation>服务器URL是无效的。</translation>
        </message>
        <message>
            <source>Login failed. Check your username and password.</source>
            <translation>登录失败。请检查用户名和密码。</translation>
        </message>
        <message>
            <source>The server redirected the API request. Redirects are blocked.</source>
            <translation>服务器重新引导了 API 请求. 重新引导被阻止。</translation>
        </message>
        <message>
            <source>Server synchronization denied (HTTP 403). The session may have expired or access was revoked. Reconnect to continue.</source>
            <translation>服务器同步被拒绝 (HTTP 403)。会话可能已过期，或访问权限已被撤销。请重新连接以继续。</translation>
        </message>
        <message>
            <source>Access denied (HTTP 403). Permission or session validity could not be confirmed.</source>
            <translation>拒绝访问(HTTP 403) 许可或会议有效性无法确认。</translation>
        </message>
        <message>
            <source>Access denied (HTTP 403). Check server access restrictions or an authentication IP ban.</source>
            <translation>访问被拒绝（HTTP 403）。请检查服务器访问限制，或是否因身份验证而封禁了 IP 地址。</translation>
        </message>
        <message>
            <source>Server synchronization rejected (HTTP 401). The session is no longer authorized. Reconnect to continue.</source>
            <translation>服务器同步被拒绝 (HTTP 401)。会话不再获得授权。请重新连接以继续。</translation>
        </message>
        <message>
            <source>Authentication was rejected (HTTP 401).</source>
            <translation>确认已被拒绝(HTTP 401)。</translation>
        </message>
        <message>
            <source>The server could not find the requested resource (HTTP 404).</source>
            <translation>服务器无法找到所需的资源(HTTP 404)。</translation>
        </message>
        <message>
            <source>The server reported an internal error (HTTP %1).</source>
            <translation>服务器报告了内部错误(HTTP %1)。</translation>
        </message>
        <message>
            <source>The server rejected the request (HTTP %1).</source>
            <translation>服务器拒绝了请求(HTTP %1)。</translation>
        </message>
        <message>
            <source>%1 %2</source>
            <translation>%1 %2</translation>
        </message>
        <message>
            <source>TLS certificate validation failed. The certificate was not trusted.</source>
            <translation>TLS 证书验证失败。该证书未被信任。</translation>
        </message>
        <message>
            <source>Cannot reach the server: %1</source>
            <translation>无法访问服务器:%1</translation>
        </message>
        <message>
            <source>Unexpected HTTP response: %1</source>
            <translation>意外 HTTP 回复: %1</translation>
        </message>
        <message>
            <source>The server returned an empty qBittorrent version.</source>
            <translation>服务器返回了一个空的 qBittorrent 版本。</translation>
        </message>
        <message>
            <source>The server returned an empty Web API version.</source>
            <translation>服务器返回了一个空白的 Web API 版本。</translation>
        </message>
        <message>
            <source>Incompatible Web API generation %1 on qBittorrent %2. This client requires Web API v2; use a server with a v2 Web API.</source>
            <translation>不兼容的 Web API 生成 %1 在 qBittorrent %2此客户端需要 Web API v2;使用具有 v2 Web API 的服务器。</translation>
        </message>
        <message>
            <source>Invalid /sync/maindata JSON: %1</source>
            <translation>无效 /sync/maindata JSON: %1</translation>
        </message>
        <message>
            <source>Invalid category name in /sync/maindata response.</source>
            <translation>Invalid category name in /sync/maindata 答案。</translation>
        </message>
        <message>
            <source>Invalid categories in /sync/maindata response.</source>
            <translation>在 /sync/maindata 回复中的残疾类别。</translation>
        </message>
        <message>
            <source>Invalid or incomplete /sync/maindata response.</source>
            <translation>无效或不完整的 /sync/maindata 答案。</translation>
        </message>
        <message>
            <source>Server is not connected.</source>
            <translation>服务器不连接。</translation>
        </message>
        <message>
            <source>Change session pause state</source>
            <translation>会议休息状态变更</translation>
        </message>
        <message>
            <source>Pause session</source>
            <translation>休息会议</translation>
        </message>
        <message>
            <source>Resume session</source>
            <translation>回复会议</translation>
        </message>
        <message>
            <source>Read alternative speed mode</source>
            <translation>阅读替代速度模式</translation>
        </message>
        <message>
            <source>Invalid alternative speed mode returned by the server.</source>
            <translation>错误的替代速度模式由服务器返回。</translation>
        </message>
        <message>
            <source>Set alternative speed mode</source>
            <translation>设置替代速度模式</translation>
        </message>
        <message>
            <source>A speed mode change is already being verified.</source>
            <translation>速度模式的变化已经被验证了。</translation>
        </message>
        <message>
            <source>%1 Check the synchronized speed mode before trying again.</source>
            <translation>%1 检查同步速度模式,然后再试一次。</translation>
        </message>
        <message>
            <source>The server did not retain the requested speed mode.</source>
            <translation>服务器没有保留所要求的速度模式。</translation>
        </message>
        <message>
            <source>The selected server is not connected.</source>
            <translation>选择的服务器不连接。</translation>
        </message>
        <message>
            <source>Read server preferences</source>
            <translation>阅读服务器偏好</translation>
        </message>
        <message>
            <source>Enter one valid magnet, HTTP or HTTPS link.</source>
            <translation>请输入一个有效的磁力链接、HTTP 或 HTTPS 链接。</translation>
        </message>
        <message>
            <source>Retrieve torrent metadata</source>
            <translation>获取种子元数据</translation>
        </message>
        <message>
            <source>Server-side torrent metadata parsing is unavailable, or the file exceeds the size limit.</source>
            <translation>服务器端种子元数据解析不可用，或文件超过大小限制。</translation>
        </message>
        <message>
            <source>Parse torrent metadata</source>
            <translation>解析种子元数据</translation>
        </message>
        <message>
            <source>Rotate server API key</source>
            <translation>更新服务器 API 密钥</translation>
        </message>
        <message>
            <source>Delete server API key</source>
            <translation>删除服务器 API 密钥</translation>
        </message>
        <message>
            <source>Read server build information</source>
            <translation>读取服务器构建信息</translation>
        </message>
        <message>
            <source>Read server process information</source>
            <translation>读取服务器进程信息</translation>
        </message>
        <message>
            <source>Read remote execution log</source>
            <translation>阅读远程执行日志</translation>
        </message>
        <message>
            <source>Tracker status is not available.</source>
            <translation>无法获取 Tracker 状态。</translation>
        </message>
        <message>
            <source>Read tracker health</source>
            <translation>读取 Tracker 运行状态</translation>
        </message>
        <message>
            <source>The selected server or directory is unavailable.</source>
            <translation>选择的服务器或目录不适用。</translation>
        </message>
        <message>
            <source>Read remote directory</source>
            <translation>阅读远程目录</translation>
        </message>
        <message>
            <source>Path-specific free space is unavailable.</source>
            <translation>无法获取此路径的可用磁盘空间。</translation>
        </message>
        <message>
            <source>Read available remote disk space</source>
            <translation>阅读可用的远程磁盘空间</translation>
        </message>
        <message>
            <source>Available disk space is unknown.</source>
            <translation>可用的磁盘空间不明。</translation>
        </message>
        <message>
            <source>Read remote download cookies</source>
            <translation>阅读远程下载Cookies</translation>
        </message>
        <message>
            <source>This cookie list cannot be replaced without risking a change to non-ASCII cookie bytes.</source>
            <translation>此 Cookie 列表不能被取代,而不会冒险对非 ASCII Cookie 比特进行更改。</translation>
        </message>
        <message>
            <source>Update remote download cookies</source>
            <translation>更新远程下载 Cookie</translation>
        </message>
        <message>
            <source>Read remote network interfaces</source>
            <translation>阅读远程网络界面</translation>
        </message>
        <message>
            <source>Read remote interface addresses</source>
            <translation>阅读远程界面地址</translation>
        </message>
        <message>
            <source>This server incorrectly copies the comment into the source field. Use identical values for both, or upgrade qBittorrent.</source>
            <translation>此服务器错误地将评论复制到源字段. 使用相同的值为两者,或升级 qBittorrent。</translation>
        </message>
        <message>
            <source>Create torrent on server</source>
            <translation>在服务器上创建Torrent</translation>
        </message>
        <message>
            <source>Read torrent creation status</source>
            <translation>阅读Torrent创建状态</translation>
        </message>
        <message>
            <source>Invalid preview infohash.</source>
            <translation>预览的 infohash 无效。</translation>
        </message>
        <message>
            <source>Retrieve torrent metadata before saving.</source>
            <translation>请先获取种子元数据，再保存。</translation>
        </message>
        <message>
            <source>Save retrieved torrent metadata</source>
            <translation>保存已获取的种子元数据</translation>
        </message>
        <message>
            <source>The returned torrent metadata is invalid or does not match the preview.</source>
            <translation>返回的种子元数据无效或与预览不符。</translation>
        </message>
        <message>
            <source>The torrent creation task is unavailable.</source>
            <translation>托伦特创建任务不适用。</translation>
        </message>
        <message>
            <source>Retrieve created torrent</source>
            <translation>获取已创建的种子</translation>
        </message>
        <message>
            <source>No torrent creation task was selected.</source>
            <translation>没有Torrent创建任务被选中。</translation>
        </message>
        <message>
            <source>Remove torrent creation task</source>
            <translation>删除 torrent 创建任务</translation>
        </message>
        <message>
            <source>RSS request is unavailable.</source>
            <translation>RSS 请求不适用。</translation>
        </message>
        <message>
            <source>Read RSS data</source>
            <translation>阅读 RSS 数据</translation>
        </message>
        <message>
            <source>Unsupported RSS operation.</source>
            <translation>不支持 RSS 操作。</translation>
        </message>
        <message>
            <source>Update RSS</source>
            <translation>更新 RSS</translation>
        </message>
        <message>
            <source>RSS rule export is unavailable.</source>
            <translation>无法导出 RSS 规则。</translation>
        </message>
        <message>
            <source>Export RSS rules</source>
            <translation>导出 RSS 规则</translation>
        </message>
        <message>
            <source>Invalid RSS rules returned by the server.</source>
            <translation>服务器返回了无效的 RSS 规则。</translation>
        </message>
        <message>
            <source>Invalid RSS rule returned by the server.</source>
            <translation>服务器返回了无效的 RSS 规则。</translation>
        </message>
        <message>
            <source>RSS rule import is unavailable, or the file exceeds the size limit.</source>
            <translation>无法导入 RSS 规则，或文件超过大小限制。</translation>
        </message>
        <message>
            <source>Select a nonempty qBittorrent JSON rules file.</source>
            <translation>请选择一个非空的 qBittorrent JSON 规则文件。</translation>
        </message>
        <message>
            <source>Invalid RSS rule definition.</source>
            <translation>无效 RSS 规则定义。</translation>
        </message>
        <message>
            <source>Import RSS rules</source>
            <translation>导入 RSS 规则</translation>
        </message>
        <message>
            <source>This server supports only pause and remove for global share limits.</source>
            <translation>此服务器仅支持在达到全局分享限制时暂停或移除种子。</translation>
        </message>
        <message>
            <source>Update server preferences</source>
            <translation>更新服务器偏好</translation>
        </message>
        <message>
            <source>Use canonical RSS preference names; no preferences were changed.</source>
            <translation>使用可用 RSS 偏好名称; 没有更改的偏好。</translation>
        </message>
        <message>
            <source>Invalid historical preference value. No preferences were changed.</source>
            <translation>未有效的历史偏好值. 没有更改偏好值。</translation>
        </message>
        <message>
            <source>Cannot preserve historical server preferences. No preferences were changed.</source>
            <translation>无法保存历史服务器偏好. 没有更改偏好。</translation>
        </message>
        <message>
            <source>Send test email</source>
            <translation>发送测试邮件</translation>
        </message>
        <message>
            <source>This qBittorrent version may still download and add a torrent despite returning Fails. Check the synchronized torrent list and allow time for the download before retrying.</source>
            <translation>此版本的 qBittorrent 即使返回“Fails”，仍可能下载并添加种子。请检查已同步的种子列表，等待下载完成后再重试。</translation>
        </message>
        <message>
            <source>No new torrents were accepted. An existing torrent may still have received metadata or trackers.</source>
            <translation>未接受任何新种子，但现有种子仍可能已收到元数据或 Tracker。</translation>
        </message>
        <message>
            <source>Unexpected torrent addition response. Check the synchronized torrent list before retrying.</source>
            <translation>添加种子时收到意外响应。请检查已同步的种子列表后再重试。</translation>
        </message>
        <message>
            <source>Partially accepted: %1 accepted, %2 failed, %3 pending. Check the torrent list before retrying.</source>
            <translation>部分接受：已接受 %1 个，失败 %2 个，待处理 %3 个。重试前请检查种子列表。</translation>
        </message>
        <message>
            <source>The server returned an invalid or oversized torrent file.</source>
            <translation>服务器返回的种子文件无效或过大。</translation>
        </message>
        <message>
            <source>Invalid or oversized torrent file returned by the server.</source>
            <translation>服务器返回的种子文件无效或过大。</translation>
        </message>
        <message>
            <source>Invalid list returned by the server.</source>
            <translation>服务器返回了无效的列表。</translation>
        </message>
        <message>
            <source>Invalid torrent metadata response.</source>
            <translation>无效的托伦特数据响应。</translation>
        </message>
        <message>
            <source>Invalid build information returned by the server.</source>
            <translation>服务器返回了无效的构建信息。</translation>
        </message>
        <message>
            <source>Invalid process information returned by the server.</source>
            <translation>服务器返回了无效的进程信息。</translation>
        </message>
        <message>
            <source>Invalid RSS data returned by the server.</source>
            <translation>错误 RSS 由服务器返回的数据。</translation>
        </message>
        <message>
            <source>Invalid torrent creation response returned by the server.</source>
            <translation>无效的托伦特创建回复由服务器返回。</translation>
        </message>
        <message>
            <source>Invalid peer-addition response returned by the server.</source>
            <translation>由服务器返回的无效 peer-addition 响应。</translation>
        </message>
        <message>
            <source>Invalid API key response returned by the server.</source>
            <translation>错误的 API 关键回复由服务器返回。</translation>
        </message>
        <message>
            <source>Invalid preferences returned by the server.</source>
            <translation>由服务器返回的无效偏好。</translation>
        </message>
        <message>
            <source>Unexpected torrent-details response.</source>
            <translation>意外的Torrent细节回应。</translation>
        </message>
        <message>
            <source>Invalid or missing file indexes.</source>
            <translation>文件索引无效或缺失。</translation>
        </message>
        <message>
            <source>Unexpected peer synchronization response.</source>
            <translation>意外的同步反应。</translation>
        </message>
        <message>
            <source>The server rejected the request.</source>
            <translation>服务器拒绝了请求。</translation>
        </message>
        <message>
            <source>No new torrents were accepted (HTTP 409). An existing torrent may still have received metadata or trackers.</source>
            <translation>未被接受新的托伦特(HTTP 409) 现有托伦特可能仍然收到代数据或跟踪器。</translation>
        </message>
        <message>
            <source>Invalid torrent metadata (HTTP 415). Earlier items may already have been submitted.</source>
            <translation>种子元数据无效（HTTP 415）。之前的项目可能已提交。</translation>
        </message>
        <message>
            <source>Invalid torrent addition parameters (HTTP 400). Earlier items may already have been submitted.</source>
            <translation>添加种子的参数无效（HTTP 400）。之前的项目可能已提交。</translation>
        </message>
        <message>
            <source>Set file priorities</source>
            <translation>设置文件优先级</translation>
        </message>
        <message>
            <source>Invalid hash, file IDs or priority.</source>
            <translation>无效的Hash、文件ID或优先事项。</translation>
        </message>
        <message>
            <source>Invalid file index.</source>
            <translation>不合格的文件索引。</translation>
        </message>
        <message>
            <source>Refresh the selected torrent's file list first.</source>
            <translation>请先刷新所选种子的文件列表。</translation>
        </message>
        <message>
            <source>The selected file index is no longer available.</source>
            <translation>已选择的文件指数不再可用。</translation>
        </message>
        <message>
            <source>The server's file-priority contract is unknown.</source>
            <translation>服务器的文件优先级规则未知。</translation>
        </message>
        <message>
            <source>Torrent action</source>
            <translation>托伦特行动</translation>
        </message>
        <message>
            <source>No torrents selected.</source>
            <translation>没有选择的托伦特。</translation>
        </message>
        <message>
            <source>Invalid torrent hash.</source>
            <translation>无效的Torrent Hash。</translation>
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
            <source>Force start torrents</source>
            <translation>强制开始 Torrent</translation>
        </message>
        <message>
            <source>Force recheck torrents</source>
            <translation>强制重新校验种子</translation>
        </message>
        <message>
            <source>Force reannounce torrents</source>
            <translation>强制向 Tracker 重新汇报</translation>
        </message>
        <message>
            <source>Remove torrents</source>
            <translation>取消 torrents</translation>
        </message>
        <message>
            <source>Increase queue priority</source>
            <translation>提高队列优先级</translation>
        </message>
        <message>
            <source>Decrease queue priority</source>
            <translation>降低队列优先级</translation>
        </message>
        <message>
            <source>Move to top of queue</source>
            <translation>移至队列顶部</translation>
        </message>
        <message>
            <source>Move to bottom of queue</source>
            <translation>移至队列底部</translation>
        </message>
        <message>
            <source>Set torrent location</source>
            <translation>设置 torrent 位置</translation>
        </message>
        <message>
            <source>Select valid torrents and a non-root absolute folder on the remote server.</source>
            <translation>请选择有效的种子以及远程服务器上使用绝对路径且不是根目录的文件夹。</translation>
        </message>
        <message>
            <source>This qBittorrent version silently ignores nonexistent remote directories. Verify the updated save path; the server does not confirm the move.</source>
            <translation>此版本的 qBittorrent 会在不发出警告的情况下忽略不存在的远程目录。请核实更新后的保存路径；服务器不会确认移动操作。</translation>
        </message>
        <message>
            <source>Set torrent category</source>
            <translation>设置 torrent 类别</translation>
        </message>
        <message>
            <source>Invalid torrent selection or category.</source>
            <translation>无效的托伦特选择或类别。</translation>
        </message>
        <message>
            <source>This server cannot safely preserve leading or trailing spaces in category names.</source>
            <translation>此服务器无法可靠保留分类名称开头或结尾的空格。</translation>
        </message>
        <message>
            <source>Create torrent category</source>
            <translation>创建 torrent 类别</translation>
        </message>
        <message>
            <source>Invalid torrent selection.</source>
            <translation>无效的托伦特选择</translation>
        </message>
        <message>
            <source>Save torrent category</source>
            <translation>保存种子分类</translation>
        </message>
        <message>
            <source>Invalid category name or torrent selection.</source>
            <translation>类别名称或 Torrent 选择无效。</translation>
        </message>
        <message>
            <source>Edit torrent category</source>
            <translation>编辑种子分类</translation>
        </message>
        <message>
            <source>This server replaces category paths. Both current path settings must be supplied to preserve them.</source>
            <translation>此服务器会替换类别路径。若要保留现有路径，必须同时提供当前的两项路径设置。</translation>
        </message>
        <message>
            <source>Remove categories</source>
            <translation>删除类别</translation>
        </message>
        <message>
            <source>Manage tags</source>
            <translation>管理标签</translation>
        </message>
        <message>
            <source>Invalid tag names.</source>
            <translation>标签名称无效。</translation>
        </message>
        <message>
            <source>Add tags</source>
            <translation>添加标签</translation>
        </message>
        <message>
            <source>Remove tags</source>
            <translation>删除标签</translation>
        </message>
        <message>
            <source>Change torrent tags</source>
            <translation>更改 Torrent 标签</translation>
        </message>
        <message>
            <source>Invalid selection or tag names.</source>
            <translation>选择或标签名称无效。</translation>
        </message>
        <message>
            <source>Add torrent tags</source>
            <translation>为 Torrent 添加标签</translation>
        </message>
        <message>
            <source>Remove torrent tags</source>
            <translation>移除 Torrent 标签</translation>
        </message>
        <message>
            <source>Create torrent tags</source>
            <translation>创建 Torrent 标签</translation>
        </message>
        <message>
            <source>%1 [received %2 of %3 bytes; elapsed %4 s; average %5 bytes/s]</source>
            <translation>%1 [已接收 %2/%3 字节；耗时 %4 秒；平均 %5 字节/秒]</translation>
        </message>
        <message>
            <source>Remote file retrieval is not available on this connection.</source>
            <translation>此连接不支持远程文件获取。</translation>
        </message>
        <message>
            <source>Invalid remote file identity or size.</source>
            <translation>远程文件的标识或大小无效。</translation>
        </message>
        <message>
            <source>Destination is unavailable or already reserved, or replacement was not authorized.</source>
            <translation>目标不可用或已被预留，或者未授权替换。</translation>
        </message>
        <message>
            <source>Cannot create a temporary destination file.</source>
            <translation>无法创建临时目的地文件。</translation>
        </message>
        <message>
            <source>Unexpected file size or local write failure.</source>
            <translation>意外的文件大小或本地写作故障。</translation>
        </message>
        <message>
            <source>File retrieval failed (HTTP %1, network error %2): %3</source>
            <translation>文件获取失败（HTTP %1，网络错误 %2）：%3</translation>
        </message>
        <message>
            <source>The received file size does not match the server's file listing.</source>
            <translation>收到的文件大小不符合服务器的文件列表。</translation>
        </message>
        <message>
            <source>Cannot publish the downloaded file safely.</source>
            <translation>无法将下载的文件安全地保存到目标位置。</translation>
        </message>
        <message>
            <source>File retrieval cancelled.</source>
            <translation>已取消获取文件。</translation>
        </message>
        <message>
            <source>Export .torrent</source>
            <translation>导出 .torrent</translation>
        </message>
        <message>
            <source>Server is disconnected or torrent hash is invalid.</source>
            <translation>服务器未连接或 Torrent 哈希值无效。</translation>
        </message>
        <message>
            <source>Rename torrent folder</source>
            <translation>重命名 Torrent 文件夹</translation>
        </message>
        <message>
            <source>Rename torrent file</source>
            <translation>重命名 Torrent 文件</translation>
        </message>
        <message>
            <source>Invalid torrent or content path.</source>
            <translation>Torrent 或内容路径无效。</translation>
        </message>
        <message>
            <source>Invalid file path.</source>
            <translation>文件路径无效。</translation>
        </message>
        <message>
            <source>This server only supports renaming one known file within its original directory.</source>
            <translation>此服务器仅支持在其原始目录中重定义一个已知文件。</translation>
        </message>
        <message>
            <source>Set torrent save path</source>
            <translation>设置 Torrent 保存路径</translation>
        </message>
        <message>
            <source>Invalid torrent or server path.</source>
            <translation>Torrent 或服务器路径无效。</translation>
        </message>
        <message>
            <source>Set incomplete torrent path</source>
            <translation>设置 Torrent 未完成下载路径</translation>
        </message>
        <message>
            <source>Set torrent speed limit</source>
            <translation>设置 Torrent 速度限制</translation>
        </message>
        <message>
            <source>Invalid selection or speed.</source>
            <translation>选择或速度无效。</translation>
        </message>
        <message>
            <source>Set torrent share limits</source>
            <translation>设置 Torrent 分享限制</translation>
        </message>
        <message>
            <source>The server's share limit contract is unknown, or required configured settings are missing or invalid.</source>
            <translation>服务器的分享限制规则未知，或所需的配置缺失或无效。</translation>
        </message>
        <message>
            <source>Super seeding mode</source>
            <translation>超级做种模式</translation>
        </message>
        <message>
            <source>Torrent download mode</source>
            <translation>Torrent 下载模式</translation>
        </message>
        <message>
            <source>Download in sequential order</source>
            <translation>按顺序下载</translation>
        </message>
        <message>
            <source>Download first and last pieces first</source>
            <translation>先下载首尾文件块</translation>
        </message>
        <message>
            <source>Add peers</source>
            <translation>添加对等节点</translation>
        </message>
        <message>
            <source>Peer addition requires a selected non-private torrent and valid IP:port addresses.</source>
            <translation>添加 Peer 需要选中一个非私有 Torrent，并提供有效的 IP:端口 地址。</translation>
        </message>
        <message>
            <source>The server did not return valid peer-addition results.</source>
            <translation>服务器未返回有效的 Peer 添加结果。</translation>
        </message>
        <message>
            <source>Peers added: %1; failed: %2.</source>
            <translation>已添加 Peer：%1；失败：%2。</translation>
        </message>
        <message>
            <source>Ban peers</source>
            <translation>封禁对等节点</translation>
        </message>
        <message>
            <source>Invalid peer selection.</source>
            <translation>选择的对等节点无效。</translation>
        </message>
        <message>
            <source>Peer ban accepted by the server.</source>
            <translation>服务器已接受封禁 Peer 的请求。</translation>
        </message>
        <message>
            <source>Change web seeds</source>
            <translation>更改 Web 种子</translation>
        </message>
        <message>
            <source>Invalid torrent selection or web seed URL.</source>
            <translation>选择的 Torrent 或 Web 种子 URL 无效。</translation>
        </message>
        <message>
            <source>Edit torrent comment</source>
            <translation>编辑 Torrent 注释</translation>
        </message>
        <message>
            <source>Comment editing is unavailable or the torrent selection is invalid.</source>
            <translation>无法编辑注释，或选择的 Torrent 无效。</translation>
        </message>
        <message>
            <source>Rename torrent</source>
            <translation>名称:Torrent</translation>
        </message>
        <message>
            <source>A valid torrent hash and nonempty name are required.</source>
            <translation>需要有效的 Torrent 哈希值和非空名称。</translation>
        </message>
        <message>
            <source>The selected server cannot confirm support for the requested addition option: %1.</source>
            <translation>选择的服务器无法确认对所需的添加选项的支持: %1。</translation>
        </message>
        <message>
            <source>Choose Manual or Automatic Torrent Management before requesting destination overrides.</source>
            <translation>在请求覆盖目标路径之前，请先选择手动或自动 Torrent 管理模式。</translation>
        </message>
        <message>
            <source>Incomplete-download path</source>
            <translation>未完成下载的保存路径</translation>
        </message>
        <message>
            <source>Stop condition</source>
            <translation>停止条件</translation>
        </message>
        <message>
            <source>Add stopped</source>
            <translation>以停止状态添加</translation>
        </message>
        <message>
            <source>Seed mode</source>
            <translation>种子模式</translation>
        </message>
        <message>
            <source>Force subfolder</source>
            <translation>强制创建子文件夹</translation>
        </message>
        <message>
            <source>No subfolder</source>
            <translation>不创建子文件夹</translation>
        </message>
        <message>
            <source>Add torrent links</source>
            <translation>添加 torrent 链接</translation>
        </message>
        <message>
            <source>Use valid magnet, HTTP or HTTPS URLs.</source>
            <translation>使用有效磁铁,HTTP或HTTPS URL。</translation>
        </message>
        <message>
            <source>No torrent URLs supplied.</source>
            <translation>没有提供的 torrent URL。</translation>
        </message>
        <message>
            <source>File priorities require one supported link with retrieved metadata and valid priorities.</source>
            <translation>设置文件优先级需要一个已获取元数据的受支持链接，以及有效的优先级。</translation>
        </message>
        <message>
            <source>Merge torrent trackers</source>
            <translation>合并 Torrent Tracker</translation>
        </message>
        <message>
            <source>Invalid torrent hash or tracker list.</source>
            <translation>Torrent 哈希值或 Tracker 列表无效。</translation>
        </message>
        <message>
            <source>Invalid tracker URL.</source>
            <translation>错误的Tracker URL。</translation>
        </message>
        <message>
            <source>Edit torrent tracker</source>
            <translation>编辑 Torrent 的 Tracker</translation>
        </message>
        <message>
            <source>Invalid hash or tracker URL.</source>
            <translation>哈希值或 Tracker URL 无效。</translation>
        </message>
        <message>
            <source>Change trackers</source>
            <translation>更改 Tracker</translation>
        </message>
        <message>
            <source>Invalid torrent selection or tracker list.</source>
            <translation>选择的 Torrent 或 Tracker 列表无效。</translation>
        </message>
        <message>
            <source>Adding additional trackers to private or unknown torrents is blocked.</source>
            <translation>禁止向私有种子或私有状态未知的种子添加额外的 Tracker。</translation>
        </message>
        <message>
            <source>This tracker is already in the list.</source>
            <translation>这个跟踪器已经在列表中。</translation>
        </message>
        <message>
            <source>The tracker selection changed.</source>
            <translation>跟踪器的选择改变了。</translation>
        </message>
        <message>
            <source>Invalid or duplicate replacement tracker.</source>
            <translation>替换用的 Tracker 无效或重复。</translation>
        </message>
        <message>
            <source>Invalid tracker action.</source>
            <translation>Tracker 操作无效。</translation>
        </message>
        <message>
            <source>Change tracker tiers</source>
            <translation>更改 Tracker 层级</translation>
        </message>
        <message>
            <source>Tracker tier editing is unavailable or the selection is invalid.</source>
            <translation>无法编辑 Tracker 层级，或所选项目无效。</translation>
        </message>
        <message>
            <source>Invalid tracker URL or tier.</source>
            <translation>Tracker URL 或层级无效。</translation>
        </message>
        <message>
            <source>%1 tracker edit(s) failed. The server's current tiers will be refreshed.</source>
            <translation>%1 项 Tracker 编辑失败。将刷新服务器当前的 Tracker 层级。</translation>
        </message>
        <message>
            <source>Remove torrent trackers</source>
            <translation>删除Torrent Tracker</translation>
        </message>
        <message>
            <source>Invalid torrent or tracker list.</source>
            <translation>Torrent 或 Tracker 列表无效。</translation>
        </message>
        <message>
            <source>Replace torrent trackers</source>
            <translation>替换Torrent Tracker</translation>
        </message>
        <message>
            <source>Invalid torrent hash or tracker URL. No trackers were modified.</source>
            <translation>Torrent 哈希或 Tracker URL 无效。未修改任何 Tracker。</translation>
        </message>
        <message>
            <source>Adding additional trackers to private torrents is blocked. Use the server's Web UI if necessary.</source>
            <translation>将额外的跟踪器添加到私人 torrents 被阻止 使用服务器的 Web UI 如果需要。</translation>
        </message>
        <message>
            <source>This server cannot preserve tracker tier groups during replacement.</source>
            <translation>此服务器在替换 Tracker 时无法保留层级分组。</translation>
        </message>
        <message>
            <source>Restore original torrent trackers</source>
            <translation>恢复原始Torrent Tracker</translation>
        </message>
        <message>
            <source>Replace private torrent tracker</source>
            <translation>替换私有 Torrent 的 Tracker</translation>
        </message>
        <message>
            <source>Restore original private tracker</source>
            <translation>恢复原始私有 Tracker</translation>
        </message>
        <message>
            <source>Add torrent file</source>
            <translation>添加 torrent 文件</translation>
        </message>
        <message>
            <source>Add %1 torrent files</source>
            <translation>添加 %1 torrent 文件</translation>
        </message>
        <message>
            <source>File priorities require one server-parsed torrent with a matching full infohash.</source>
            <translation>设置文件优先级需要一个由服务器解析且完整 infohash 匹配的 Torrent。</translation>
        </message>
        <message>
            <source>Select between 1 and 256 torrent files.</source>
            <translation>选择 1 到 256 个 torrent 文件。</translation>
        </message>
        <message>
            <source>Torrent metadata must be nonempty, at most 32 MiB each and 128 MiB total.</source>
            <translation>Torrent 元数据不能为空，每个最多 32 MiB，总计最多 128 MiB。</translation>
        </message>
        <message>
            <source>Server disconnected.</source>
            <translation>服务器连接已断开。</translation>
        </message>
        <message>
            <source>Tags</source>
            <translation>标签</translation>
        </message>
    </context>
    <context>
        <name>RemoteSpeedLimitsDialog</name>
        <message>
            <source>The selected server is disconnected.</source>
            <translation>所选服务器未连接。</translation>
        </message>
        <message>
            <source>The server did not supply a usable %1 rate limit.</source>
            <translation>服务器未提供可用的 %1 速率限制。</translation>
        </message>
        <message>
            <source>Unavailable</source>
            <translation>不可用</translation>
        </message>
        <message>
            <source>Current server limit: %1 B/s. Editing uses whole KiB/s.</source>
            <translation>目前的服务器限制: %1 B/s. 编辑使用全 KiB/s。</translation>
        </message>
        <message>
            <source>Cannot read remote speed limits</source>
            <translation>无法读取服务器的速度限制</translation>
        </message>
        <message>
            <source>Cannot change remote speed limits</source>
            <translation>不能改变远程速度限制</translation>
        </message>
        <message>
            <source>The selected server is no longer connected.</source>
            <translation>选择的服务器不再连接。</translation>
        </message>
    </context>
    <context>
        <name>RemoteStatisticsDialog</name>
        <message>
            <source>All-time download:</source>
            <translation>累计下载量：</translation>
        </message>
        <message>
            <source>All-time share ratio:</source>
            <translation>累计分享率：</translation>
        </message>
        <message>
            <source>All-time upload:</source>
            <translation>累计上传量：</translation>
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
            <translation>已连接的对等节点：</translation>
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
            <translation>排队等待的 Tracker 通告：</translation>
        </message>
        <message>
            <source>Server information</source>
            <translation>服务器信息</translation>
        </message>
        <message>
            <source>qBittorrent version:</source>
            <translation>qBittorrent 版本:</translation>
        </message>
        <message>
            <source>Web API version:</source>
            <translation>Web API 版本：</translation>
        </message>
        <message>
            <source>libtorrent version:</source>
            <translation>libtorrent 版本:</translation>
        </message>
        <message>
            <source>Qt version:</source>
            <translation>Qt 版本:</translation>
        </message>
        <message>
            <source>Launch time:</source>
            <translation>启动时间：</translation>
        </message>
        <message>
            <source>Server launch time, displayed in the desktop's local time zone.</source>
            <translation>服务器启动时间，以桌面电脑的本地时区显示。</translation>
        </message>
        <message>
            <source>Estimated uptime:</source>
            <translation>预计运行时长：</translation>
        </message>
        <message>
            <source>Calculated from the server launch timestamp and the desktop clock; clock differences may affect this estimate.</source>
            <translation>根据服务器启动时间戳和桌面电脑时钟计算；时钟之间的偏差可能影响此估计值。</translation>
        </message>
        <message>
            <source>Read cache hits:</source>
            <translation>读取缓存命中：</translation>
        </message>
        <message>
            <source>Read cache overload:</source>
            <translation>读取缓存过载：</translation>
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
            <source>The time it takes from receiving a request from a peer until we're sending the response back on the socket</source>
            <translation>从收到对等节点的请求到通过套接字发出响应所需的时间</translation>
        </message>
        <message>
            <source>Total buffer size:</source>
            <translation>总缓冲大小：</translation>
        </message>
        <message>
            <source>Total queued size:</source>
            <translation>排队数据总大小：</translation>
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
            <translation>写入缓存过载：</translation>
        </message>
        <message>
            <source>Statistics — %1</source>
            <translation>统计 — %1</translation>
        </message>
        <message>
            <source>%1 d %2</source>
            <translation>%1 d %2</translation>
        </message>
        <message>
            <source>%1 μs</source>
            <translation>%1 μs</translation>
        </message>
    </context>
    <context>
        <name>RemoteTorrentContentLayoutDialog</name>
        <message>
            <source>Manage Torrent Content</source>
            <translation>管理种子内容</translation>
        </message>
        <message>
            <source>Could not retrieve the remote torrent's files: %1</source>
            <translation>无法获取远程 Torrent 的文件：%1</translation>
        </message>
        <message>
            <source>Index</source>
            <translation>索引</translation>
        </message>
        <message>
            <source>Path</source>
            <translation>路径</translation>
        </message>
        <message>
            <source>Rename error</source>
            <translation>重命名出错</translation>
        </message>
        <message>
            <source>More than one file would use the same path.</source>
            <translation>多个文件将使用同一路径。</translation>
        </message>
        <message>
            <source>Invalid torrent-relative file path: %1</source>
            <translation>相对于 Torrent 根目录的文件路径无效：%1</translation>
        </message>
        <message>
            <source>Destination conflicts with an existing torrent file: %1</source>
            <translation>目标路径与 Torrent 中已有的文件冲突：%1</translation>
        </message>
        <message>
            <source>A file would also be used as a directory.</source>
            <translation>文件也将被用作目录。</translation>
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
            <source>File priorities can be changed after adding the torrent in the Content tab. Pre-add changes are not supported for this source.</source>
            <translation>添加 Torrent 后，可以在“内容”选项卡中更改文件优先级。此来源不支持在添加前更改。</translation>
        </message>
        <message>
            <source>Check files or folders to select them. Right-click to set download priority.</source>
            <translation>勾选文件或文件夹以选中它们。右键单击可设置下载优先级。</translation>
        </message>
        <message>
            <source>File priorities can be changed after adding the torrent in the Content tab.</source>
            <translation>添加 Torrent 后，可以在“内容”选项卡中更改文件优先级。</translation>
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
            <translation>忽略名称以点开头的文件</translation>
        </message>
        <message>
            <source>Server that will seed the completed torrent</source>
            <translation>将为创建完成的 Torrent 做种的服务器</translation>
        </message>
        <message>
            <source>Existing data on seeding server:</source>
            <translation>做种服务器上的现有数据：</translation>
        </message>
        <message>
            <source>Absolute file or folder path</source>
            <translation>文件或文件夹的绝对路径</translation>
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
            <source>Private torrent (Won't distribute on DHT network)</source>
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
            <translation>立即开始做种</translation>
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
            <source>Torrent saved locally. Seeding on %1 could not be confirmed: server disconnected.</source>
            <translation>种子已保存到本地。无法确认在 %1 上做种：服务器已断开连接。</translation>
        </message>
        <message>
            <source>Torrent Creator — %1</source>
            <translation>托伦特创建器 - %1</translation>
        </message>
        <message>
            <source>Absolute path on the selected server</source>
            <translation>所选服务器上的绝对路径</translation>
        </message>
        <message>
            <source>Drop a locally mapped file or folder</source>
            <translation>将已建立本地路径映射的文件或文件夹拖放到此处</translation>
        </message>
        <message>
            <source>%1 KiB</source>
            <translation>%1 KiB</translation>
        </message>
        <message>
            <source>%1 MiB</source>
            <translation>%1 MiB</translation>
        </message>
        <message>
            <source>Save torrent locally:</source>
            <translation>将种子保存到本地：</translation>
        </message>
        <message>
            <source>Choose a local .torrent filename</source>
            <translation>选择本地 .torrent 文件名</translation>
        </message>
        <message>
            <source>Browse…</source>
            <translation>浏览...</translation>
        </message>
        <message>
            <source>Checking server torrent creation support…</source>
            <translation>正在检查服务器是否支持创建种子…</translation>
        </message>
        <message>
            <source>Cannot establish the server's torrent format capabilities.</source>
            <translation>无法确定服务器支持哪些种子格式。</translation>
        </message>
        <message>
            <source>Files will be hashed by the selected server.</source>
            <translation>所选服务器将计算文件的哈希值。</translation>
        </message>
        <message>
            <source>Torrent creation API unavailable: %1</source>
            <translation>托伦特创建 API 不可用: %1</translation>
        </message>
        <message>
            <source>Cannot read server build information: %1</source>
            <translation>无法读取服务器的编译信息：%1</translation>
        </message>
        <message>
            <source>Torrent saved locally. Adding it to %1…</source>
            <translation>种子已保存到本地。正在添加到 %1…</translation>
        </message>
        <message>
            <source>Torrent saved locally. Seeding on %1 could not start: server disconnected.</source>
            <translation>种子已保存到本地。无法在 %1 上开始做种：服务器已断开连接。</translation>
        </message>
        <message>
            <source>Torrent saved locally. Seeding on %1 was not started: the target file or folder name does not match the torrent.</source>
            <translation>种子已保存到本地。未在 %1 上开始做种：目标文件或文件夹名称与种子不匹配。</translation>
        </message>
        <message>
            <source>Torrent saved locally. Immediate seeding was requested on %1.</source>
            <translation>种子已保存到本地。已请求在 %1 上立即开始做种。</translation>
        </message>
        <message>
            <source>Torrent saved locally. Seeding on %1 could not be confirmed: %2</source>
            <translation>种子已保存到本地。无法确认在 %1 上做种：%2</translation>
        </message>
        <message>
            <source>Save Torrent</source>
            <translation>保存Torrent</translation>
        </message>
        <message>
            <source>Close</source>
            <translation>关闭</translation>
        </message>
        <message>
            <source>Retry Status</source>
            <translation>重新查询状态</translation>
        </message>
        <message>
            <source>Cancel Task</source>
            <translation>取消任务</translation>
        </message>
        <message>
            <source>The selected local path is not mapped to this server. Configure Remote Paths or type the server path.</source>
            <translation>所选本地路径未映射到此服务器。请配置远程路径或输入服务器路径。</translation>
        </message>
        <message>
            <source>Folder</source>
            <translation>文件夹</translation>
        </message>
        <message>
            <source>File</source>
            <translation>文件</translation>
        </message>
        <message>
            <source>Torrent files (*.torrent)</source>
            <translation>torrent 文件 (*.torrent)</translation>
        </message>
        <message>
            <source>Save torrent locally</source>
            <translation>将种子保存到本地</translation>
        </message>
        <message>
            <source>Enter an absolute path on the selected server.</source>
            <translation>在选择的服务器上输入绝对路径。</translation>
        </message>
        <message>
            <source>Enter valid tracker and web seed URLs, one per line.</source>
            <translation>请输入有效的 Tracker 和 Web Seed URL，每行一个。</translation>
        </message>
        <message>
            <source>Choose an absolute local output filename.</source>
            <translation>请选择本地输出文件的绝对路径。</translation>
        </message>
        <message>
            <source>The selected seeding server is not connected.</source>
            <translation>所选做种服务器未连接。</translation>
        </message>
        <message>
            <source>Enter the absolute existing file or folder path on the seeding server, with the same name as the source.</source>
            <translation>请输入做种服务器上现有文件或文件夹的绝对路径，其名称必须与源文件或文件夹相同。</translation>
        </message>
        <message>
            <source>Seed on another server</source>
            <translation>在另一台服务器上做种</translation>
        </message>
        <message>
            <source>Start seeding on %1 using existing data at:
%2

Only torrent metadata will be sent. Confirm that this is the same data and is accessible to that server.</source>
            <translation>开始在 %1 上种植,使用现有数据:
%2

只有 torrent 数据将被发送. 确认这是相同的数据,并可访问该服务器。</translation>
        </message>
        <message>
            <source>This server copies the comment into the source field. Use identical values for both, or upgrade qBittorrent.</source>
            <translation>此服务器会将注释复制到来源字段。请在两个字段中填写相同的值，或升级 qBittorrent。</translation>
        </message>
        <message>
            <source>Submitting creation task to server…</source>
            <translation>正在向服务器提交创建种子的任务…</translation>
        </message>
        <message>
            <source>The server did not return a task ID. Check its Torrent Creator before resubmitting.</source>
            <translation>服务器未返回任务 ID。重新提交任务前请检查服务器上的种子制作工具。</translation>
        </message>
        <message>
            <source>Creation could not be confirmed: %1. Check the server before resubmitting.</source>
            <translation>无法确认种子是否已创建：%1。重新提交任务前请检查服务器。</translation>
        </message>
        <message>
            <source>Checking server creation task…</source>
            <translation>正在检查服务器上的种子创建任务…</translation>
        </message>
        <message>
            <source>Torrent created on the server. Retrieving metadata…</source>
            <translation>种子已在服务器上创建。正在获取元数据…</translation>
        </message>
        <message>
            <source>Server creation failed: %1</source>
            <translation>服务器创建种子失败：%1</translation>
        </message>
        <message>
            <source>Queued on server…</source>
            <translation>正在服务器上排队…</translation>
        </message>
        <message>
            <source>Hashing on server…</source>
            <translation>正在服务器上计算哈希值…</translation>
        </message>
        <message>
            <source>Unrecognized task status. Task ID: %1</source>
            <translation>无法识别的任务状态。任务 ID：%1</translation>
        </message>
        <message>
            <source>Cannot read task status: %1. Task ID: %2</source>
            <translation>无法读取任务状态：%1。任务 ID：%2</translation>
        </message>
        <message>
            <source>Replace file?</source>
            <translation>取代文件?</translation>
        </message>
        <message>
            <source>Replace the existing local torrent file?</source>
            <translation>取代现有托伦特文件吗?</translation>
        </message>
        <message>
            <source>Downloading torrent metadata…</source>
            <translation>下载Torrent Metadata</translation>
        </message>
        <message>
            <source>Invalid torrent metadata: %1. The server task was retained.</source>
            <translation>种子元数据无效：%1。服务器上的任务已保留。</translation>
        </message>
        <message>
            <source>Cannot save local torrent: %1. Choose another file and retry.</source>
            <translation>无法将种子保存到本地：%1。请选择其他文件并重试。</translation>
        </message>
        <message>
            <source>Cannot retrieve torrent: %1. Retry saving.</source>
            <translation>无法获取种子：%1。请重试保存。</translation>
        </message>
        <message>
            <source>Torrent saved locally. Removing completed task…</source>
            <translation>种子已保存到本地。正在移除已完成的任务…</translation>
        </message>
        <message>
            <source>Removing server task…</source>
            <translation>删除服务器任务</translation>
        </message>
        <message>
            <source>Torrent saved locally. Immediate seeding was requested on the server.</source>
            <translation>种子已保存到本地。已请求在服务器上立即开始做种。</translation>
        </message>
        <message>
            <source>Torrent saved locally. Seeding was not requested.</source>
            <translation>种子已保存到本地。未请求做种。</translation>
        </message>
        <message>
            <source>%1 Server task %2 could not be removed: %3</source>
            <translation>%1 无法移除服务器任务 %2：%3</translation>
        </message>
        <message>
            <source>Torrent saved locally.</source>
            <translation>种子已保存到本地。</translation>
        </message>
        <message>
            <source>Cancellation not confirmed.</source>
            <translation>取消未得到确认。</translation>
        </message>
        <message>
            <source>Remove torrent creation task</source>
            <translation>删除 torrent 创建任务</translation>
        </message>
        <message>
            <source>Remove this server task? If creation already finished, its torrent may already have been added for seeding.</source>
            <translation>是否移除此服务器任务？如果创建已经完成，其种子可能已添加并开始做种。</translation>
        </message>
        <message>
            <source>The server disconnected. Any submitted task may still be running; check the server before retrying.</source>
            <translation>服务器已断开连接。已提交的任务可能仍在运行；重试前请检查服务器。</translation>
        </message>
        <message>
            <source>%1 Server disconnected; task %2 may still exist. Check the server before resubmitting.</source>
            <translation>%1 服务器已断开连接；任务 %2 可能仍然存在。重新提交前请检查服务器。</translation>
        </message>
    </context>
    <context>
        <name>RemoteTorrentOptionsDialog</name>
        <message>
            <source>The server did not provide this setting for every selected torrent.</source>
            <translation>服务器没有为每个选择的 torrent 提供此设置。</translation>
        </message>
        <message>
            <source>Path on the remote server</source>
            <translation>远程服务器的路径</translation>
        </message>
        <message>
            <source>Incomplete-torrent path on the remote server</source>
            <translation>在远程服务器上不完整的旋转路径</translation>
        </message>
        <message>
            <source>No path mappings</source>
            <translation>没有路线地图</translation>
        </message>
        <message>
            <source>Enter a server path, or configure local NAS mappings in Preferences.</source>
            <translation>输入服务器路径,或在偏好中设置本地 NAS 地图。</translation>
        </message>
        <message>
            <source>Choose mapped local NAS directory</source>
            <translation>选择已映射的本地 NAS 目录</translation>
        </message>
        <message>
            <source>Unmapped directory</source>
            <translation>未编写的目录</translation>
        </message>
        <message>
            <source>The selected folder is not mapped to the remote server.</source>
            <translation>所选择的文件夹不被导入远程服务器。</translation>
        </message>
        <message>
            <source>The server did not provide the automatic management setting for every selected torrent.</source>
            <translation>服务器没有为每个选择的托伦特提供自动管理设置。</translation>
        </message>
        <message>
            <source>Mixed categories</source>
            <translation>混合类别</translation>
        </message>
        <message>
            <source>The server did not provide a usable rate limit for every selected torrent.</source>
            <translation>服务器没有为每个选择的托伦特提供可用的利率限制。</translation>
        </message>
        <message>
            <source>Current server limit: %1 B/s. Editing uses whole KiB/s.</source>
            <translation>目前的服务器限制: %1 B/s. 编辑使用全 KiB/s。</translation>
        </message>
        <message>
            <source>Invalid remote location</source>
            <translation>远程位置无效</translation>
        </message>
        <message>
            <source>Enter a valid absolute directory on the remote server.</source>
            <translation>在远程服务器上输入有效的绝对目录。</translation>
        </message>
        <message>
            <source>Unavailable</source>
            <translation>不可用</translation>
        </message>
    </context>
    <context>
        <name>RemoteTorrentShareLimitsWidget</name>
        <message>
            <source>Default</source>
            <translation>默认</translation>
        </message>
        <message>
            <source>Unlimited</source>
            <translation>无限制的</translation>
        </message>
        <message>
            <source>Set to</source>
            <translation>已设为</translation>
        </message>
        <message>
            <source>Match any limit</source>
            <translation>符合任何限制</translation>
        </message>
        <message>
            <source>Match all the limits</source>
            <translation>符合所有限制</translation>
        </message>
        <message>
            <source>Stop torrent</source>
            <translation>停止 torrent</translation>
        </message>
        <message>
            <source>Remove torrent</source>
            <translation>删除 torrent</translation>
        </message>
        <message>
            <source>Remove torrent and its content</source>
            <translation>删除 torrent 及其内容</translation>
        </message>
        <message>
            <source>Enable super seeding for torrent</source>
            <translation>为 torrent 启用超级做种</translation>
        </message>
        <message>
            <source>The server's share limit contract is unknown, or required settings are unavailable.</source>
            <translation>服务器的股份限制合同不明,或者所需设置不可用。</translation>
        </message>
        <message>
            <source>Only share limits supported by this server can be edited.</source>
            <translation>只有由此服务器支持的共享限制才能编辑。</translation>
        </message>
    </context>
    <context>
        <name>RemoteTrackerEntriesDialog</name>
        <message>
            <source>The remote server or torrent selection changed.</source>
            <translation>更改了远程服务器或托伦特选项。</translation>
        </message>
        <message>
            <source>Edit trackers</source>
            <translation>编辑 tracker</translation>
        </message>
        <message>
            <source>Could not load every selected torrent's tracker list: %1</source>
            <translation>不能加载每个选择的 torrent 的跟踪列表: %1</translation>
        </message>
        <message>
            <source>Invalid tracker URL: %1</source>
            <translation>错误跟踪器 URL: %1</translation>
        </message>
        <message>
            <source>Additional trackers blocked</source>
            <translation>额外的跟踪器被阻止</translation>
        </message>
        <message>
            <source>For your safety, qBittorrent Remote does not allow adding additional trackers to private torrents. Doing so can expose the private swarm and affect ratio accounting.

You can still edit or remove existing trackers, or restore one tracker to a trackerless torrent.

If you know what you are doing and still want to add trackers, please use the server's qBittorrent Web UI.

No torrents were changed.</source>
            <translation>为了您的安全,qBittorrent Remote不允许将额外的跟踪器添加到私人旋转器中,这样做可以暴露私人旋转,并影响比例会计。

您仍然可以编辑或删除现有跟踪器,或者将一个跟踪器恢复到无跟踪器的旋转器。

如果你知道你正在做什么,并且仍然想添加跟踪器,请使用服务器的qBittorrent Web UI。

没有变更的托伦特。</translation>
        </message>
    </context>
    <context>
        <name>ServerCapabilities</name>
        <message>
            <source>Editing categories on qBittorrent %1 can reset their share limits. Use the server's native interface or upgrade the server to 5.3 or later.</source>
            <translation>在 qBittorrent %1 中编辑分类可能会重置其分享限制。请使用服务器自带的界面，或将服务器升级到 5.3 或更高版本。</translation>
        </message>
        <message>
            <source>This operation is not supported by qBittorrent %1.</source>
            <translation>此操作不受 qBittorrent %1 支持。</translation>
        </message>
        <message>
            <source>Compatibility is unknown for this operation on qBittorrent %1 (Web API %2).</source>
            <translation>无法确定此操作与 qBittorrent %1（Web API %2）的兼容性。</translation>
        </message>
        <message>
            <source>Incompatible Web API generation; this client requires Web API v2.</source>
            <translation>Web API 代际不兼容；此客户端需要 Web API v2。</translation>
        </message>
        <message>
            <source>Unrecognized stable release or Web API version; some operations are unavailable.</source>
            <translation>无法识别稳定版或 Web API 版本；部分操作不可用。</translation>
        </message>
        <message>
            <source>Daemon and Web API versions disagree on some capabilities; affected operations are unavailable.</source>
            <translation>守护进程与 Web API 版本所支持的部分功能不一致；相关操作不可用。</translation>
        </message>
        <message>
            <source>Older server: available features depend on its version and build. Not every release has been live-tested. Keep the server updated for security.</source>
            <translation>旧版服务器：可用功能取决于版本和构建方式。并非每个版本都经过实际服务器测试。为确保安全，请及时更新服务器。</translation>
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
            <source>Close %1 tab</source>
            <translation>接近 %1 选项卡</translation>
        </message>
        <message>
            <source>Free: %1</source>
            <translation>可用空间：%1</translation>
        </message>
        <message>
            <source>Start</source>
            <translation>开始</translation>
        </message>
        <message>
            <source>Force Start</source>
            <translation>力量开始</translation>
        </message>
        <message>
            <source>Set Location...</source>
            <translation>设置位置...</translation>
        </message>
        <message>
            <source>Edit trackers...</source>
            <translation>编辑Tracker...</translation>
        </message>
        <message>
            <source>New...</source>
            <translation>新...</translation>
        </message>
        <message>
            <source>Add...</source>
            <translation>添加...</translation>
        </message>
        <message>
            <source>Remove All</source>
            <translation>删除全部</translation>
        </message>
        <message>
            <source>Applied to some selected torrents; select to apply to all.</source>
            <translation>适用于某些选择的 torrents; 选择适用于所有。</translation>
        </message>
        <message>
            <source>The server has not reported this setting for every selected torrent.</source>
            <translation>服务器未在每个选择的托伦特中获取此设置。</translation>
        </message>
        <message>
            <source>Mixed selection; select to enable for all selected torrents.</source>
            <translation>混合选项; 选择,以启用所有选择的 torrents。</translation>
        </message>
        <message>
            <source>Torrent options...</source>
            <translation>多伦多选项...</translation>
        </message>
        <message>
            <source>Force Recheck</source>
            <translation>强力回归</translation>
        </message>
        <message>
            <source>Force Reannounce</source>
            <translation>强度重新启动</translation>
        </message>
        <message>
            <source>Cannot reannounce stopped, queued, errored or checking torrents.</source>
            <translation>无法重新识别停止、错误、错误或检查的旋转。</translation>
        </message>
        <message>
            <source>Queue</source>
            <translation>查询</translation>
        </message>
        <message>
            <source>Move to top</source>
            <translation>移动到顶部</translation>
        </message>
        <message>
            <source>Move up</source>
            <translation>移动上</translation>
        </message>
        <message>
            <source>Move down</source>
            <translation>移动下</translation>
        </message>
        <message>
            <source>Move to bottom</source>
            <translation>移动到底部</translation>
        </message>
        <message>
            <source>Copy</source>
            <translation>复制</translation>
        </message>
        <message>
            <source>Info hash v1</source>
            <translation>此分類上一篇: Hash V1</translation>
        </message>
        <message>
            <source>Info hash v2</source>
            <translation>關於Hash V2</translation>
        </message>
        <message>
            <source>Magnet link</source>
            <translation>磁力链接</translation>
        </message>
        <message>
            <source>Torrent ID</source>
            <translation>托伦特 ID</translation>
        </message>
        <message>
            <source>Comment</source>
            <translation>如何</translation>
        </message>
        <message>
            <source>Content Path</source>
            <translation>内容之路</translation>
        </message>
        <message>
            <source>Export .torrent...</source>
            <translation>出口 .torrent</translation>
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
        <name>SingleInstance</name>
        <message>
            <source>Select no more than 256 torrent files or magnet links at once.</source>
            <translation>每次最多选择 256 个 torrent 文件或磁力链接。</translation>
        </message>
        <message>
            <source>Invalid local file URL.</source>
            <translation>本地文件 URL 无效。</translation>
        </message>
        <message>
            <source>Only local .torrent files and magnet links can be opened.</source>
            <translation>只能打开本地 .torrent 文件和磁力链接。</translation>
        </message>
        <message>
            <source>Cannot create the application data directory.</source>
            <translation>无法创建应用数据目录。</translation>
        </message>
        <message>
            <source>Cannot resolve the application data directory.</source>
            <translation>无法确定应用程序数据目录。</translation>
        </message>
        <message>
            <source>The file-opening request is too large.</source>
            <translation>文件打开请求过大。</translation>
        </message>
        <message>
            <source>Cannot acquire the desktop instance lock.</source>
            <translation>无法获得桌面实例锁。</translation>
        </message>
        <message>
            <source>Cannot start the local file-opening service: %1</source>
            <translation>无法启动本地文件打开服务:%1</translation>
        </message>
        <message>
            <source>The existing qBittorrent Remote instance is not responding. No second instance was opened.</source>
            <translation>已运行的 qBittorrent Remote 实例没有响应。未启动第二个实例。</translation>
        </message>
        <message>
            <source>Cannot send the file-opening request.</source>
            <translation>无法发送文件打开请求。</translation>
        </message>
        <message>
            <source>The existing instance did not acknowledge the file-opening request. Check its window before retrying.</source>
            <translation>已运行的实例未确认收到文件打开请求。请先检查其窗口，再重试。</translation>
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
            <source>Upload:</source>
            <translation>上传：</translation>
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
            <source>Additional trackers are blocked on private or unknown torrents.</source>
            <translation>额外的跟踪器在私人或未知的旋转器上被阻止。</translation>
        </message>
        <message>
            <source>Tracker URL editing is unavailable.</source>
            <translation>跟踪器 URL 编辑不适用。</translation>
        </message>
        <message>
            <source>Requires qBittorrent 5.2 or newer.</source>
            <translation>需要 qBittorrent 5.2 或更高版本。</translation>
        </message>
        <message>
            <source>Requires a non-private torrent that is not queued or checking.</source>
            <translation>需要一个非私人旋转,不受审查或检查。</translation>
        </message>
        <message>
            <source>Name</source>
            <translation>名称</translation>
        </message>
        <message>
            <source>Retrieve completed files directly from this server.</source>
            <translation>从此服务器直接恢复完成的文件。</translation>
        </message>
        <message>
            <source>Select at least one fully downloaded file.</source>
            <translation>选择至少一个完整下载的文件。</translation>
        </message>
        <message>
            <source>Normal priority</source>
            <translation>正常优先事项</translation>
        </message>
        <message>
            <source>High priority</source>
            <translation>高优先事项</translation>
        </message>
        <message>
            <source>Maximum priority</source>
            <translation>最大优先事项</translation>
        </message>
        <message>
            <source>Pattern format</source>
            <translation>模型格式</translation>
        </message>
        <message>
            <source>Comment editing requires qBittorrent 5.2 or newer.</source>
            <translation>评论编辑需要 qBittorrent 5.2 或更高版本。</translation>
        </message>
        <message>
            <source>Edit the selected torrent's comment on this server.</source>
            <translation>在此服务器上编辑所选择的 torrent 的评论。</translation>
        </message>
        <message>
            <source>Edit torrent comment</source>
            <translation>编辑Torrent评论</translation>
        </message>
        <message>
            <source>The torrent selection or comment changed. Reopen the editor and try again.</source>
            <translation>Torrent 选择或评论改变了. 重新打开编辑器,然后再次尝试。</translation>
        </message>
        <message>
            <source>Changing tracker tiers requires remote Web API 2.13.0 or later.</source>
            <translation>更改跟踪器第三方需要远程 Web API 2.13.0 或更高版本。</translation>
        </message>
        <message>
            <source>Decrease selected tracker tiers</source>
            <translation>减少选择的拖拉机第三方</translation>
        </message>
        <message>
            <source>Increase selected tracker tiers</source>
            <translation>增加所选择的第三方跟踪器</translation>
        </message>
        <message>
            <source>Tracker URLs (one per line):</source>
            <translation>跟踪 URL(每行一行):</translation>
        </message>
        <message>
            <source>Additional trackers blocked</source>
            <translation>额外的跟踪器被阻止</translation>
        </message>
        <message>
            <source>Only one tracker may be restored to a private or unknown trackerless torrent.</source>
            <translation>只有一个跟踪器可以恢复到私人或未知的无跟踪器的旋转器。</translation>
        </message>
        <message>
            <source>Add peers</source>
            <translation>添加Peers</translation>
        </message>
        <message>
            <source>Enter numeric IP:port or [IPv6]:port addresses, one per line:</source>
            <translation>输入数字 IP:port 或 [IPv6]:port 地址,一行:</translation>
        </message>
        <message>
            <source>One or more peer addresses are invalid.</source>
            <translation>一个或多个联系人地址是无效的。</translation>
        </message>
        <message>
            <source>Permanently ban the selected peer IP addresses on this server? This affects all torrents on this server.</source>
            <translation>永久禁止在此服务器上选择的对手 IP 地址? 这影响该服务器上的所有 torrents。</translation>
        </message>
        <message>
            <source>Enter a valid HTTP, HTTPS or FTP URL.</source>
            <translation>输入有效的 HTTP、HTTPS 或 FTP URL。</translation>
        </message>
        <message>
            <source>Rename folder</source>
            <translation>名称文件夹</translation>
        </message>
        <message>
            <source>Rename file</source>
            <translation>改名文件</translation>
        </message>
        <message>
            <source>New name:</source>
            <translation>新名称：</translation>
        </message>
        <message>
            <source>Invalid name</source>
            <translation>残疾名称</translation>
        </message>
        <message>
            <source>Enter a single file or folder name, not a path.</source>
            <translation>输入单个文件或文件夹名称,而不是路径。</translation>
        </message>
        <message>
            <source>Could not load torrent details: %1</source>
            <translation>不能加载 torrent 细节: %1</translation>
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
            <translation>Tracker（跟踪器）地址：</translation>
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
            <source>Client</source>
            <translation>客户端</translation>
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
            <translation>Tracker（跟踪器）</translation>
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
            <extracomment>minutes</extracomment>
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
        <name>WindowsUpdate</name>
        <message>
            <source>qBittorrent Remote updates</source>
            <translation>qBittorrent Remote 更新</translation>
        </message>
        <message>
            <source>Download exceeded its allowed size or could not be written.</source>
            <translation>下载内容超过允许的大小，或无法写入文件。</translation>
        </message>
        <message>
            <source>The update request timed out.</source>
            <translation>更新请求超时。</translation>
        </message>
        <message>
            <source>The update server returned an unexpected response.</source>
            <translation>更新服务器返回了一个意想不到的回应。</translation>
        </message>
        <message>
            <source>The downloaded installer size does not match its release asset.</source>
            <translation>下载的安装程序大小与发布文件的大小不符。</translation>
        </message>
        <message>
            <source>Check for Updates</source>
            <translation>检查更新</translation>
        </message>
        <message>
            <source>This build has an unrecognized version. Check the project releases manually.</source>
            <translation>无法识别此构建版本。请手动查看项目发布的版本。</translation>
        </message>
        <message>
            <source>Checking GitHub for updates...</source>
            <translation>查看 GitHub 更新...</translation>
        </message>
        <message>
            <source>GitHub returned an invalid release list.</source>
            <translation>GitHub 返回了无效的版本列表。</translation>
        </message>
        <message>
            <source>No newer compatible release was found.</source>
            <translation>未找到更新的兼容版本。</translation>
        </message>
        <message>
            <source>Version %1 is available, but its Windows installer or SHA-256 digest is missing or invalid. No installer was downloaded.</source>
            <translation>版本 %1 已发布，但其 Windows 安装程序或 SHA-256 摘要缺失或无效。未下载安装程序。</translation>
        </message>
        <message>
            <source>Update available</source>
            <translation>可用的更新</translation>
        </message>
        <message>
            <source>Version %1 is available (installed: %2). Download the Windows installer and verify its GitHub SHA-256 digest?</source>
            <translation>版本 %1 可用（已安装：%2）。是否下载 Windows 安装程序并验证 GitHub 上公布的 SHA-256 摘要？</translation>
        </message>
        <message>
            <source>Could not create a temporary installer file.</source>
            <translation>无法创建临时安装文件。</translation>
        </message>
        <message>
            <source>Downloading and verifying the Windows installer...</source>
            <translation>正在下载并验证 Windows 安装程序...</translation>
        </message>
        <message>
            <source>Installer verification failed. Nothing will be executed.</source>
            <translation>安装程序验证失败。不会执行任何程序。</translation>
        </message>
        <message>
            <source>Install update</source>
            <translation>安装更新</translation>
        </message>
        <message>
            <source>The installer matches the published SHA-256 digest. Close qBittorrent Remote and start the installer? Remote torrents will continue running. Windows may display its usual publisher and elevation warnings.</source>
            <translation>安装程序的 SHA-256 摘要与公布的摘要一致。是否关闭 qBittorrent Remote 并启动安装程序？远程 torrent 任务将继续运行。Windows 可能显示常规的发布者和权限提升警告。</translation>
        </message>
        <message>
            <source>Could not protect the downloaded installer for verification.</source>
            <translation>无法保护已下载的安装程序以进行验证。</translation>
        </message>
        <message>
            <source>The downloaded installer changed after verification.</source>
            <translation>已下载的安装程序在验证后发生了变化。</translation>
        </message>
        <message>
            <source>The installer could not be started.</source>
            <translation>无法启动安装程序。</translation>
        </message>
        <message>
            <source>The existing installation could not be verified. Download the installer manually.</source>
            <translation>无法验证现有安装。请手动下载安装程序。</translation>
        </message>
        <message>
            <source>The existing installation path is invalid.</source>
            <translation>现有安装路径无效。</translation>
        </message>
        <message>
            <source>Windows did not start the installer (error %1).</source>
            <translation>Windows 未启动安装程序（错误 %1）。</translation>
        </message>
    </context>
</TS>

<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<!-- Experimental; upstream qBittorrent translations (GPL-3.0-or-later), commit f3cfbccd42dc07e7aa174b525f6d6dfd2d0595a0, src/lang/qbittorrent_zh_TW.ts. Remote-specific additions are AI-assisted; completion batch uses Meta M2M-100 (MIT), model facebook/m2m100_418M@55c2e61bbf05dfb8d7abccdc3fae6fc8512fd636. Not human-reviewed. -->
<TS version="2.1" language="zh_TW" sourcelanguage="en">
    <context>
        <name>AddNewTorrentDialog</name>
        <message>
            <source>...</source>
            <translation>…</translation>
        </message>
        <message>
            <source>Add to top of queue</source>
            <translation>新增至佇列頂部</translation>
        </message>
        <message>
            <source>Add/remove tags</source>
            <translation>新增/移除標籤</translation>
        </message>
        <message>
            <source>Automatic</source>
            <translation>自動</translation>
        </message>
        <message>
            <source>Automatic mode means that various torrent properties(eg save path) will be decided by the associated category</source>
            <translation>自動模式代表了多個 torrent 屬性 (例如儲存路徑) 將會由相關的分類來決定</translation>
        </message>
        <message>
            <source>Category:</source>
            <translation>分類：</translation>
        </message>
        <message>
            <source>Click [...] button to add/remove tags.</source>
            <translation>點擊 [...] 按鈕以新增/移除標籤。</translation>
        </message>
        <message>
            <source>&lt;p&gt;If set, qBittorrent will assume that all files are present for this torrent and that they all match the hashes in the torrent file. The use case for this mode is if a torrent is created and seeded, or if the user already knows that all the files are complete, this is a way to perform only basic file checks and skip initial hash checks.&lt;/p&gt;&lt;p&gt;The piece hash will be checked when it is requested for the first time by a peer. If a hash check fails, all files in this torrent will be rechecked.&lt;/p&gt;</source>
            <translation>&lt;p&gt;啟用此設定後，qBittorrent 會假定此種子的所有檔案均已存在，且符合種子檔案中的雜湊值。此模式適用於已建立且準備做種的種子，或使用者已確認所有檔案完整的情況。此模式只執行基本檔案檢查，並略過初始雜湊檢查。&lt;/p&gt;&lt;p&gt;當對等節點首次要求某個分片時，系統會檢查該分片的雜湊值。若雜湊檢查失敗，將重新檢查此種子的所有檔案。&lt;/p&gt;</translation>
        </message>
        <message>
            <source>Comment:</source>
            <translation>註解：</translation>
        </message>
        <message>
            <source>Save as .torrent file...</source>
            <translation>另存為 .torrent 檔案…</translation>
        </message>
        <message>
            <source>Content layout:</source>
            <translation>內容佈局：</translation>
        </message>
        <message>
            <source>Create subfolder</source>
            <translation>建立子資料夾</translation>
        </message>
        <message>
            <source>Date:</source>
            <translation>日期：</translation>
        </message>
        <message>
            <source>Do not delete .torrent file</source>
            <translation>不要刪除 .torrent 檔案</translation>
        </message>
        <message>
            <source>Don't create subfolder</source>
            <translation>不要建立子資料夾</translation>
        </message>
        <message>
            <source>Download first and last pieces first</source>
            <translation>先下載第一和最後一塊</translation>
        </message>
        <message>
            <source>Download in sequential order</source>
            <translation>依順序下載</translation>
        </message>
        <message>
            <source>Info hash v1:</source>
            <translation>資訊雜湊值 v1：</translation>
        </message>
        <message>
            <source>Info hash v2:</source>
            <translation>資訊雜湊值 v2：</translation>
        </message>
        <message>
            <source>Manual</source>
            <translation>手動</translation>
        </message>
        <message>
            <source>Never show again</source>
            <translation>不要再顯示</translation>
        </message>
        <message>
            <source>Original</source>
            <translation>原始</translation>
        </message>
        <message>
            <source>Remember last used save path</source>
            <translation>記住最後一次使用的儲存路徑</translation>
        </message>
        <message>
            <source>Save at</source>
            <translation>儲存至</translation>
        </message>
        <message>
            <source>Seed mode</source>
            <translation>種子模式</translation>
        </message>
        <message>
            <source>Select All</source>
            <translation>全選</translation>
        </message>
        <message>
            <source>Select None</source>
            <translation>全不選</translation>
        </message>
        <message>
            <source>Set as default category</source>
            <translation>設為預設分類</translation>
        </message>
        <message>
            <source>Size:</source>
            <translation>大小：</translation>
        </message>
        <message>
            <source>Start torrent</source>
            <translation>開始 torrent</translation>
        </message>
        <message>
            <source>Stop condition:</source>
            <translation>停止條件：</translation>
        </message>
        <message>
            <source>Tags:</source>
            <translation>標籤：</translation>
        </message>
        <message>
            <source>Torrent information</source>
            <translation>Torrent 資訊</translation>
        </message>
        <message>
            <source>Torrent Management Mode:</source>
            <translation>Torrent 管理模式：</translation>
        </message>
        <message>
            <source>Torrent options</source>
            <translation>Torrent 選項</translation>
        </message>
        <message>
            <source>Use another path for incomplete torrent</source>
            <translation>使用其他路徑取得不完整的 torrent</translation>
        </message>
        <message>
            <source>When checked, the .torrent file will not be deleted regardless of the settings at the "Download" page of the Options dialog</source>
            <translation>勾選後，無論選項對話方塊的「下載」頁面如何設定，均不會刪除 .torrent 檔案。</translation>
        </message>
    </context>
    <context>
        <name>BanListOptionsDialog</name>
        <message>
            <source>Ban IP</source>
            <translation>封鎖 IP</translation>
        </message>
        <message>
            <source>Delete</source>
            <translation>刪除</translation>
        </message>
        <message>
            <source>List of banned IP addresses</source>
            <translation>被封鎖的 IP 位置清單</translation>
        </message>
    </context>
    <context>
        <name>CompletionNotifier</name>
        <message>
            <source>Torrent download completed — %1</source>
            <translation>託倫特下載完成 - %1</translation>
        </message>
        <message numerus="yes">
            <source>%n torrent(s) completed — %1</source>
            <translation>
                <numerusform>%n 個 torrent 已完成 — %1</numerusform>
            </translation>
        </message>
        <message numerus="yes">
            <source>
…and %n more</source>
            <translation>
                <numerusform>
…以及其他 %n 個</numerusform>
            </translation>
        </message>
        <message>
            <source>Torrent added — %1</source>
            <translation>新增 Torrent — %1</translation>
        </message>
        <message numerus="yes">
            <source>%n torrent(s) added — %1</source>
            <translation>
                <numerusform>已新增 %n 個 torrent — %1</numerusform>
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
            <translation>無法移除伺服器</translation>
        </message>
        <message>
            <source>Cannot save server</source>
            <translation>無法儲存伺服器</translation>
        </message>
        <message>
            <source>Connect</source>
            <translation>連線</translation>
        </message>
        <message>
            <source>Connect automatically on startup</source>
            <translation>啟動時自動連線</translation>
        </message>
        <message>
            <source>Connect to qBittorrent Server</source>
            <translation>連線至 qBittorrent 伺服器</translation>
        </message>
        <message>
            <source>Invalid server</source>
            <translation>無效的伺服器</translation>
        </message>
        <message>
            <source>Name:</source>
            <translation>名稱：</translation>
        </message>
        <message>
            <source>New</source>
            <translation>新增</translation>
        </message>
        <message>
            <source>http://server:8080 or https://server:8080</source>
            <translation>http://server:8080 或 https://server:8080</translation>
        </message>
        <message>
            <source>Password:</source>
            <translation>密碼：</translation>
        </message>
        <message>
            <source>Passwords are never stored in profile settings. When Remember password is selected, the operating system's protected credential store is used. A blank password is allowed for servers configured for passwordless access. HTTPS certificate trust remains separate.</source>
            <translation>密碼絕不會儲存在設定檔設定中。選取「記住密碼」後，將使用作業系統受保護的認證儲存區。設定為無密碼存取的伺服器允許使用空白密碼。HTTPS 憑證信任獨立管理。</translation>
        </message>
        <message>
            <source>Provide a name and a valid http:// or https:// server URL.</source>
            <translation>請提供名稱及有效的 http:// 或 https:// 伺服器 URL。</translation>
        </message>
        <message>
            <source>QtKeychain secure storage support was not built in.</source>
            <translation>編譯時未包含 QtKeychain 安全儲存支援。</translation>
        </message>
        <message>
            <source>Remember password securely</source>
            <translation>安全地記住密碼</translation>
        </message>
        <message>
            <source>Remove</source>
            <translation>移除</translation>
        </message>
        <message>
            <source>Remove server</source>
            <translation>移除伺服器</translation>
        </message>
        <message>
            <source>Remove the saved server "%1"?</source>
            <translation>移除已儲存的伺服器「%1」？</translation>
        </message>
        <message>
            <source>Save</source>
            <translation>儲存</translation>
        </message>
        <message>
            <source>Saved servers:</source>
            <translation>已儲存的伺服器：</translation>
        </message>
        <message>
            <source>Server URL:</source>
            <translation>伺服器 URL：</translation>
        </message>
        <message>
            <source>The saved server could not be removed.</source>
            <translation>無法移除已儲存的伺服器。</translation>
        </message>
        <message>
            <source>The server profile could not be saved.</source>
            <translation>無法儲存伺服器設定檔。</translation>
        </message>
        <message>
            <source>Username:</source>
            <translation>使用者名稱：</translation>
        </message>
    </context>
    <context>
        <name>CredentialVault</name>
        <message>
            <source>Invalid saved server profile.</source>
            <translation>Invalid 儲存伺服器個人資料。</translation>
        </message>
    </context>
    <context>
        <name>FilterSidebar</name>
        <message>
            <source>Add category...</source>
            <translation>新增分類…</translation>
        </message>
        <message>
            <source>Add subcategory...</source>
            <translation>新增子分類…</translation>
        </message>
        <message>
            <source>Add tag...</source>
            <translation>新增標籤…</translation>
        </message>
        <message>
            <source>All (%1)</source>
            <translation>全部 (%1)</translation>
        </message>
        <message>
            <source>Categories</source>
            <translation>分類</translation>
        </message>
        <message>
            <source>Edit category...</source>
            <translation>編輯分類…</translation>
        </message>
        <message>
            <source>Force start torrents</source>
            <translation>強制開始 torrent</translation>
        </message>
        <message>
            <source>Remove category</source>
            <translation>移除分類</translation>
        </message>
        <message>
            <source>Remove tag</source>
            <translation>移除標籤</translation>
        </message>
        <message>
            <source>Remove torrents</source>
            <translation>移除 torrents</translation>
        </message>
        <message>
            <source>Remove tracker</source>
            <translation>移除 Tracker</translation>
        </message>
        <message>
            <source>Select All to show every torrent. Directory counts and filtering match only their exact save paths unless Include subfolders is enabled in the right-click menu.</source>
            <translation>選取「全部」以顯示所有種子。目錄計數及篩選僅符合確切的儲存路徑，除非在右鍵選單中啟用「包含子資料夾」。</translation>
        </message>
        <message>
            <source>%1 (%2)</source>
            <translation>%1 (%2)</translation>
        </message>
        <message>
            <source>Remove unused categories</source>
            <translation>移除未使用的分類</translation>
        </message>
        <message>
            <source>Remove unused tags</source>
            <translation>移除未使用的標籤</translation>
        </message>
        <message>
            <source>Start torrents</source>
            <translation>啟動 torrent</translation>
        </message>
        <message>
            <source>Status</source>
            <translation>狀態</translation>
        </message>
        <message>
            <source>Stop torrents</source>
            <translation>停止 torrent</translation>
        </message>
        <message>
            <source>Tags</source>
            <translation>標籤</translation>
        </message>
        <message>
            <source>Tracker status</source>
            <translation>Tracker 狀態</translation>
        </message>
        <message>
            <source>Trackers</source>
            <translation>追蹤者</translation>
        </message>
        <message>
            <source>All</source>
            <translation>所有</translation>
        </message>
        <message>
            <source>Directories</source>
            <translation>目錄</translation>
        </message>
        <message>
            <source>Include subfolders</source>
            <translation>包含子資料夾</translation>
        </message>
        <message>
            <source>Other error</source>
            <translation>其他錯誤</translation>
        </message>
        <message>
            <source>Tracker error</source>
            <translation>Tracker 錯誤</translation>
        </message>
        <message>
            <source>Trackerless</source>
            <translation>無 Tracker</translation>
        </message>
        <message>
            <source>Uncategorized</source>
            <translation>未分類</translation>
        </message>
        <message>
            <source>Untagged</source>
            <translation>未標籤</translation>
        </message>
        <message>
            <source>Warning</source>
            <translation>警告</translation>
        </message>
        <message>
            <source>Downloading</source>
            <translation>正在下載</translation>
        </message>
        <message>
            <source>Seeding</source>
            <translation>正在做種</translation>
        </message>
        <message>
            <source>Completed</source>
            <translation>已完成</translation>
        </message>
        <message>
            <source>Running</source>
            <translation>執行中</translation>
        </message>
        <message>
            <source>Stopped</source>
            <translation>已停止</translation>
        </message>
        <message>
            <source>Active</source>
            <translation>作用中</translation>
        </message>
        <message>
            <source>Inactive</source>
            <translation>非作用中</translation>
        </message>
        <message>
            <source>Stalled</source>
            <translation>停滯</translation>
        </message>
        <message>
            <source>Stalled Uploading</source>
            <translation>上傳停滯</translation>
        </message>
        <message>
            <source>Stalled Downloading</source>
            <translation>下載停滯</translation>
        </message>
        <message>
            <source>Checking</source>
            <translation>正在檢查</translation>
        </message>
        <message>
            <source>Moving</source>
            <translation>正在移動</translation>
        </message>
        <message>
            <source>Errored</source>
            <translation>發生錯誤</translation>
        </message>
    </context>
    <context>
        <name>Localization</name>
        <message>
            <source>Cannot open translations folder.</source>
            <translation>無法開啟翻譯資料夾。</translation>
        </message>
        <message>
            <source>Changes take effect the next time you start qBittorrent Remote.</source>
            <translation>變更將於下次啟動 qBittorrent Remote 時生效。</translation>
        </message>
        <message>
            <source>English</source>
            <translation>英語</translation>
        </message>
        <message>
            <source>Experimental — %1</source>
            <translation>實驗性 — %1</translation>
        </message>
        <message>
            <source>Experimental translations are not fully human-reviewed. External translations are supplied by users. Untranslated text remains in English.</source>
            <translation>實驗性翻譯尚未經完整的人工審閱。外部翻譯由使用者提供。未翻譯的文字仍以英語顯示。</translation>
        </message>
        <message>
            <source>External — %1</source>
            <translation>外部 — %1</translation>
        </message>
        <message>
            <source>Interface language</source>
            <translation>介面語言</translation>
        </message>
        <message>
            <source>Open translations folder</source>
            <translation>開啟翻譯資料夾</translation>
        </message>
    </context>
    <context>
        <name>MainWindow</name>
        <message>
            <source>&amp;About</source>
            <translation>關於 (&amp;A)</translation>
        </message>
        <message>
            <source>&amp;Add Torrent File...</source>
            <translation>新增 torrent 檔案… (&amp;A)</translation>
        </message>
        <message>
            <source>&amp;Clear Password</source>
            <translation>清除密碼 (&amp;C)</translation>
        </message>
        <message>
            <source>&amp;Do nothing</source>
            <translation>不做任何事(&amp;D)</translation>
        </message>
        <message>
            <source>&amp;Documentation</source>
            <translation>說明文件 (&amp;D)</translation>
        </message>
        <message>
            <source>&amp;Edit</source>
            <translation>編輯 (&amp;E)</translation>
        </message>
        <message>
            <source>&amp;Exit qBittorrent</source>
            <translation>結束 qbittorrent (&amp;E)</translation>
        </message>
        <message>
            <source>&amp;File</source>
            <translation>檔案 (&amp;F)</translation>
        </message>
        <message>
            <source>&amp;Help</source>
            <translation>說明 (&amp;H)</translation>
        </message>
        <message>
            <source>&amp;Hibernate System</source>
            <translation>系統休眠 (&amp;H)</translation>
        </message>
        <message>
            <source>&amp;Log</source>
            <translation>記錄 (&amp;L)</translation>
        </message>
        <message>
            <source>&amp;Options...</source>
            <translation>選項… (&amp;O)</translation>
        </message>
        <message>
            <source>&amp;Plugins</source>
            <translation>外掛程式(&amp;P)</translation>
        </message>
        <message>
            <source>&amp;Reboot System</source>
            <translation>重啟系統(&amp;R)</translation>
        </message>
        <message>
            <source>&amp;Remove</source>
            <translation>移除(&amp;R)</translation>
        </message>
        <message>
            <source>&amp;RSS Reader</source>
            <translation>RSS 閱讀器 (&amp;R)</translation>
        </message>
        <message>
            <source>&amp;Set Password</source>
            <translation>設定密碼 (&amp;S)</translation>
        </message>
        <message>
            <source>&amp;Statistics</source>
            <translation>統計資料 (&amp;S)</translation>
        </message>
        <message>
            <source>&amp;Suspend System</source>
            <translation>系統暫停 (&amp;S)</translation>
        </message>
        <message>
            <source>&amp;Tools</source>
            <translation>工具 (&amp;T)</translation>
        </message>
        <message>
            <source>&amp;Top Toolbar</source>
            <translation>頂端工具列 (&amp;T)</translation>
        </message>
        <message>
            <source>&amp;View</source>
            <translation>檢視 (&amp;V)</translation>
        </message>
        <message>
            <source>Add Torrent &amp;Link...</source>
            <translation>新增 torrent 連結 (&amp;L)</translation>
        </message>
        <message>
            <source>Alternative Speed Limits</source>
            <translation>替補速率限制</translation>
        </message>
        <message>
            <source>Bottom of Queue</source>
            <translation>佇列底部</translation>
        </message>
        <message>
            <source>Check for Program Updates</source>
            <translation>檢查程式更新</translation>
        </message>
        <message>
            <source>Check for Updates</source>
            <translation>檢查更新</translation>
        </message>
        <message>
            <source>Close Tab</source>
            <translation>關閉分頁</translation>
        </message>
        <message>
            <source>Close Window</source>
            <translation>關閉視窗</translation>
        </message>
        <message>
            <source>Connect to Server...</source>
            <translation>連線至伺服器...</translation>
        </message>
        <message>
            <source>Connected to %1 — qBittorrent %2 (Web API %3).</source>
            <translation>已連線至 %1 — qBittorrent %2（Web API %3）。</translation>
        </message>
        <message>
            <source>Connecting to %1...</source>
            <translation>正在連線至 %1...</translation>
        </message>
        <message>
            <source>Critical Messages</source>
            <translation>重要訊息</translation>
        </message>
        <message>
            <source>Decrease Font Size</source>
            <translation>縮小字型</translation>
        </message>
        <message>
            <source>Disconnect</source>
            <translation>中斷連線</translation>
        </message>
        <message>
            <source>Disconnected manually.</source>
            <translation>已手動中斷連線。</translation>
        </message>
        <message>
            <source>Display Top Toolbar</source>
            <translation>顯示頂端工具列</translation>
        </message>
        <message>
            <source>Do&amp;nate!</source>
            <translation>捐款！(&amp;N)</translation>
        </message>
        <message>
            <source>E&amp;xit</source>
            <translation>離開 (&amp;X)</translation>
        </message>
        <message>
            <source>File Transfers</source>
            <translation>檔案傳輸</translation>
        </message>
        <message>
            <source>Filter by:</source>
            <translation>過濾條件：</translation>
        </message>
        <message>
            <source>Filter torrents...</source>
            <translation>過濾 torrent……</translation>
        </message>
        <message>
            <source>Filters Sidebar</source>
            <translation>過濾條件側邊欄</translation>
        </message>
        <message>
            <source>Font Size</source>
            <translation>字型大小</translation>
        </message>
        <message>
            <source>If you like qBittorrent, please donate!</source>
            <translation>如果您喜歡 qBittorrent，請捐款！</translation>
        </message>
        <message>
            <source>Increase Font Size</source>
            <translation>放大字型</translation>
        </message>
        <message>
            <source>Information Messages</source>
            <translation>資訊訊息</translation>
        </message>
        <message>
            <source>L&amp;ock qBittorrent</source>
            <translation>鎖定 qBittorrent (&amp;O)</translation>
        </message>
        <message>
            <source>Language...</source>
            <translation>語言...</translation>
        </message>
        <message>
            <source>Lock</source>
            <translation>鎖定</translation>
        </message>
        <message>
            <source>Manage Cookies...</source>
            <translation>管理 cookie…</translation>
        </message>
        <message>
            <source>Manage installed plugins</source>
            <translation>管理已安裝的外掛程式</translation>
        </message>
        <message>
            <source>Manage Plugins...</source>
            <translation>管理外掛程式⋯⋯</translation>
        </message>
        <message>
            <source>Manage stored network cookies</source>
            <translation>管理儲存的網路 cookie…</translation>
        </message>
        <message>
            <source>Move down in the queue</source>
            <translation>在佇列中向下移動</translation>
        </message>
        <message>
            <source>Move Down Queue</source>
            <translation>在佇列中向下移動</translation>
        </message>
        <message>
            <source>Move to the bottom of the queue</source>
            <translation>移動到佇列底部</translation>
        </message>
        <message>
            <source>Move to the top of the queue</source>
            <translation>移動到佇列頂部</translation>
        </message>
        <message>
            <source>Move up in the queue</source>
            <translation>在佇列中向上移動</translation>
        </message>
        <message>
            <source>Move Up Queue</source>
            <translation>在佇列中向上移動</translation>
        </message>
        <message>
            <source>Normal Messages</source>
            <translation>一般訊息</translation>
        </message>
        <message>
            <source>Not connected to a server</source>
            <translation>未連線至伺服器</translation>
        </message>
        <message>
            <source>On Downloads &amp;Done</source>
            <translation>當下載完成 (&amp;D)</translation>
        </message>
        <message>
            <source>Open</source>
            <translation>開啟</translation>
        </message>
        <message>
            <source>Open Destination Folder</source>
            <translation>開啟目的地資料夾</translation>
        </message>
        <message>
            <source>Open Folder</source>
            <translation>開啟資料夾</translation>
        </message>
        <message>
            <source>Open URL</source>
            <translation>開啟 URL</translation>
        </message>
        <message>
            <source>Pau&amp;se Session</source>
            <translation>暫停工作階段(&amp;S)</translation>
        </message>
        <message>
            <source>Preferences...</source>
            <translation>偏好設定...</translation>
        </message>
        <message>
            <source>R&amp;esume Session</source>
            <translation>繼續工作階段(&amp;E)</translation>
        </message>
        <message>
            <source>Reconnect</source>
            <translation>重新連線</translation>
        </message>
        <message>
            <source>Reset Font Size</source>
            <translation>重設字型大小</translation>
        </message>
        <message>
            <source>S&amp;peed in Title Bar</source>
            <translation>在標題列顯示速率 (&amp;P)</translation>
        </message>
        <message>
            <source>Search &amp;Engine</source>
            <translation>搜尋引擎 (&amp;E)</translation>
        </message>
        <message>
            <source>Server disconnected</source>
            <translation>伺服器連線已中斷</translation>
        </message>
        <message>
            <source>Set Global Speed Limits...</source>
            <translation>設定全域速率限制…</translation>
        </message>
        <message>
            <source>Sh&amp;utdown System</source>
            <translation>關機 (&amp;U)</translation>
        </message>
        <message>
            <source>Show</source>
            <translation>顯示</translation>
        </message>
        <message>
            <source>Show Transfer Speed in Title Bar</source>
            <translation>在標題列顯示傳輸速率</translation>
        </message>
        <message>
            <source>Sta&amp;rt</source>
            <translation>啟動(&amp;R)</translation>
        </message>
        <message>
            <source>Status &amp;Bar</source>
            <translation>狀態列 (&amp;B)</translation>
        </message>
        <message>
            <source>Sto&amp;p</source>
            <translation>停止(&amp;P)</translation>
        </message>
        <message>
            <source>Top of Queue</source>
            <translation>佇列頂部</translation>
        </message>
        <message>
            <source>Torrent &amp;Creator</source>
            <translation>Torrent 製作器 (&amp;C)</translation>
        </message>
        <message>
            <source>Transfers</source>
            <translation>傳輸</translation>
        </message>
        <message>
            <source>UI lock password</source>
            <translation>UI 鎖定密碼</translation>
        </message>
        <message>
            <source>Warning Messages</source>
            <translation>警告訊息</translation>
        </message>
        <message>
            <source> (Disconnected)</source>
            <translation> （已中斷連線）</translation>
        </message>
        <message>
            <source> Last known torrent data is stale.</source>
            <translation> 上次取得的 torrent 資料已過時。</translation>
        </message>
        <message>
            <source>[D: %1, U: %2] %3</source>
            <translation>[下載：%1，上傳：%2] %3</translation>
        </message>
        <message>
            <source>[PAUSED] %1</source>
            <translation>[已暫停] %1</translation>
        </message>
        <message>
            <source>A selected file has an unsafe local path.</source>
            <translation>所選檔案的本機路徑不安全。</translation>
        </message>
        <message>
            <source>About qBittorrent Remote</source>
            <translation>關於 qBittorrent Remote</translation>
        </message>
        <message>
            <source>Add tag</source>
            <translation>新增標籤</translation>
        </message>
        <message>
            <source>Add tags</source>
            <translation>新增標籤</translation>
        </message>
        <message>
            <source>All files (*)</source>
            <translation>所有檔案 (*)</translation>
        </message>
        <message>
            <source>Alternative speed limits</source>
            <translation>替補速率限制</translation>
        </message>
        <message>
            <source>BitTorrent connection status</source>
            <translation>BitTorrent 連線狀態</translation>
        </message>
        <message>
            <source>Cancel transfers</source>
            <translation>取消傳輸</translation>
        </message>
        <message>
            <source>Cannot open destination folder</source>
            <translation>無法開啟目的地資料夾</translation>
        </message>
        <message>
            <source>Cannot open torrent file</source>
            <translation>無法開啟 torrent 檔案</translation>
        </message>
        <message>
            <source>Cannot read torrent file</source>
            <translation>無法讀取 torrent 檔案</translation>
        </message>
        <message>
            <source>Certificate Identity Mismatch</source>
            <translation>憑證身分不符</translation>
        </message>
        <message>
            <source>Choose folder to save exported .torrent files</source>
            <translation>選擇儲存所匯出 .torrent 檔案的資料夾</translation>
        </message>
        <message>
            <source>Click to switch to alternative speed limits</source>
            <translation>點選來切換至替補速率限制</translation>
        </message>
        <message>
            <source>Click to switch to regular speed limits</source>
            <translation>點選來切換至一般速率限制</translation>
        </message>
        <message>
            <source>Close tab</source>
            <translation>關閉分頁</translation>
        </message>
        <message>
            <source>Confirm torrent recheck</source>
            <translation>Torrent 重新檢查確認</translation>
        </message>
        <message>
            <source>Destination</source>
            <translation>目的地</translation>
        </message>
        <message>
            <source>DHT: %1 nodes</source>
            <translation>DHT：%1 個節點</translation>
        </message>
        <message>
            <source>Disconnect and close tab</source>
            <translation>中斷連線並關閉分頁</translation>
        </message>
        <message>
            <source>Disconnect from Server</source>
            <translation>中斷伺服器連線</translation>
        </message>
        <message>
            <source>%1h %2m %3s</source>
            <translation>%1h %2m %3s</translation>
        </message>
        <message>
            <source>%1 / %2 • %3 saved, %4 pending • Average %5 • ETA %6</source>
            <translation>%1 / %2 • %3 儲存, %4 延伸 • 平均 %5 • ETA %6</translation>
        </message>
        <message>
            <source>Downloading</source>
            <translation>下載中</translation>
        </message>
        <message>
            <source>Enable</source>
            <translation>啟用</translation>
        </message>
        <message>
            <source>Export .torrent</source>
            <translation>匯出 .torrent</translation>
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
            <translation>篩選 feed 項目……</translation>
        </message>
        <message>
            <source>L&amp;ock qBittorrent Remote</source>
            <translation>關閉 qBittorrent Remote (&amp;O)</translation>
        </message>
        <message>
            <source>&amp;Lock now</source>
            <translation>現在鎖 (&amp;L)</translation>
        </message>
        <message>
            <source>Clear UI lock password</source>
            <translation>清晰的UI鎖密碼</translation>
        </message>
        <message>
            <source>Enter the current interface lock password to remove it.</source>
            <translation>輸入當前的介面鎖密碼以刪除它。</translation>
        </message>
        <message>
            <source>Choose a password for the local desktop interface. It is independent of server credentials. Keep it somewhere safe.</source>
            <translation>選擇一個密碼為本地桌面介面. 它是獨立的伺服器認證. 保持它在某個地方安全。</translation>
        </message>
        <message>
            <source>Current password:</source>
            <translation>現行密碼:</translation>
        </message>
        <message>
            <source>New password:</source>
            <translation>新密碼:</translation>
        </message>
        <message>
            <source>Confirm password:</source>
            <translation>確認密碼:</translation>
        </message>
        <message>
            <source>Incorrect current password.</source>
            <translation>目前密碼不正確。</translation>
        </message>
        <message>
            <source>Enter a nonempty password and matching confirmation.</source>
            <translation>輸入一個不合格的密碼和匹配確認。</translation>
        </message>
        <message>
            <source>The password change could not be saved.</source>
            <translation>密碼更改無法儲存。</translation>
        </message>
        <message>
            <source>Lock interface</source>
            <translation>鎖介面</translation>
        </message>
        <message>
            <source>Close open dialogs and finish the current interactive operation before locking.</source>
            <translation>關閉開放對話,並在關閉之前完成當前的互動操作。</translation>
        </message>
        <message>
            <source>The stored password verifier is invalid. The interface was not locked.</source>
            <translation>儲存的密碼驗證器是無效的,介面未被鎖定。</translation>
        </message>
        <message>
            <source>The lock state could not be saved.</source>
            <translation>封鎖狀態無法挽救。</translation>
        </message>
        <message>
            <source>qBittorrent Remote — Locked</source>
            <translation>qBittorrent Remote - 鎖定</translation>
        </message>
        <message>
            <source>Enter the local interface password to unlock.
Remote torrents continue running.</source>
            <translation>輸入本地介面密碼以解鎖。
遠端渦輪機繼續執行。</translation>
        </message>
        <message>
            <source>Interface lock password</source>
            <translation>介面鎖密碼</translation>
        </message>
        <message>
            <source>Unlock</source>
            <translation>解鎖</translation>
        </message>
        <message>
            <source>Quit</source>
            <translation>退出</translation>
        </message>
        <message>
            <source>The stored password verifier is invalid. The interface remains locked.</source>
            <translation>儲存的密碼驗證器是無效的,介面仍然鎖定。</translation>
        </message>
        <message>
            <source>Incorrect password.</source>
            <translation>密碼不正確。</translation>
        </message>
        <message>
            <source>The unlocked state could not be saved. The interface remains locked.</source>
            <translation>解鎖狀態無法儲存,介面仍然鎖定。</translation>
        </message>
        <message>
            <source>Info Hash v1</source>
            <translation>資訊雜湊值 v1</translation>
        </message>
        <message>
            <source>Interface locked</source>
            <translation>介面已鎖定</translation>
        </message>
        <message>
            <source>Invalid remote location</source>
            <translation>遠端位置無效</translation>
        </message>
        <message>
            <source>Invalid tag name</source>
            <translation>無效的標籤名稱</translation>
        </message>
        <message>
            <source>Invalid torrent file</source>
            <translation>torrent 檔案無效</translation>
        </message>
        <message>
            <source>Invalid torrent metadata</source>
            <translation>torrent 中繼資料無效</translation>
        </message>
        <message>
            <source>Name</source>
            <translation>名稱</translation>
        </message>
        <message>
            <source>New Category</source>
            <translation>新分類</translation>
        </message>
        <message>
            <source>New name:</source>
            <translation>新名稱：</translation>
        </message>
        <message>
            <source>No direct connections. This may indicate network configuration problems.</source>
            <translation>沒有直接的連線。這表示您的網路設定可能有問題。</translation>
        </message>
        <message>
            <source>No new torrents</source>
            <translation>沒有新 torrent</translation>
        </message>
        <message>
            <source>Not saved</source>
            <translation>未儲存</translation>
        </message>
        <message>
            <source>Offline. This usually means that qBittorrent failed to listen on the selected port for incoming connections.</source>
            <translation>離線。這通常表示 qBittorrent 監聽進來連線的埠失敗。</translation>
        </message>
        <message>
            <source>Online</source>
            <translation>線上</translation>
        </message>
        <message>
            <source>Received</source>
            <translation>接收</translation>
        </message>
        <message>
            <source>Hide this window and continue downloading. Reopen it from View &gt; File Transfers.</source>
            <translation>隱藏此視窗並繼續下載. 在 View &gt; File Transfers 中重新開啟。</translation>
        </message>
        <message>
            <source>%1 — Transfer %2 (%3 file(s))</source>
            <translation>%1 — 傳輸 %2 (%3 檔案(s))</translation>
        </message>
        <message>
            <source>Queued</source>
            <translation>佇列</translation>
        </message>
        <message>
            <source>Remote file retrieval</source>
            <translation>遠端檔案擷取</translation>
        </message>
        <message>
            <source>Removal confirmation</source>
            <translation>移除確認</translation>
        </message>
        <message>
            <source>Remove all tags</source>
            <translation>移除所有標籤</translation>
        </message>
        <message>
            <source>Remove category</source>
            <translation>移除分類</translation>
        </message>
        <message>
            <source>Remove torrents</source>
            <translation>移除 torrents</translation>
        </message>
        <message>
            <source>Rename</source>
            <translation>重新命名</translation>
        </message>
        <message>
            <source>Replace All</source>
            <translation>全部取代</translation>
        </message>
        <message>
            <source>Replace existing file?</source>
            <translation>取代現有檔案？</translation>
        </message>
        <message>
            <source>Retry Failed Files</source>
            <translation>重試失敗的檔案</translation>
        </message>
        <message>
            <source>RSS Reader</source>
            <translation>RSS 閱讀器</translation>
        </message>
        <message>
            <source>Run in Background</source>
            <translation>在背景執行</translation>
        </message>
        <message>
            <source>Save files locally</source>
            <translation>將檔案儲存至本機</translation>
        </message>
        <message>
            <source>qBittorrent Remote</source>
            <translation>qBittorrent Remote</translation>
        </message>
        <message>
            <source>Last external addresses reported by the selected server, not this computer.</source>
            <translation>最後的外部地址由選擇的伺服器報告,而不是這個計算機。</translation>
        </message>
        <message>
            <source>DHT: —</source>
            <translation>DHT: —</translation>
        </message>
        <message>
            <source>DHT nodes reported by the selected server.</source>
            <translation>DHT 節點由所選擇的伺服器報告。</translation>
        </message>
        <message>
            <source>Torrents: —</source>
            <translation>多倫多: -</translation>
        </message>
        <message>
            <source>Torrents visible after all filters / total on the selected server</source>
            <translation>所有過濾器 / 總在所選擇的伺服器後可見的託倫特</translation>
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
            <translation>可用空間：—</translation>
        </message>
        <message>
            <source>Free space on the selected server's default save drive, not this computer.</source>
            <translation>所選伺服器預設儲存磁碟的可用空間，而非此電腦的可用空間。</translation>
        </message>
        <message>
            <source>%1 Preferences...</source>
            <translation>%1 偏好</translation>
        </message>
        <message>
            <source>Save Path</source>
            <translation>儲存路徑</translation>
        </message>
        <message>
            <source>Check for Updates...</source>
            <translation>檢視更新...</translation>
        </message>
        <message>
            <source>Install qBittorrent Remote with its Windows installer before using integrated updates.</source>
            <translation>安裝 qBittorrent Remote 與其 Windows 安裝器之前使用整合更新。</translation>
        </message>
        <message>
            <source>Another operation is pending. Finish it before installing an update.</source>
            <translation>另一個操作正在等待,在安裝更新之前完成。</translation>
        </message>
        <message>
            <source>&lt;h2&gt;qBittorrent Remote&lt;/h2&gt;&lt;p&gt;Version %1&lt;/p&gt;&lt;p&gt;A native Qt desktop client for remote qBittorrent servers.&lt;/p&gt;&lt;p&gt;Built with Qt %2 (runtime %3).&lt;/p&gt;&lt;p&gt;Licensed under GPL-3.0-or-later. Based on the upstream qBittorrent interface; original copyright and license terms are retained.&lt;/p&gt;&lt;p&gt;&lt;a href='https://github.com/username227/qBittorrent-remote'&gt;Project repository&lt;/a&gt; · &lt;a href='https://github.com/username227/qBittorrent-remote/blob/master/LICENSE'&gt;License&lt;/a&gt;&lt;br&gt;&lt;a href='https://www.qbittorrent.org/'&gt;Upstream qBittorrent&lt;/a&gt; · &lt;a href='https://wiki.qbittorrent.org/'&gt;Upstream documentation&lt;/a&gt;&lt;/p&gt;</source>
            <translation>&lt;h2&gt;qBittorrent Remote&lt;/h2&gt;&lt;p&gt;版本 %1&lt;/p&gt;&lt;p&gt;原住民 Qt 桌面客戶端遠端 qBittorrent 伺服器&lt;/p&gt;&lt;p&gt;由 Qt 構建 %2 (重定向) %3).&lt;/p&gt;&lt;p&gt;根據 GPL 3.0 或更晚的許可,基於上流 qBittorrent 介面;原始版權和許可條款保留。&lt;/p&gt;&lt;p&gt;&lt;a href='https://github.com/username227/qBittorrent-remote'&gt;專案備份&lt;/a&gt; · &lt;a href='https://github.com/username227/qBittorrent-remote/blob/master/LICENSE'&gt;許可證&lt;/a&gt;&lt;br&gt;&lt;a href='https://www.qbittorrent.org/'&gt;升流 qBittorrent&lt;/a&gt; · &lt;a href='https://wiki.qbittorrent.org/'&gt;Upstream 文件&lt;/a&gt;&lt;/p&gt;</translation>
        </message>
        <message>
            <source>This torrent is already present on %1. Trackers cannot be merged because it is a private torrent.</source>
            <translation>這個 torrent 已經存在於 %1. 跟蹤器不能合併,因為它是一個私人 torrent。</translation>
        </message>
        <message>
            <source>This torrent is already present on %1, but its private status is not available. Trackers were not merged.</source>
            <translation>此種子已存在於 %1，但無法確定是否為私人種子。未合併 Tracker。</translation>
        </message>
        <message>
            <source>This torrent is already present on %1. No trackers were provided to merge.</source>
            <translation>這個 torrent 已經存在於 %1. 沒有跟蹤器提供合併。</translation>
        </message>
        <message>
            <source>This torrent is already present on %1. Do you want to merge its trackers?</source>
            <translation>這個 torrent 已經存在於 %1. 你想合併其跟蹤器嗎?</translation>
        </message>
        <message>
            <source>Tracker URLs from the new torrent will be added to the existing torrent on this server. The torrent will not be added again.</source>
            <translation>新種子的 Tracker URL 將新增至此伺服器上的現有種子。不會重複新增種子。</translation>
        </message>
        <message>
            <source>Download from URLs — %1</source>
            <translation>從URL下載 — %1</translation>
        </message>
        <message>
            <source>The selected server disconnected before the torrent could be submitted. Nothing was added.</source>
            <translation>所選伺服器在提交種子前中斷連線。未新增任何種子。</translation>
        </message>
        <message>
            <source>Change file priorities in the existing torrent's Content tab. Nothing was added.</source>
            <translation>在現有 torrent 的內容選項卡中更改檔案優先事項 沒有新增任何內容。</translation>
        </message>
        <message>
            <source>Cannot read %1: %2</source>
            <translation>無法閱讀 %1: %2</translation>
        </message>
        <message>
            <source>%1 is empty, exceeds 32 MiB, or exceeds the 128 MiB batch limit.</source>
            <translation>%1 是空的,超過 32 MiB,或超過 128 MiB 集限。</translation>
        </message>
        <message>
            <source>Could not read all the metadata in %1.</source>
            <translation>無法在 %1 中閱讀所有程式碼。</translation>
        </message>
        <message>
            <source>Too many torrent files</source>
            <translation>太多的託倫特檔案</translation>
        </message>
        <message>
            <source>Select no more than 256 .torrent files at once.</source>
            <translation>選擇不超過 256 .torrent 檔案一次。</translation>
        </message>
        <message>
            <source>%1 original .torrent file(s) retained because they changed or could not be deleted.</source>
            <translation>%1 原始 .torrent 檔案(s)保留,因為它們改變或無法刪除。</translation>
        </message>
        <message>
            <source>The selected server disconnected before the torrents could be submitted. Nothing was added.</source>
            <translation>所選伺服器在提交這些種子前中斷連線。未新增任何種子。</translation>
        </message>
        <message>
            <source>%1 could not be decoded: %2. No files were uploaded.</source>
            <translation>%1 無法解碼: %2. 沒有上傳檔案。</translation>
        </message>
        <message>
            <source>%1 torrent(s) already exist on %2 or are duplicates in this batch. They will not be uploaded or have trackers modified.</source>
            <translation>%1 個種子已存在於 %2 或在此批次中重複。不會上傳這些種子，也不會修改其 Tracker。</translation>
        </message>
        <message>
            <source>

Uploading the remaining %1 torrent(s).</source>
            <translation>

下載剩餘的 %1 torrent(s)。</translation>
        </message>
        <message>
            <source>Select local .torrent metadata</source>
            <translation>選取本機 .torrent 中繼資料</translation>
        </message>
        <message>
            <source>Cannot save changed connection</source>
            <translation>無法儲存更改的連線</translation>
        </message>
        <message>
            <source>The new connection was verified, but the local profile could not be updated. Use Reconnect to enter the new settings.</source>
            <translation>新連線已通過驗證，但無法更新本機設定檔。請使用「重新連線」輸入新設定。</translation>
        </message>
        <message>
            <source>Cannot save certificate trust</source>
            <translation>不能儲存信任證書</translation>
        </message>
        <message>
            <source>The new profile was saved, but certificate trust could not be saved. Use Reconnect and verify the certificate again.</source>
            <translation>新設定檔已儲存，但無法儲存憑證信任設定。請重新連線並再次驗證憑證。</translation>
        </message>
        <message>
            <source>Set Location</source>
            <translation>設定位置</translation>
        </message>
        <message>
            <source>New save path on %1:</source>
            <translation>在 %1 上的新儲存路徑:</translation>
        </message>
        <message>
            <source>Enter an absolute path on the remote server (for example /share/Downloads), or use remote or mapped local browsing.</source>
            <translation>在遠端伺服器上輸入絕對路徑(例如 /share/Downloads),或者使用遠端或地圖的本地瀏覽。</translation>
        </message>
        <message>
            <source>qBittorrent will move the selected torrents' data on the remote server. The destination must be writable on that server.</source>
            <translation>qBittorrent 將在遠端伺服器上移動所選種子的資料。該伺服器必須具有目的地的寫入權限。</translation>
        </message>
        <message>
            <source>Enter a non-root absolute server path on %1, or browse a mapped local NAS folder.</source>
            <translation>在 %1 上輸入非根絕對伺服器路徑,或瀏覽地圖的本地NAS資料夾。</translation>
        </message>
        <message>
            <source>No accessible local mapped folder was found for:
%1

Check the mounted NAS share and its mapping under Preferences → Servers. The remote torrent location was not changed.</source>
            <translation>沒有可用的地點地圖資料夾被發現為:
%1

在偏好 → 伺服器中檢視安裝的 NAS 份額及其地圖,遠端託倫特位置沒有改變。</translation>
        </message>
        <message>
            <source>The server has not reported its session pause state.</source>
            <translation>伺服器沒有報告其會議休息狀態。</translation>
        </message>
        <message>
            <source>Torrents: %1 / %2</source>
            <translation>標籤: %1 / %2</translation>
        </message>
        <message>
            <source>Not connected to %1: %2</source>
            <translation>未連線到 %1: %2</translation>
        </message>
        <message>
            <source>BitTorrent connectivity has not been reported by the selected server.</source>
            <translation>BitTorrent 連線已未被選擇的伺服器報告。</translation>
        </message>
        <message>
            <source>&lt;b&gt;Connection Status:&lt;/b&gt;&lt;br&gt;%1</source>
            <translation>&lt;b&gt;連線狀態:&lt;/b&gt;&lt;br&gt;%1</translation>
        </message>
        <message>
            <source>Alternative speed limit mode is unavailable from the selected server.</source>
            <translation>替代速度限制模式不適用於所選擇的伺服器。</translation>
        </message>
        <message>
            <source>The queued torrent's server disconnected before the Add Torrent dialog could open. Nothing was added.</source>
            <translation>佇列中種子所在的伺服器在新增種子對話方塊開啟前中斷連線。未新增任何種子。</translation>
        </message>
        <message>
            <source>Torrent opening is waiting for a server connection.</source>
            <translation>Torrent 正在等待伺服器連線。</translation>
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
            <translation>可用空間：%1</translation>
        </message>
        <message>
            <source>Current transfer speed: %1
Rate limit: %2
Session transferred: %3</source>
            <translation>現行傳輸速度:%1
速度限制: %2
會議轉移: %3</translation>
        </message>
        <message>
            <source>External IP: %1</source>
            <translation>外部 IP: %1</translation>
        </message>
        <message>
            <source>Remove %1 selected torrent(s) from %2?</source>
            <translation>刪除 %1 選擇的 torrent(s) 從 %2?</translation>
        </message>
        <message>
            <source>Review whether to remove the downloaded files on the selected server before confirming.</source>
            <translation>檢查是否要刪除下載的檔案在選擇的伺服器之前確認。</translation>
        </message>
        <message>
            <source>Also delete downloaded files from the REMOTE server</source>
            <translation>從 REMOTE 伺服器中刪除下載的檔案</translation>
        </message>
        <message>
            <source>%1 selected file(s) are incomplete and cannot be retrieved. Save the %2 completed file(s)?</source>
            <translation>選取的 %1 個檔案尚未下載完成，無法取得。是否儲存已完成的 %2 個檔案？</translation>
        </message>
        <message>
            <source>%1: unsafe or duplicate destination</source>
            <translation>%1:不安全或雙重目的地</translation>
        </message>
        <message>
            <source>A file already exists at:
%1
Replace it after the new file has been fully downloaded?</source>
            <translation>一個檔案已經存在於:
%1
在新檔案已完全下載後取代它?</translation>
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
            <translation>%1:現有檔案轉換</translation>
        </message>
        <message>
            <source>Force recheck of %1 selected torrent(s) on this server?</source>
            <translation>%1 在此伺服器上選擇的 torrent(s)的強制撤銷?</translation>
        </message>
        <message>
            <source>Could not save exported torrent: %1</source>
            <translation>不能儲存出口的託倫特:%1</translation>
        </message>
        <message>
            <source>Category unavailable</source>
            <translation>分類不適用</translation>
        </message>
        <message>
            <source>The server has not supplied this category's save path.</source>
            <translation>伺服器沒有提供此類別的儲存路徑。</translation>
        </message>
        <message>
            <source>Change category save path</source>
            <translation>改變類別 拯救路徑</translation>
        </message>
        <message>
            <source>Automatically managed torrents may be relocated or switched to Manual Mode on the server. Continue?</source>
            <translation>自動管理的種子可能在伺服器上被移動或切換為手動模式。是否繼續？</translation>
        </message>
        <message>
            <source>Category changed</source>
            <translation>分類變更</translation>
        </message>
        <message>
            <source>The server updated this category while the dialog was open. Reopen it to avoid overwriting current paths.</source>
            <translation>伺服器更新了這個類別,而對話是開放的,重新開啟它,以避免過度寫現行路徑。</translation>
        </message>
        <message>
            <source>Tag name:</source>
            <translation>標籤名:</translation>
        </message>
        <message>
            <source>Tag names cannot contain commas or line breaks.</source>
            <translation>標籤名稱不能包含 commas 或行斷。</translation>
        </message>
        <message>
            <source>Membership unavailable</source>
            <translation>加入不可用</translation>
        </message>
        <message>
            <source>The server has not supplied all torrent memberships.</source>
            <translation>伺服器沒有提供所有 torrent 會員資格。</translation>
        </message>
        <message>
            <source>Remove this category and its subcategories? Existing torrents may change category or location on the server.</source>
            <translation>刪除此類別及其子類別? 現有 torrents 可能會在伺服器上更改類別或位置。</translation>
        </message>
        <message>
            <source>Are you sure you want to remove tracker "%1" from all torrents on %2?</source>
            <translation>您是否確定您希望從 %2 的所有轉換器中刪除“%1”跟蹤器?</translation>
        </message>
        <message>
            <source>The server has not supplied the tracker memberships needed for safe removal.</source>
            <translation>伺服器沒有提供安全刪除所需的跟蹤器會員資格。</translation>
        </message>
        <message>
            <source>Remove all tags from %1 selected torrent(s) on this server? Global tag definitions will be kept.</source>
            <translation>是否移除此伺服器上所選 %1 個種子的所有標籤？全域標籤定義將保留。</translation>
        </message>
        <message>
            <source>Enable Automatic Torrent Management?</source>
            <translation>是否啟用自動種子管理？</translation>
        </message>
        <message>
            <source>qBittorrent may move downloaded files for %1 selected torrent(s) on server %2.</source>
            <translation>qBittorrent 可在 %2 伺服器上移動下載的 %1 所選擇的 torrent(s) 檔案。</translation>
        </message>
        <message>
            <source>The remote server controls where files are stored, including category-based paths and its Saving Management settings. Enabling this option may relocate existing data.</source>
            <translation>遠端伺服器控制檔案的儲存位置，包括分類路徑和儲存管理設定。啟用此選項可能會移動現有資料。</translation>
        </message>
        <message>
            <source>Server Certificate Changed</source>
            <translation>伺服器證書變更</translation>
        </message>
        <message>
            <source>The saved server presents a different HTTPS certificate.</source>
            <translation>儲存的伺服器提供不同的 HTTPS 證書。</translation>
        </message>
        <message>
            <source>This server's HTTPS certificate is not trusted by the system.</source>
            <translation>該伺服器的 HTTPS 證書不受系統的信任。</translation>
        </message>
        <message>
            <source>The certificate does not match the server address you entered. This can happen with a default NAS certificate, but can also indicate that you are connecting to the wrong server.</source>
            <translation>該證書不符合您輸入的伺服器地址. 這可能發生在預設 NAS 證書中,但也可能表明您正在連線到錯誤的伺服器。</translation>
        </message>
        <message>
            <source>Server: %1
Subject: %2
Issuer: %3
Valid from: %4
Valid until: %5

Presented SHA-256 fingerprint:
%6</source>
            <translation>伺服器:%1
主題:%2
源:%3
已有效: %4
有效至: %5

SHA-256 指紋:
%6</translation>
        </message>
        <message>
            <source>

Previously trusted SHA-256 fingerprint:
%1</source>
            <translation>

SHA-256 指紋:
%1</translation>
        </message>
        <message>
            <source>

Verification issues:
%1</source>
            <translation>

驗證問題:
%1</translation>
        </message>
        <message>
            <source>

Only approve if you've verified this fingerprint against the certificate installed on your server. Trust applies only to this exact certificate and saved server address.</source>
            <translation>

僅批准,如果您已驗證了此指紋對您的伺服器上安裝的證書。</translation>
        </message>
        <message>
            <source>Reject</source>
            <translation>拒絕</translation>
        </message>
        <message>
            <source>Cannot Save Certificate Trust</source>
            <translation>無法儲存證書信任</translation>
        </message>
        <message>
            <source>Certificate trust could not be saved. Connection remains blocked.</source>
            <translation>證書信任無法儲存,連線仍然被阻止。</translation>
        </message>
        <message>
            <source>Original .torrent files retained: server addition was not fully confirmed.</source>
            <translation>原始 .torrent 檔案保留:伺服器新增未完全確認。</translation>
        </message>
        <message>
            <source>Set file priorities</source>
            <translation>設定檔案優先順序</translation>
        </message>
        <message>
            <source>Remote torrent operation outcome uncertain</source>
            <translation>遠端託倫特操作結果不確定</translation>
        </message>
        <message>
            <source>%1 on %2: %3</source>
            <translation>%1 在 %2 上: %3</translation>
        </message>
        <message>
            <source>Remote torrent operation failed</source>
            <translation>遠端託倫特運營失敗</translation>
        </message>
        <message>
            <source>%1 on %2 failed: %3</source>
            <translation>%1 在 %2 失敗: %3</translation>
        </message>
        <message>
            <source>%1: %2 file(s) saved; %3 not saved.</source>
            <translation>%1: %2 檔案(s)儲存; %3 未儲存。</translation>
        </message>
        <message>
            <source>The original torrent or server connection is no longer available.</source>
            <translation>原始託倫特或伺服器連線不再可用。</translation>
        </message>
        <message>
            <source>%1: destination is no longer safe</source>
            <translation>%1:目的地不再安全</translation>
        </message>
        <message>
            <source>Replace the existing file after a successful retry?
%1</source>
            <translation>成功退休後更換現有檔案嗎?
%1</translation>
        </message>
        <message>
            <source>Remote file retrieval — %1</source>
            <translation>遠端檔案回收 — %1</translation>
        </message>
        <message>
            <source>Size</source>
            <translation>大小</translation>
        </message>
        <message>
            <source>Saved</source>
            <translation>拯救</translation>
        </message>
        <message>
            <source>Quit qBittorrent Remote?</source>
            <translation>qBittorrent Remote 是什麼意思?</translation>
        </message>
        <message>
            <source>Close qBittorrent Remote? Remote server torrents will continue running.</source>
            <translation>接近 qBittorrent Remote? 遠端伺服器 torrents 將繼續執行。</translation>
        </message>
        <message>
            <source>Skip All</source>
            <translation>全部略過</translation>
        </message>
        <message>
            <source>Skipping duplicate torrents</source>
            <translation>正在略過重複的 torrent</translation>
        </message>
        <message>
            <source>Status</source>
            <translation>狀態</translation>
        </message>
        <message>
            <source>Tag exists</source>
            <translation>已有這標籤</translation>
        </message>
        <message>
            <source>Tag name already exists.</source>
            <translation>已有這標籤名稱。</translation>
        </message>
        <message>
            <source>Tag names (comma separated):</source>
            <translation>標籤名稱（以逗號分隔）：</translation>
        </message>
        <message>
            <source>Torrent already exists</source>
            <translation>torrent 已存在</translation>
        </message>
        <message>
            <source>Torrent files (*.torrent)</source>
            <translation>torrent 檔案 (*.torrent)</translation>
        </message>
        <message>
            <source>Torrent links (one per line):</source>
            <translation>torrent 連結（每行一個）：</translation>
        </message>
        <message>
            <source>Tracker unavailable</source>
            <translation>Tracker 無法使用</translation>
        </message>
        <message>
            <source>Trust Server Certificate</source>
            <translation>信任伺服器憑證</translation>
        </message>
        <message>
            <source>Trust This Certificate</source>
            <translation>信任此憑證</translation>
        </message>
        <message>
            <source>Unavailable</source>
            <translation>無法使用</translation>
        </message>
        <message>
            <source>Unlimited</source>
            <translation>無限制</translation>
        </message>
        <message>
            <source>Unlock qBittorrent Remote…</source>
            <translation>解除 qBittorrent Remote 鎖定…</translation>
        </message>
        <message>
            <source>WebUI connection settings changed.</source>
            <translation>WebUI 連線設定已變更。</translation>
        </message>
    </context>
    <context>
        <name>MappedContentTreeWidget</name>
        <message>
            <source>Cannot open content</source>
            <translation>不能開啟內容</translation>
        </message>
        <message>
            <source>The mapped local file or folder could not be opened.</source>
            <translation>地圖檔案或資料夾無法開啟。</translation>
        </message>
        <message>
            <source>Select one accessible file or folder using this server's local path mappings.</source>
            <translation>選擇一個可訪問的檔案或資料夾,使用該伺服器的本地路徑地圖。</translation>
        </message>
        <message>
            <source>Open</source>
            <translation>開啟</translation>
        </message>
        <message>
            <source>Preview incomplete file</source>
            <translation>預覽不完整的檔案</translation>
        </message>
        <message>
            <source>Preview a partially downloaded audio or video file at its actual mapped storage location. Requires an associated local application.</source>
            <translation>在其實際地圖儲存位置預覽部分下載的音訊或影片檔案,需要相關的本地應用程式。</translation>
        </message>
        <message>
            <source>Open containing folder</source>
            <translation>開啟包含的資料夾</translation>
        </message>
        <message>
            <source>Copy local path</source>
            <translation>複製本地路線</translation>
        </message>
    </context>
    <context>
        <name>NativeSpeedGraph</name>
        <message>
            <source>Download: %1     Upload: %2</source>
            <translation>下載: %1 下載: %2</translation>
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
            <translation> 分鐘</translation>
        </message>
        <message>
            <source> sec</source>
            <extracomment>seconds</extracomment>
            <translation> 秒</translation>
        </message>
        <message>
            <source>(&lt;a href="https://github.com/qbittorrent/qBittorrent/wiki/Anonymous-Mode"&gt;More information&lt;/a&gt;)</source>
            <translation>(&lt;a href="https://github.com/qbittorrent/qBittorrent/wiki/Anonymous-Mode"&gt;更多資訊&lt;/a&gt;)</translation>
        </message>
        <message>
            <source>&amp;Log Files</source>
            <translation>紀錄檔(&amp;L)</translation>
        </message>
        <message>
            <source>&amp;Torrent Queueing</source>
            <translation>Torrent 佇列 (&amp;T)</translation>
        </message>
        <message>
            <source>&amp;Use HTTPS instead of HTTP</source>
            <translation>使用 HTTPS 而不是 HTTP (&amp;U)</translation>
        </message>
        <message>
            <source>&lt;a href="https://github.com/qbittorrent/qBittorrent/wiki/List-of-known-alternate-WebUIs"&gt;List of alternative WebUI&lt;/a&gt;</source>
            <translation>&lt;a href="https://github.com/qbittorrent/qBittorrent/wiki/List-of-known-alternate-WebUIs"&gt;替代 WebUI 清單&lt;/a&gt;</translation>
        </message>
        <message>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;If "mixed mode" is enabled I2P torrents are allowed to also get peers from other sources than the tracker, and connect to regular IPs, not providing any anonymization. This may be useful if the user is not interested in the anonymization of I2P, but still wants to be able to connect to I2P peers.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;若啟用「混合模式」，I2P torrent 也允許從追蹤者以外的來源取得 peer，並連線到一般 IP，不提供任何匿名化。若使用者對 I2P 的匿名化不感興趣，但仍希望可以連線至 I2P peer，這可能會很有用。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <source>∞</source>
            <translation>∞</translation>
        </message>
        <message>
            <source>A&amp;uthentication</source>
            <translation>驗證 (&amp;U)</translation>
        </message>
        <message>
            <source>A&amp;utomatically append these trackers to new downloads:</source>
            <translation>自動附加這些追蹤器到新下載項目 (&amp;u)</translation>
        </message>
        <message>
            <source>Action on double-click</source>
            <translation>按兩下時的行動</translation>
        </message>
        <message>
            <source>Add custom HTTP headers</source>
            <translation>新增自訂 HTTP 標頭</translation>
        </message>
        <message>
            <source>Add to top of queue</source>
            <extracomment>The torrent will be added to the top of the download queue</extracomment>
            <translation>新增至佇列頂部</translation>
        </message>
        <message>
            <source>Add...</source>
            <translation>新增……</translation>
        </message>
        <message>
            <source>Advanced</source>
            <translation>進階</translation>
        </message>
        <message>
            <source>All the above</source>
            <translation>以上全部</translation>
        </message>
        <message>
            <source>Allocate full file sizes on disk before starting downloads, to minimize fragmentation. Only useful for HDDs.</source>
            <translation>開始下載前，在磁碟上預先分配好完整檔案大小的空間以減少空間碎片。僅對 HDD 有用。</translation>
        </message>
        <message>
            <source>Allow closing tabs with middle-click</source>
            <translation>允許使用滑鼠中鍵點選關閉分頁</translation>
        </message>
        <message>
            <source>Allow encryption</source>
            <translation>允許加密</translation>
        </message>
        <message>
            <source>Allow encryption: Connect to peers regardless of setting
Require encryption: Only connect to peers with protocol encryption
Disable encryption: Only connect to peers without protocol encryption</source>
            <translation>允許加密：無論如何設定都可以連線到 peer
必須加密：僅連線到協議加密的 peer
停用加密：僅連線到沒有協議加密的 peer</translation>
        </message>
        <message>
            <source>Also delete .torrent files whose addition was cancelled</source>
            <translation>同時也刪除新增時被取消的 .torrent 檔案</translation>
        </message>
        <message>
            <source>Also store search results</source>
            <translation>也儲存搜尋結果</translation>
        </message>
        <message>
            <source>Also when addition is cancelled</source>
            <translation>新增時被取消亦同</translation>
        </message>
        <message>
            <source>Alternative Rate Limits</source>
            <translation>替補速率限制</translation>
        </message>
        <message>
            <source>Always</source>
            <translation>總是</translation>
        </message>
        <message>
            <source>Any</source>
            <translation>任何</translation>
        </message>
        <message>
            <source>Any of the above</source>
            <translation>以上任一項</translation>
        </message>
        <message>
            <source>API Key</source>
            <translation>API 金鑰</translation>
        </message>
        <message>
            <source>Append .!qB extension to incomplete files</source>
            <translation>在未完成檔案加上 .!qB 副檔名</translation>
        </message>
        <message>
            <source>Apply rate limit to peers on LAN</source>
            <translation>在 LAN 上套用對下載者的速率限制</translation>
        </message>
        <message>
            <source>Apply rate limit to transport overhead</source>
            <translation>套用速率限制至傳輸負載</translation>
        </message>
        <message>
            <source>Apply rate limit to µTP protocol</source>
            <translation>套用速率限制到 µTP 協定</translation>
        </message>
        <message>
            <source>Apply to trackers</source>
            <translation>套用到追蹤者</translation>
        </message>
        <message>
            <source>Ask to merge trackers for manually added torrent</source>
            <translation>請求合併手動新增 torrent 的 tracker</translation>
        </message>
        <message>
            <source>Authentication</source>
            <translation>驗證</translation>
        </message>
        <message>
            <source>Auto hide zero status filters</source>
            <translation>自動隱藏零狀態過濾條件</translation>
        </message>
        <message>
            <source>Automatic</source>
            <translation>自動</translation>
        </message>
        <message>
            <source>Automatic: Various torrent properties (e.g. save path) will be decided by the associated category
Manual: Various torrent properties (e.g. save path) must be assigned manually</source>
            <translation>自動：各種 torrent 屬性（如儲存路徑）將由相關分類來決定
手動：各種 torrent 屬性（如儲存路徑）必須手動分配</translation>
        </message>
        <message>
            <source>Automatically add torrents from:</source>
            <translation>自動載入 torrent 檔案：</translation>
        </message>
        <message>
            <source>Automatically append trackers from URL to new downloads:</source>
            <translation>自動將 URL 的 tracker 附加到新下載的檔案：</translation>
        </message>
        <message>
            <source>Backup the log file after:</source>
            <translation>備份記錄檔，每滿</translation>
        </message>
        <message>
            <source>Ban client after consecutive failures:</source>
            <translation>連續失敗後封鎖用戶端：</translation>
        </message>
        <message>
            <source>ban for:</source>
            <translation>封鎖：</translation>
        </message>
        <message>
            <source>Behavior</source>
            <translation>行為</translation>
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
            <translation>使用黑名單過濾檔案名稱，被過濾的 torrent 將不會被下載。
與此列表中的任何過濾器相符的檔案將自動將其優先程度設定為「不下載」。

使用換行符號分隔多個條目。可以使用如下所述的萬用字元。
*：符合零個或多個任意字元。
?：符合任意單個字元。
[...]：字元集可以用中括號表示。

範例
*.exe：過濾「.exe」副檔名。
readme.txt：過濾精確的檔案名稱。
?.txt：過濾「a.txt」、「b.txt」但不會有「aa.txt」。
readme[0-9].txt：過濾「readme1.txt」、「readme2.txt」但不包含「readme10.txt」。</translation>
        </message>
        <message>
            <source>Bring torrent dialog to the front</source>
            <translation>以最上層顯示 torrent 對話方塊</translation>
        </message>
        <message>
            <source>Bypass authentication for clients in whitelisted IP subnets</source>
            <translation>讓已在白名單中的 IP 子網路略過驗證</translation>
        </message>
        <message>
            <source>Bypass authentication for clients on localhost</source>
            <translation>在本機上略過用戶端驗證</translation>
        </message>
        <message>
            <source>Certificate:</source>
            <translation>憑證：</translation>
        </message>
        <message>
            <source>Change current password</source>
            <translation>變更目前的密碼</translation>
        </message>
        <message>
            <source>Changing Interface settings requires application restart</source>
            <translation>變更介面設定需要應用重新啟動</translation>
        </message>
        <message>
            <source>Close qBittorrent to notification area</source>
            <extracomment>The systray icon will still be visible when closing the main window</extracomment>
            <translation>將 qBittorrent 關閉到通知區域</translation>
        </message>
        <message>
            <source>Color scheme:</source>
            <translation>配色方案：</translation>
        </message>
        <message>
            <source>Completed torrents:</source>
            <translation>已完成的 torrent：</translation>
        </message>
        <message>
            <source>Confirm when deleting torrents</source>
            <translation>當刪除 torrent 時必須確認</translation>
        </message>
        <message>
            <source>Connection</source>
            <translation>連線</translation>
        </message>
        <message>
            <source>Connections Limits</source>
            <translation>連線限制</translation>
        </message>
        <message>
            <source>Copy API key</source>
            <translation>複製 API 金鑰</translation>
        </message>
        <message>
            <source>Create subfolder</source>
            <translation>建立子資料夾</translation>
        </message>
        <message>
            <source>Creates an additional log file after the log file reaches the specified file size</source>
            <translation>紀錄檔達到一定大小後，建立額外的紀錄檔</translation>
        </message>
        <message>
            <source>Customize UI Theme...</source>
            <translation>自訂使用者界面佈景主題……</translation>
        </message>
        <message>
            <source>days</source>
            <extracomment>Delete backup logs older than 10 days</extracomment>
            <translation>天</translation>
        </message>
        <message>
            <source>De&amp;lete .torrent file afterwards </source>
            <translation>事後刪除 .torrent 檔案 (&amp;L) </translation>
        </message>
        <message>
            <source>Default port: </source>
            <translation>預設連接埠： </translation>
        </message>
        <message>
            <source>Default Save Path:</source>
            <translation>預設儲存路徑：</translation>
        </message>
        <message>
            <source>Default Torrent Management Mode:</source>
            <translation>預設 torrent 管理模式：</translation>
        </message>
        <message>
            <source>Delete API key</source>
            <translation>刪除 API 金鑰</translation>
        </message>
        <message>
            <source>Delete backup logs older than:</source>
            <translation>只保存備份記錄：</translation>
        </message>
        <message>
            <source>Desktop</source>
            <translation>桌面</translation>
        </message>
        <message>
            <source>Disable encryption</source>
            <translation>停用加密</translation>
        </message>
        <message>
            <source>Disabled</source>
            <translation>已停用</translation>
        </message>
        <message>
            <source>Display &amp;torrent content and some options</source>
            <translation>顯示 torrent 內容及其他選項 (&amp;T)</translation>
        </message>
        <message>
            <source>Do not count slow torrents in these limits</source>
            <translation>在這些限制中不要計算速率慢的 torrent</translation>
        </message>
        <message>
            <source>Do not start the download automatically</source>
            <extracomment>The torrent will be added to download list in a stopped state</extracomment>
            <translation>無法自動開始下載</translation>
        </message>
        <message>
            <source>Domain name:</source>
            <translation>網域名稱：</translation>
        </message>
        <message>
            <source>Don't create subfolder</source>
            <translation>不要建立子資料夾</translation>
        </message>
        <message>
            <source>Download rate threshold:</source>
            <translation>下載速率閾值：</translation>
        </message>
        <message>
            <source>Download REPACK/PROPER episodes</source>
            <translation>下載 REPACK╱PROPER 章節</translation>
        </message>
        <message>
            <source>Download:</source>
            <translation>下載：</translation>
        </message>
        <message>
            <source>Downloading torrents:</source>
            <translation>下載中的 torrent：</translation>
        </message>
        <message>
            <source>Downloads</source>
            <translation>下載</translation>
        </message>
        <message>
            <source>Drag content from qBittorrent</source>
            <translation>從 qBittorrent 拖曳內容</translation>
        </message>
        <message>
            <source>Edit auto downloading rules...</source>
            <translation>編輯自動下載規則…</translation>
        </message>
        <message>
            <source>Email notification &amp;upon download completion</source>
            <translation>下載完成時使用電子郵件通知 (&amp;U)</translation>
        </message>
        <message>
            <source>Preselect removal of downloaded files when deleting torrents</source>
            <translation>在刪除 torrents 時預先選擇下載檔案的刪除</translation>
        </message>
        <message>
            <source>Only changes the initial choice in the local confirmation dialog. Downloaded files are never removed without confirmation.</source>
            <translation>只有在本地確認對話中更改初始選項,下載的檔案永遠不會在沒有確認的情況下被刪除。</translation>
        </message>
        <message>
            <source>Use different progress bar colors by torrent states</source>
            <translation>根據 torrent 狀態使用不同的進展欄顏色</translation>
        </message>
        <message>
            <source>Display full URL in Tracker column</source>
            <translation>在 Tracker 列中顯示完整的 URL</translation>
        </message>
        <message>
            <source>Use decimal units (KB, MB, GB, TB)</source>
            <translation>使用十數單位(KB、MB、GB、TB)</translation>
        </message>
        <message>
            <source>Date format:</source>
            <translation>日期格式:</translation>
        </message>
        <message>
            <source>Action on double-click:</source>
            <translation>二重點選操作:</translation>
        </message>
        <message>
            <source>Open selected content by pressing Enter</source>
            <translation>開啟選擇的內容,按 Enter</translation>
        </message>
        <message>
            <source>Start qBittorrent Remote when system starts</source>
            <translation>啟動 qBittorrent Remote 系統啟動時</translation>
        </message>
        <message>
            <source>qBittorrent Remote window state on startup</source>
            <translation>qBittorrent Remote 視窗狀態在啟動</translation>
        </message>
        <message>
            <source>Confirm before quitting qBittorrent Remote</source>
            <translation>退出 qBittorrent Remote 之前確認</translation>
        </message>
        <message>
            <source>Notifications</source>
            <translation>通知</translation>
        </message>
        <message>
            <source>Show notification upon torrent completion</source>
            <translation>顯示 torrent 完成後通知</translation>
        </message>
        <message>
            <source>Play sound upon torrent completion</source>
            <translation>在Torrent完成時播放音訊</translation>
        </message>
        <message>
            <source>Set qBittorrent Remote as default for .torrent files</source>
            <translation>設定 qBittorrent Remote 預設為 .torrent 檔案</translation>
        </message>
        <message>
            <source>Set qBittorrent Remote as default for magnet links</source>
            <translation>設定 qBittorrent Remote 作為磁連結的預設設定</translation>
        </message>
        <message>
            <source>Preserve torrent directory structure</source>
            <translation>儲存 torrent 目錄結構</translation>
        </message>
        <message>
            <source>Files whose name has no extension (e.g. 'readme', 'setup.') will have their priority automatically set to "Do not download".</source>
            <translation>其名稱沒有擴充套件的檔案(例如“閱讀”,“設定”)將自動設定“不要下載”的優先事項。</translation>
        </message>
        <message>
            <source>Exclude files without an extension</source>
            <translation>刪除檔案沒有擴充套件</translation>
        </message>
        <message>
            <source>Enable anonymous mode</source>
            <translation>啟用匿名模式</translation>
        </message>
        <message>
            <source>Article display (local)</source>
            <translation>文章顯示(本地)</translation>
        </message>
        <message>
            <source>Load external images in RSS articles</source>
            <translation>在 RSS 文章中載入外部影象</translation>
        </message>
        <message>
            <source>Enable auto downloading of RSS torrents</source>
            <translation>啟用自動 RSS torrent 下載</translation>
        </message>
        <message>
            <source>IP address:</source>
            <translation>IP 位置：</translation>
        </message>
        <message>
            <source>&lt;a href="https://httpd.apache.org/docs/current/ssl/ssl_faq.html#aboutcerts"&gt;Information about certificates&lt;/a&gt;</source>
            <translation>&lt;a href="https://httpd.apache.org/docs/current/ssl/ssl_faq.html#aboutcerts"&gt;關於證書的資訊&lt;/a&gt;</translation>
        </message>
        <message>
            <source>Enable clickjacking protection</source>
            <translation>啟用點選劫持保護</translation>
        </message>
        <message>
            <source>Enable cookie Secure flag (requires HTTPS or localhost connection)</source>
            <translation>啟用 cookie 安全旗標（需要 HTTPS 或 localhost 連線）</translation>
        </message>
        <message>
            <source>Enable Cross-Site Request Forgery (CSRF) protection</source>
            <translation>啟用跨站請求偽造 (CSRF) 保護</translation>
        </message>
        <message>
            <source>Enable DHT (decentralized network) to find more peers</source>
            <translation>啟用 DHT (分散式網路) 來尋找更多下載者</translation>
        </message>
        <message>
            <source>Enable fetching RSS feeds</source>
            <translation>啟用抓取 RSS feed</translation>
        </message>
        <message>
            <source>Enable Host header validation</source>
            <translation>啟用主機檔頭驗證</translation>
        </message>
        <message>
            <source>Enable I2P Peer Exchange (I2P PeX) to find more peers (requires restart)</source>
            <translation>啟用 I2P Peer 交換 (I2P PeX) 尋找更多 peer（需要重新啟動）</translation>
        </message>
        <message>
            <source>Enable Local Peer Discovery to find more peers</source>
            <translation>啟用本地下載者搜尋來尋找更多下載者</translation>
        </message>
        <message>
            <source>Enable Peer Exchange (PeX) to find more peers</source>
            <translation>啟用下載者交換 (PeX) 來尋找更多下載者</translation>
        </message>
        <message>
            <source>Enable recursive download dialog</source>
            <translation>啟用遞迴下載確認對話框</translation>
        </message>
        <message>
            <source>Enable reverse proxy support</source>
            <translation>啟用反向代理支援</translation>
        </message>
        <message>
            <source>Enable super seeding for torrent</source>
            <translation>為 torrent 啟用超級做種</translation>
        </message>
        <message>
            <source>Enable when using a proxy or a VPN connection</source>
            <translation>當使用代理伺服器或 VPN 連線時啟用</translation>
        </message>
        <message>
            <source>Encryption mode:</source>
            <translation>加密模式：</translation>
        </message>
        <message>
            <source>End time</source>
            <translation>結束時間</translation>
        </message>
        <message>
            <source>Every day</source>
            <translation>每天</translation>
        </message>
        <message>
            <source>Exchange peers with compatible Bittorrent clients (µTorrent, Vuze, ...)</source>
            <translation>與相容的 Bittorrent 客戶端 (µTorrent、Vuze 等) 交換下載者資訊</translation>
        </message>
        <message>
            <source>Excluded file names</source>
            <translation>排除的檔案名稱</translation>
        </message>
        <message>
            <source>Feeds refresh interval:</source>
            <translation>Feed 更新區間：</translation>
        </message>
        <message>
            <source>Fetched trackers</source>
            <translation>擷取 tracker</translation>
        </message>
        <message>
            <source>File association</source>
            <translation>檔案關聯</translation>
        </message>
        <message>
            <source>Files checked</source>
            <translation>已檢查的檔案</translation>
        </message>
        <message>
            <source>Files location:</source>
            <translation>檔案位置：</translation>
        </message>
        <message>
            <source>Filter path (.dat, .p2p, .p2b):</source>
            <translation>過濾路徑 (.dat, .p2p, .p2b)：</translation>
        </message>
        <message>
            <source>Filters:</source>
            <translation>過濾器：</translation>
        </message>
        <message>
            <source>Find peers on the DHT network</source>
            <translation>在 DHT 網路上尋找 peer</translation>
        </message>
        <message>
            <source>From:</source>
            <comment>From sender</comment>
            <translation>從：</translation>
        </message>
        <message>
            <source>From:</source>
            <comment>From start time</comment>
            <translation>從：</translation>
        </message>
        <message>
            <source>Generate a key</source>
            <translation>產生金鑰</translation>
        </message>
        <message>
            <source>Generate API key</source>
            <translation>產生 API 金鑰</translation>
        </message>
        <message>
            <source>Global maximum number of connections:</source>
            <translation>全域最大連線數：</translation>
        </message>
        <message>
            <source>Global maximum number of upload slots:</source>
            <translation>全域上傳通道的最大數：</translation>
        </message>
        <message>
            <source>Global Rate Limits</source>
            <translation>全域速率限制</translation>
        </message>
        <message>
            <source>Header: value pairs, one per line</source>
            <translation>標頭：鍵值對，一行一個</translation>
        </message>
        <message>
            <source>Hide zero and infinity values</source>
            <translation>隱藏零或無限大的值。</translation>
        </message>
        <message>
            <source>History length</source>
            <translation>歷史紀錄長度</translation>
        </message>
        <message>
            <source>Host:</source>
            <translation>主機：</translation>
        </message>
        <message>
            <source>I2P (experimental)</source>
            <translation>I2P（實驗性）</translation>
        </message>
        <message>
            <source>If checked, hostname lookups are done via the proxy</source>
            <translation>若勾選，主機名稱查詢將會透過代理伺服器完成</translation>
        </message>
        <message>
            <source>Interface</source>
            <translation>界面</translation>
        </message>
        <message>
            <source>IP address that the Web UI will bind to.
Specify an IPv4 or IPv6 address. You can specify "0.0.0.0" for any IPv4 address,
"::" for any IPv6 address, or "*" for both IPv4 and IPv6.</source>
            <translation>Web UI 將會繫結的 IP 位址。
指定 IPv4 或 IPv6 位址。您可以使用「0.0.0.0」以配對任何 IPv4 位址，
「::」以配對任何 IPv6 位址，或是「*」以配對任何 IPv4 或 IPv6 位址。</translation>
        </message>
        <message>
            <source>IP Fi&amp;ltering</source>
            <translation>IP 過濾 (&amp;L)</translation>
        </message>
        <message>
            <source>IP subnet whitelist...</source>
            <translation>IP 子網白名單…</translation>
        </message>
        <message>
            <source>Keep unselected files in ".unwanted" folder</source>
            <translation>將未選取的檔案保留在「.unwanted」資料夾中</translation>
        </message>
        <message>
            <source>Key:</source>
            <translation>金鑰：</translation>
        </message>
        <message>
            <source>Language:</source>
            <translation>語言：</translation>
        </message>
        <message>
            <source>Listening Port</source>
            <translation>監聽埠</translation>
        </message>
        <message>
            <source>Log performance warnings</source>
            <translation>記錄效能警告</translation>
        </message>
        <message>
            <source>Look for peers on your local network</source>
            <translation>在本地網路找尋下載者</translation>
        </message>
        <message>
            <source>Manual</source>
            <translation>手動</translation>
        </message>
        <message>
            <source>Manually banned IP addresses...</source>
            <translation>手動封鎖 IP 位置…</translation>
        </message>
        <message>
            <source>Maximum active checking torrents:</source>
            <translation>最大活躍的正在檢查 torrent 數：</translation>
        </message>
        <message>
            <source>Maximum active downloads:</source>
            <translation>最大活躍的下載數：</translation>
        </message>
        <message>
            <source>Maximum active torrents:</source>
            <translation>最大活躍的 torrent 數：</translation>
        </message>
        <message>
            <source>Maximum active uploads:</source>
            <translation>最大活躍的上傳數：</translation>
        </message>
        <message>
            <source>Maximum number of articles per feed:</source>
            <translation>每個 feed 的最大文章數：</translation>
        </message>
        <message>
            <source>Maximum number of connections per torrent:</source>
            <translation>每個 torrent 的最大連線數：</translation>
        </message>
        <message>
            <source>Maximum number of upload slots per torrent:</source>
            <translation>每個 torrent 上傳通道的最大數：</translation>
        </message>
        <message>
            <source>Merge trackers to existing torrent</source>
            <translation>合併追蹤器到既有的 torrent</translation>
        </message>
        <message>
            <source>Metadata received</source>
            <translation>收到的詮釋資料</translation>
        </message>
        <message>
            <source>Minimize qBittorrent to notification area</source>
            <translation>最小化 qBittorrent 到通知區域</translation>
        </message>
        <message>
            <source>Mixed mode</source>
            <translation>混合模式</translation>
        </message>
        <message>
            <source>Monochrome</source>
            <translation>單色</translation>
        </message>
        <message>
            <source>months</source>
            <extracomment>Delete backup logs older than 10 months</extracomment>
            <translation>月</translation>
        </message>
        <message>
            <source>Never</source>
            <translation>永不</translation>
        </message>
        <message>
            <source>No action</source>
            <translation>無行動</translation>
        </message>
        <message>
            <source>None</source>
            <translation>無</translation>
        </message>
        <message>
            <source>Normal</source>
            <translation>一般</translation>
        </message>
        <message>
            <source>Note: The password is saved unencrypted</source>
            <translation>注意：密碼以未加密形式儲存</translation>
        </message>
        <message>
            <source>Open destination folder</source>
            <translation>開啟目標資料夾</translation>
        </message>
        <message>
            <source>Open torrent options dialog</source>
            <translation>開啟 torrent 選項對話方塊</translation>
        </message>
        <message>
            <source>Open Windows Default Apps settings page</source>
            <translation>開啟 Windows 預設應用程式設定頁面</translation>
        </message>
        <message>
            <source>Options..</source>
            <translation>選項……</translation>
        </message>
        <message>
            <source>Original</source>
            <translation>原始</translation>
        </message>
        <message>
            <source>Otherwise, the proxy server is only used for tracker connections</source>
            <translation>除此之外，代理伺服器僅用於追蹤者連線</translation>
        </message>
        <message>
            <source>Password:</source>
            <translation>密碼：</translation>
        </message>
        <message>
            <source>Peer connection protocol:</source>
            <translation>下載者連線協定：</translation>
        </message>
        <message>
            <source>Perform hostname lookup via proxy</source>
            <translation>透過代理伺服器執行主機名稱查詢</translation>
        </message>
        <message>
            <source>Port used for incoming connections:</source>
            <translation>連入連線時使用的埠：</translation>
        </message>
        <message>
            <source>Port:</source>
            <translation>埠：</translation>
        </message>
        <message>
            <source>Pre-allocate disk space for all files</source>
            <translation>為所有檔案預先分配磁碟空間</translation>
        </message>
        <message>
            <source>Preferences</source>
            <translation>偏好設定</translation>
        </message>
        <message>
            <source>Preview file, otherwise open destination folder</source>
            <translation>預覽檔案，否則開啟目標資料夾</translation>
        </message>
        <message>
            <source>Privacy</source>
            <translation>隱私</translation>
        </message>
        <message>
            <source>Proxy Server</source>
            <translation>代理伺服器</translation>
        </message>
        <message>
            <source>Random</source>
            <translation>隨機</translation>
        </message>
        <message>
            <source>Rate Limits Settings</source>
            <translation>速率限制設定</translation>
        </message>
        <message>
            <source>Receiver</source>
            <translation>接收者</translation>
        </message>
        <message>
            <source>Register</source>
            <translation>註冊</translation>
        </message>
        <message>
            <source>Reload the filter</source>
            <translation>重新載入過濾器</translation>
        </message>
        <message>
            <source>Relocate affected torrents</source>
            <translation>重新定位受影響的 torrent</translation>
        </message>
        <message>
            <source>Relocate torrent</source>
            <translation>重新定位 torrent</translation>
        </message>
        <message>
            <source>Remove</source>
            <translation>移除</translation>
        </message>
        <message>
            <source>Remove backup when removing torrent</source>
            <translation>移除 torrent 時移除備份</translation>
        </message>
        <message>
            <source>Remove torrent</source>
            <translation>移除 torrent</translation>
        </message>
        <message>
            <source>Remove torrent and its files</source>
            <translation>移除 torrent 與其檔案</translation>
        </message>
        <message>
            <source>Replaces multi-selection (hold Alt key to invert)</source>
            <translation>取代多選（按住 Alt 鍵反向選取）</translation>
        </message>
        <message>
            <source>Require encryption</source>
            <translation>要求加密</translation>
        </message>
        <message>
            <source>Resolve relative Save Path against appropriate Category path instead of Default one</source>
            <translation>根據適當的分類路徑而非預設路徑解析相對儲存路徑</translation>
        </message>
        <message>
            <source>RSS</source>
            <translation>RSS</translation>
        </message>
        <message>
            <source>RSS feeds will use proxy</source>
            <translation>RSS feed 將會使用代理伺服器</translation>
        </message>
        <message>
            <source>RSS Reader</source>
            <translation>RSS 閱讀器</translation>
        </message>
        <message>
            <source>RSS Smart Episode Filter</source>
            <translation>RSS 智慧型章節過濾器</translation>
        </message>
        <message>
            <source>RSS Torrent Auto Downloader</source>
            <translation>RSS torrent 自動下載器</translation>
        </message>
        <message>
            <source>Run external program</source>
            <translation>執行外部程式</translation>
        </message>
        <message>
            <source>Run on torrent added:</source>
            <translation>在 torrent 新增時執行：</translation>
        </message>
        <message>
            <source>Run on torrent finished:</source>
            <translation>在 torrent 結束時執行：</translation>
        </message>
        <message>
            <source>Same host request delay:</source>
            <translation>相同主機請求延遲：</translation>
        </message>
        <message>
            <source>Save path:</source>
            <translation>儲存路徑：</translation>
        </message>
        <message>
            <source>Saving Management</source>
            <translation>存檔管理</translation>
        </message>
        <message>
            <source>Schedule &amp;the use of alternative rate limits</source>
            <translation>預約使用替補速率限制 (&amp;T)</translation>
        </message>
        <message>
            <source>Search</source>
            <translation>搜尋</translation>
        </message>
        <message>
            <source>Search engine, software updates or anything else will use proxy</source>
            <translation>搜尋引擎、軟體更新或其他任何會使用代理伺服器的東西</translation>
        </message>
        <message>
            <source>Search UI</source>
            <translation>搜尋使用者介面</translation>
        </message>
        <message>
            <source>Security</source>
            <translation>安全</translation>
        </message>
        <message>
            <source>Seeding Limits</source>
            <translation>種子限制</translation>
        </message>
        <message>
            <source>Send test email</source>
            <translation>傳送測試電子郵件</translation>
        </message>
        <message>
            <source>Sender</source>
            <translation>傳送者</translation>
        </message>
        <message>
            <source>Server domains:</source>
            <translation>伺服器網域：</translation>
        </message>
        <message>
            <source>Service:</source>
            <translation>服務：</translation>
        </message>
        <message>
            <source>Session timeout:</source>
            <translation>工作階段逾時：</translation>
        </message>
        <message>
            <source>Sessions count limit:</source>
            <translation>工作階段計數限制：</translation>
        </message>
        <message>
            <source>Set to 0 to let your system pick an unused port</source>
            <translation>設定為 0 讓您的系統挑選未使用的連接埠</translation>
        </message>
        <message>
            <source>Show &amp;qBittorrent in notification area</source>
            <translation>在通知區域顯示 qBittorrent (&amp;Q)</translation>
        </message>
        <message>
            <source>Show console window</source>
            <translation>顯示終端機視窗</translation>
        </message>
        <message>
            <source>Show external IP</source>
            <translation>顯示外部 IP</translation>
        </message>
        <message>
            <source>Show free disk space</source>
            <translation>顯示可用磁碟空間</translation>
        </message>
        <message>
            <source>Show qBittorrent in menu bar</source>
            <translation>在選單列中顯示 qBittorrent</translation>
        </message>
        <message>
            <source>Show speed in Dock</source>
            <translation>在 Dock 中顯示速度</translation>
        </message>
        <message>
            <source>Shows a confirmation dialog upon torrent deletion</source>
            <translation>Torrent 刪除時顯示確認對話框</translation>
        </message>
        <message>
            <source>Shows a confirmation dialog when exiting with active torrents</source>
            <translation>在有活躍的 torrent 但要結束程式時顯示確認對話框</translation>
        </message>
        <message>
            <source>SMTP encryption:</source>
            <translation>SMTP 加密：</translation>
        </message>
        <message>
            <source>SMTP server:</source>
            <translation>SMTP 伺服器：</translation>
        </message>
        <message>
            <source>Some functions are unavailable with the chosen proxy type!</source>
            <translation>部份功能在選定的代理伺服器類型中無法使用！</translation>
        </message>
        <message>
            <source>Specify reverse proxy IPs (or subnets, e.g. 0.0.0.0/24) in order to use forwarded client address (X-Forwarded-For header). Use ';' to split multiple entries.</source>
            <translation>指定反向代理 IP（或子網路，例如 0.0.0.0/24）以使用轉送的用戶端位置（X-Forwarded-For 標頭）。使用 ';' 來分隔多個項目。</translation>
        </message>
        <message>
            <source>Speed</source>
            <translation>速率</translation>
        </message>
        <message>
            <source>Start / stop torrent</source>
            <translation>開始 / 停止 torrent</translation>
        </message>
        <message>
            <source>Start time</source>
            <translation>開始時間</translation>
        </message>
        <message>
            <source>Status Bar</source>
            <translation>狀態列</translation>
        </message>
        <message>
            <source>Stop torrent</source>
            <translation>停止 torrent</translation>
        </message>
        <message>
            <source>Stopped torrents only</source>
            <translation>僅已停止的 torrent</translation>
        </message>
        <message>
            <source>Store backup .torrent file</source>
            <translation>儲存備份 torrent 檔案</translation>
        </message>
        <message>
            <source>Store backup in:</source>
            <translation>將備份儲存於：</translation>
        </message>
        <message>
            <source>Store opened tabs</source>
            <translation>儲存已開啟的分頁</translation>
        </message>
        <message>
            <source>Style:</source>
            <translation>樣式：</translation>
        </message>
        <message>
            <source>Switch affected torrents to Manual Mode</source>
            <translation>切換受影響的 torrent 至手動模式</translation>
        </message>
        <message>
            <source>Switch torrent to Manual Mode</source>
            <translation>切換 torrent 到手動模式</translation>
        </message>
        <message>
            <source>TCP and μTP</source>
            <translation>TCP 與 μTP</translation>
        </message>
        <message>
            <source>The systray icon will still be visible when closing the main window</source>
            <translation>系統匣圖示將會在關閉主視窗後仍然可見</translation>
        </message>
        <message>
            <source>The torrent will be added to download list in a stopped state</source>
            <translation>這個 torrent 將會以「停止狀態」加入下載清單。</translation>
        </message>
        <message>
            <source>The torrent will be added to the top of the download queue</source>
            <translation>Torrent 將會被新增至下載佇列頂部</translation>
        </message>
        <message>
            <source>then</source>
            <translation>然後</translation>
        </message>
        <message>
            <source>To set qBittorrent as the default program for .torrent files and Magnet links, click the button below and add them manually:</source>
            <translation>要將 qBittorrent 設定為 .torrent 檔案與磁力連結的預設程式，點選下方的按鈕並手動新增。</translation>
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
            <translation>Torrent 內容佈局：</translation>
        </message>
        <message>
            <source>Torrent Content View</source>
            <translation>Torrent 內容檢視</translation>
        </message>
        <message>
            <source>Torrent inactivity timer:</source>
            <translation>Torrent 不活躍計時器：</translation>
        </message>
        <message>
            <source>Torrent stop condition:</source>
            <translation>Torrent 停止條件：</translation>
        </message>
        <message>
            <source>Transfer List</source>
            <translation>傳輸清單</translation>
        </message>
        <message>
            <source>Tray icon style:</source>
            <translation>圖示樣式：</translation>
        </message>
        <message>
            <source>Trusted proxies list:</source>
            <translation>受信任的代理伺服器清單：</translation>
        </message>
        <message>
            <source>Type:</source>
            <translation>類型：</translation>
        </message>
        <message>
            <source>UI Theme file:</source>
            <translation>UI 佈景主題檔案：</translation>
        </message>
        <message>
            <source>Unlimited</source>
            <translation>無限制</translation>
        </message>
        <message>
            <source>&lt;a href="https://github.com/qbittorrent/qBittorrent/wiki#reverse-proxy-setup-for-webui-access"&gt;Reverse proxy setup examples&lt;/a&gt;</source>
            <translation>&lt;a href="https://github.com/qbittorrent/qBittorrent/wiki#reverse-proxy-setup-for-webui-access"&gt; 回覆 proxy 設定示例&lt;/a&gt;</translation>
        </message>
        <message>
            <source>Upda&amp;te my dynamic domain name</source>
            <translation>更新我的動態網域名稱 (&amp;T)</translation>
        </message>
        <message>
            <source>Upload rate threshold:</source>
            <translation>上傳速率閾值：</translation>
        </message>
        <message>
            <source>Upload:</source>
            <translation>上傳：</translation>
        </message>
        <message>
            <source>URL:</source>
            <translation>URL：</translation>
        </message>
        <message>
            <source>Use alternating row colors</source>
            <extracomment>In table elements, every other row will have a grey background.</extracomment>
            <translation>單雙列交替背景顏色</translation>
        </message>
        <message>
            <source>Use alternative WebUI</source>
            <translation>使用替補 WebUI</translation>
        </message>
        <message>
            <source>Use another path for incomplete torrents:</source>
            <translation>使用其他路徑取得不完整的 torrents：</translation>
        </message>
        <message>
            <source>Use Category paths in Manual Mode</source>
            <translation>在手動模式下使用分類路徑</translation>
        </message>
        <message>
            <source>Use custom UI Theme</source>
            <translation>使用自訂 UI 佈景主題</translation>
        </message>
        <message>
            <source>Use different text colors by torrent states</source>
            <translation>根據 torrent 狀態使用不同的文字色彩</translation>
        </message>
        <message>
            <source>Use icons from system theme</source>
            <translation>使用來自系統佈景主題的圖示</translation>
        </message>
        <message>
            <source>Use proxy for BitTorrent purposes</source>
            <translation>對 BitTorrent 使用代理伺服器</translation>
        </message>
        <message>
            <source>Use proxy for general purposes</source>
            <translation>對一般目的使用代理伺服器</translation>
        </message>
        <message>
            <source>Use proxy for peer connections</source>
            <translation>使用代理伺服器來連線下載者</translation>
        </message>
        <message>
            <source>Use proxy for RSS purposes</source>
            <translation>對 RSS 使用代理伺服器</translation>
        </message>
        <message>
            <source>Use separate "Tracker status" filter</source>
            <translation>使用獨立的「Tracker 狀態」篩選器</translation>
        </message>
        <message>
            <source>Use separate "Tracker status" filter. Otherwise it gets merged with "Trackers" filter.</source>
            <translation>請使用獨立的「Tracker 狀態」篩選器。否則它會與「Tracker 」篩選器合併。</translation>
        </message>
        <message>
            <source>Use UPnP / NAT-PMP port forwarding from my router</source>
            <translation>使用從路由器轉送的 UPnP／NAT-PMP 連接埠</translation>
        </message>
        <message>
            <source>Use UPnP / NAT-PMP to forward the port from my router</source>
            <translation>使用 UPnP／NAT-PMP 轉送路由器連接埠</translation>
        </message>
        <message>
            <source>User</source>
            <translation>使用者</translation>
        </message>
        <message>
            <source>Username:</source>
            <translation>使用者名稱：</translation>
        </message>
        <message>
            <source>Warning! Data loss possible!</source>
            <translation>警告！可能遺失資料！</translation>
        </message>
        <message>
            <source>Web User Interface (Remote control)</source>
            <translation>Web UI（遠端控制）</translation>
        </message>
        <message>
            <source>WebUI</source>
            <translation>WebUI</translation>
        </message>
        <message>
            <source>Weekdays</source>
            <translation>平日</translation>
        </message>
        <message>
            <source>Weekends</source>
            <translation>週末</translation>
        </message>
        <message>
            <source>When a torrent is downloaded, offer to add torrents from any .torrent files found inside it</source>
            <translation>下載 torrent 時，可以從其中找到的任何 .torrent 檔案新增 torrent</translation>
        </message>
        <message>
            <source>When adding a duplicate torrent</source>
            <translation>新增重複 torrent 時</translation>
        </message>
        <message>
            <source>When adding a torrent</source>
            <translation>當增加 torrent 時</translation>
        </message>
        <message>
            <source>When Category Save Path changed:</source>
            <translation>當分類儲存路徑變更：</translation>
        </message>
        <message>
            <source>When Default Save/Incomplete Path changed:</source>
            <translation>當預設儲存／不完整路徑變更時：</translation>
        </message>
        <message>
            <source>When inactive seeding time reaches</source>
            <translation>當不活躍種子時間達到</translation>
        </message>
        <message>
            <source>When minimizing, the main window is closed and must be reopened from the systray icon</source>
            <translation>最小化時，主視窗會關閉且必須從系統匣圖示重新開啟</translation>
        </message>
        <message>
            <source>When ratio reaches</source>
            <translation>當分享率達到</translation>
        </message>
        <message>
            <source>When Torrent Category changed:</source>
            <translation>當 Torrent 分類變更時：</translation>
        </message>
        <message>
            <source>When torrent finished move backup to:</source>
            <translation>Torrent 結束後，將備份移動至：</translation>
        </message>
        <message>
            <source>When total seeding time reaches</source>
            <translation>當總種子時間達到</translation>
        </message>
        <message>
            <source>When:</source>
            <translation>何時：</translation>
        </message>
        <message>
            <source>Whether the .torrent file should be deleted after adding it</source>
            <translation>新增後是否應刪除 .torrent 檔案</translation>
        </message>
        <message>
            <source>Whitelist for filtering HTTP Host header values.
In order to defend against DNS rebinding attack,
you should put in domain names used by WebUI server.

Use ';' to split multiple entries. Can use wildcard '*'.</source>
            <translation>HTTP 主機檔頭值的過濾白名單。
為了防禦 DNS 重新綁紮攻擊，
您應該把 Web UI 伺服器使用的網域名稱放到白名單內。

使用「;」來分隔多個項目。可以使用萬用字元「*」。</translation>
        </message>
        <message>
            <source>Window state on start up:</source>
            <translation>啟動時的視窗狀態</translation>
        </message>
        <message>
            <source>years</source>
            <extracomment>Delete backup logs older than 10 years</extracomment>
            <translation>年</translation>
        </message>
        <message>
            <source>Remote file retrieval</source>
            <translation>遠端檔案擷取</translation>
        </message>
    </context>
    <context>
        <name>PropTabBar</name>
        <message>
            <source>General</source>
            <translation>一般</translation>
        </message>
        <message>
            <source>Trackers</source>
            <translation>追蹤者</translation>
        </message>
        <message>
            <source>Peers</source>
            <translation>下載者</translation>
        </message>
        <message>
            <source>HTTP Sources</source>
            <translation>HTTP 來源</translation>
        </message>
        <message>
            <source>Content</source>
            <translation>內容</translation>
        </message>
        <message>
            <source>Speed</source>
            <translation>速率</translation>
        </message>
    </context>
    <context>
        <name>PropertiesWidget</name>
        <message>
            <source>Added On:</source>
            <translation>增加於：</translation>
        </message>
        <message>
            <source>Availability:</source>
            <translation>可得性：</translation>
        </message>
        <message>
            <source>Comment:</source>
            <translation>註解：</translation>
        </message>
        <message>
            <source>Completed On:</source>
            <translation>完成於：</translation>
        </message>
        <message>
            <source>Connections:</source>
            <translation>連線：</translation>
        </message>
        <message>
            <source>Created By:</source>
            <translation>製作器：</translation>
        </message>
        <message>
            <source>Created On:</source>
            <translation>建立於：</translation>
        </message>
        <message>
            <source>Download Limit:</source>
            <translation>下載限制：</translation>
        </message>
        <message>
            <source>Download Speed:</source>
            <translation>下載速率：</translation>
        </message>
        <message>
            <source>Downloaded:</source>
            <translation>已下載：</translation>
        </message>
        <message>
            <source>ETA:</source>
            <translation>預估剩餘時間：</translation>
        </message>
        <message>
            <source>Info Hash v1:</source>
            <translation>資訊雜湊值 v1：</translation>
        </message>
        <message>
            <source>Info Hash v2:</source>
            <translation>資訊雜湊值 v2：</translation>
        </message>
        <message>
            <source>Information</source>
            <translation>資訊</translation>
        </message>
        <message>
            <source>Last Seen Complete:</source>
            <translation>最後完整可見：</translation>
        </message>
        <message>
            <source>Peers:</source>
            <translation>下載者：</translation>
        </message>
        <message>
            <source>Pieces:</source>
            <translation>分塊：</translation>
        </message>
        <message>
            <source>Popularity:</source>
            <translation>人氣：</translation>
        </message>
        <message>
            <source>Private:</source>
            <translation>私人：</translation>
        </message>
        <message>
            <source>Progress:</source>
            <translation>進度：</translation>
        </message>
        <message>
            <source>Ratio / Time Active (in months), indicates how popular the torrent is</source>
            <translation>比例 / 活躍時間（以月為單位），表示該 torrent 的受歡迎程度</translation>
        </message>
        <message>
            <source>Reannounce In:</source>
            <translation>重新發佈於：</translation>
        </message>
        <message>
            <source>Save Path:</source>
            <translation>儲存路徑：</translation>
        </message>
        <message>
            <source>Seeds:</source>
            <translation>種子：</translation>
        </message>
        <message>
            <source>Select All</source>
            <translation>全部選擇</translation>
        </message>
        <message>
            <source>Select None</source>
            <translation>全部不選</translation>
        </message>
        <message>
            <source>Share Ratio:</source>
            <translation>分享率：</translation>
        </message>
        <message>
            <source>Time Active:</source>
            <extracomment>Time (duration) the torrent is active (not stopped)</extracomment>
            <translation>經過時間：</translation>
        </message>
        <message>
            <source>Total Size:</source>
            <translation>總大小：</translation>
        </message>
        <message>
            <source>Transfer</source>
            <translation>傳輸</translation>
        </message>
        <message>
            <source>Upload Limit:</source>
            <translation>上傳限制：</translation>
        </message>
        <message>
            <source>Upload Speed:</source>
            <translation>上傳速率：</translation>
        </message>
        <message>
            <source>Uploaded:</source>
            <translation>已上傳：</translation>
        </message>
        <message>
            <source>Wasted:</source>
            <translation>已丟棄：</translation>
        </message>
        <message>
            <source>Edit...</source>
            <translation>編輯……</translation>
        </message>
    </context>
    <context>
        <name>QObject</name>
        <message>
            <source>%1d %2h</source>
            <translation>%1 天 %2 小時</translation>
        </message>
        <message>
            <source>%1h %2m</source>
            <translation>%1 小時 %2 分鐘</translation>
        </message>
        <message>
            <source>%1m</source>
            <translation>%1 分鐘</translation>
        </message>
        <message>
            <source>Local / Remote Directory Mapping</source>
            <translation>本機與遠端目錄對應</translation>
        </message>
        <message>
            <source>Browse…</source>
            <translation>瀏覽...</translation>
        </message>
        <message>
            <source>Choose locally mounted NAS directory</source>
            <translation>選擇本機掛載的 NAS 目錄</translation>
        </message>
        <message>
            <source>Local directory:</source>
            <translation>本機目錄：</translation>
        </message>
        <message>
            <source>Browse the selected server's filesystem</source>
            <translation>瀏覽所選伺服器的檔案系統</translation>
        </message>
        <message>
            <source>Connect to this saved server to browse its filesystem. Manual entry remains available.</source>
            <translation>連線到此儲存伺服器瀏覽其檔案系統. 手動輸入仍然可用。</translation>
        </message>
        <message>
            <source>Server directory:</source>
            <translation>伺服器目錄：</translation>
        </message>
        <message>
            <source>The local directory is a mount on THIS computer. The server directory must be an absolute path visible to qBittorrent on the selected server. Browse each filesystem independently or enter the paths manually.</source>
            <translation>本機目錄掛載於此電腦。伺服器目錄必須是所選伺服器上的 qBittorrent 可以存取的絕對路徑。請分別瀏覽兩個檔案系統，或手動輸入路徑。</translation>
        </message>
        <message>
            <source>Invalid mapping</source>
            <translation>路徑對應無效</translation>
        </message>
        <message>
            <source>Not implemented in qBittorrent Remote. Displayed defaults are not live values from the selected server.</source>
            <translation>未在 qBittorrent Remote 中實施. 顯示的預設值不來自所選擇的伺服器的現場值。</translation>
        </message>
        <message>
            <source>All / Any</source>
            <translation>所有 / 任何</translation>
        </message>
        <message>
            <source>Disabled</source>
            <translation>已停用</translation>
        </message>
        <message>
            <source>Disabled for this torrent</source>
            <translation>對此 torrent 停用</translation>
        </message>
        <message>
            <source>Locally mounted NAS directory</source>
            <translation>本機掛載的 NAS 目錄</translation>
        </message>
        <message>
            <source>N/A</source>
            <translation>N/A</translation>
        </message>
        <message>
            <source>No save path reported</source>
            <translation>伺服器未回報儲存路徑</translation>
        </message>
        <message>
            <source>No saved password is available.</source>
            <translation>沒有可用的已儲存密碼。</translation>
        </message>
        <message>
            <source>Not contacted yet</source>
            <translation>尚未連線</translation>
        </message>
        <message>
            <source>Not working</source>
            <translation>沒有運作</translation>
        </message>
        <message>
            <source>Remove torrent</source>
            <translation>移除 torrent</translation>
        </message>
        <message>
            <source>Remove torrent and content</source>
            <translation>移除 torrent 與內容</translation>
        </message>
        <message>
            <source>Cannot Remember Password</source>
            <translation>無法記住密碼</translation>
        </message>
        <message>
            <source>Connected successfully, but the password was not saved: %1</source>
            <translation>成功連線,但密碼未儲存: %1</translation>
        </message>
        <message>
            <source>Cannot remove previous password</source>
            <translation>無法刪除前密碼</translation>
        </message>
        <message>
            <source>The new password was saved, but the old credential could not be removed: %1</source>
            <translation>新密碼被儲存,但舊身份證無法刪除: %1</translation>
        </message>
        <message>
            <source>Could not read saved password: %1</source>
            <translation>無法閱讀儲存密碼: %1</translation>
        </message>
        <message>
            <source>Tracker error</source>
            <translation>Tracker 錯誤</translation>
        </message>
        <message>
            <source>Unavailable</source>
            <translation>無法使用</translation>
        </message>
        <message>
            <source>Unknown</source>
            <translation>未知</translation>
        </message>
        <message>
            <source>Unreachable</source>
            <translation>無法連結</translation>
        </message>
        <message>
            <source>&lt; 1m</source>
            <translation>&lt; 1m</translation>
        </message>
        <message>
            <source>Updating...</source>
            <translation>正在更新…</translation>
        </message>
        <message>
            <source>Working</source>
            <translation>正在運作</translation>
        </message>
        <message>
            <source>Cannot Forget Password</source>
            <translation>不能忘記密碼</translation>
        </message>
        <message>
            <source>Both paths must be absolute directories. The remote path must be a POSIX path starting with /, and neither mapping root can be /.</source>
            <translation>兩個路徑都必須是絕對目錄路徑。遠端路徑必須是以 / 開頭的 POSIX 路徑，兩個對應的根目錄都不能是 /。</translation>
        </message>
        <message>
            <source>Each remote directory may appear only once in a server's mappings. Local directories may be shared.</source>
            <translation>每個遠端目錄在一台伺服器的對應中只能出現一次。本機目錄可以共用。</translation>
        </message>
        <message>
            <source>Select a saved server before editing mappings.</source>
            <translation>編輯對應前，請選擇已儲存的伺服器。</translation>
        </message>
        <message>
            <source>Could not save filesystem mappings.</source>
            <translation>無法儲存路徑對應。</translation>
        </message>
        <message>
            <source>Could not parse the selected .torrent metadata.</source>
            <translation>無法解析所選 .torrent 檔案的中繼資料。</translation>
        </message>
        <message>
            <source>Secure password storage is unavailable. Install QtKeychain and a supported system credential service.</source>
            <translation>安全密碼儲存不適用 安裝 QtKeychain 和支援的系統認證服務。</translation>
        </message>
        <message>
            <source>Cannot open torrent</source>
            <translation>不能開啟Torrent</translation>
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
            <translation>無</translation>
        </message>
        <message>
            <source>Not available</source>
            <translation>無法使用</translation>
        </message>
        <message>
            <source>Server disconnected</source>
            <translation>伺服器連線已中斷</translation>
        </message>
        <message>
            <source>Server:</source>
            <translation>伺服器：</translation>
        </message>
        <message>
            <source>Add Torrent — %1</source>
            <translation>新增 Torrent - %1</translation>
        </message>
        <message>
            <source>Absolute path on %1, not on this computer. Leave empty to use the qBittorrent server's default download directory.</source>
            <translation>絕對路徑在 %1,而不是在這個計算機上. 放空使用 qBittorrent 伺服器的預設下載目錄。</translation>
        </message>
        <message>
            <source>Absolute incomplete-download path on %1.</source>
            <translation>絕對不完整的下載路徑在%1上。</translation>
        </message>
        <message>
            <source>Select tags — %1</source>
            <translation>選擇標籤 — %1</translation>
        </message>
        <message>
            <source>Select existing tags:</source>
            <translation>選擇現有標籤:</translation>
        </message>
        <message>
            <source>No existing tags are available on this server.</source>
            <translation>在此伺服器上沒有現有標籤。</translation>
        </message>
        <message>
            <source>New tags (comma separated):</source>
            <translation>新標籤(如分開):</translation>
        </message>
        <message>
            <source>Add %1 torrents — %2</source>
            <translation>新增 %1 旋轉器 — %2</translation>
        </message>
        <message>
            <source>Server default download folder</source>
            <translation>伺服器預設下載資料夾</translation>
        </message>
        <message>
            <source>Server default incomplete-download folder</source>
            <translation>伺服器預設未完成下載資料夾</translation>
        </message>
        <message>
            <source>Comma-separated server tags (optional)</source>
            <translation>以逗號分隔的伺服器標籤（選填）</translation>
        </message>
        <message>
            <source>Not implemented in qBittorrent Remote.</source>
            <translation>未在 qBittorrent Remote 中實施。</translation>
        </message>
        <message>
            <source>Keep all original local .torrent files for this addition, including if cancelled.</source>
            <translation>保留所有原始本地 .torrent 檔案為此新增,包括如果取消。</translation>
        </message>
        <message>
            <source>Skip the Add Torrent options dialog for future additions. Change this in Preferences → Downloads.</source>
            <translation>將新增 Torrent 選項對話轉移到未來的新增。</translation>
        </message>
        <message>
            <source>Filter…</source>
            <translation>過濾器...</translation>
        </message>
        <message>
            <source>File priorities must be changed after adding the torrent using the bottom Content panel (server Web API limitation).</source>
            <translation>檔案優先事項必須在使用底部內容面板(伺服器 Web API 限制)新增後進行更改。</translation>
        </message>
        <message>
            <source>Unavailable on the selected server version.</source>
            <translation>無法在所選擇的伺服器版本上使用。</translation>
        </message>
        <message>
            <source>Select existing tags or enter new ones.</source>
            <translation>選擇現有標籤或輸入新標籤。</translation>
        </message>
        <message>
            <source>Forcing a new subfolder requires qBittorrent 4.3.2 or later.</source>
            <translation>強制一個新的子資料夾需要 qBittorrent 4.3.2 或更高版本。</translation>
        </message>
        <message>
            <source>Partially checked: preserve the server's start preference, which could not be read. Check or uncheck to override it.</source>
            <translation>部分勾選：保留無法讀取的伺服器啟動偏好設定。勾選或取消勾選以覆寫該設定。</translation>
        </message>
        <message>
            <source>Partially checked: preserve the server's queue-position preference. Check or uncheck to override it.</source>
            <translation>部分檢查:保留伺服器的曲線位置偏好. 檢查或不檢查以超越它。</translation>
        </message>
        <message>
            <source>This server version does not accept an automatic-management override. Its configured mode may ignore an explicit save path.</source>
            <translation>此伺服器版本不接受自動管理過渡,其配置模式可能會忽略明確的儲存路徑。</translation>
        </message>
        <message>
            <source>The server's management preference could not be read. Leave Server default selected to preserve it, or choose Manual or Automatic to override.</source>
            <translation>無法閱讀伺服器的管理偏好. 請留下伺服器預設選擇儲存它,或者選擇手動或自動轉換。</translation>
        </message>
        <message>
            <source>Check to use an incomplete-download folder (leave the path empty for the server-resolved default). Uncheck to download directly to the save path.</source>
            <translation>勾選以使用未完成下載資料夾（留空則使用伺服器決定的預設路徑）。取消勾選後將直接下載至儲存路徑。</translation>
        </message>
        <message>
            <source>The server's incomplete-download preference could not be read. Leaving this control unchanged preserves it; toggle to override.</source>
            <translation>伺服器的不完整下載偏好不能被閱讀. 留下此控制不變保留它; toggle 到 override。</translation>
        </message>
        <message>
            <source>Change all file priorities before adding.</source>
            <translation>在新增之前更改所有檔案優先事項。</translation>
        </message>
        <message>
            <source>Retrieve supported link metadata first, or change priorities after adding.</source>
            <translation>首先恢復支援的連結代資料,或者在新增後更改優先事項。</translation>
        </message>
        <message>
            <source>Save the retrieved .torrent locally without adding it.</source>
            <translation>儲存獲取的 .torrent 本地,而無需新增。</translation>
        </message>
        <message>
            <source>Retrieve supported torrent metadata first.</source>
            <translation>請先取得支援種子的中繼資料。</translation>
        </message>
        <message>
            <source>Retrieve metadata without adding the torrent.</source>
            <translation>取得中繼資料而不新增種子。</translation>
        </message>
        <message>
            <source>Pre-add link metadata requires qBittorrent 5.2.0 or later with a supported Web API.</source>
            <translation>提前新增連結 meta 資料需要 qBittorrent 5.2.0 或更高版本,支援 Web API。</translation>
        </message>
        <message>
            <source>Stop-condition support is not available from this server.</source>
            <translation>此伺服器不支援停止條件。</translation>
        </message>
        <message>
            <source>Reading the selected server's torrent defaults…</source>
            <translation>正在讀取所選伺服器的種子預設設定…</translation>
        </message>
        <message>
            <source>Torrent link(s)</source>
            <translation>託倫特連結(s)</translation>
        </message>
        <message>
            <source>Paste a magnet, HTTP or HTTPS link, one per line</source>
            <translation>貼上磁力、HTTP 或 HTTPS 連結，每行一個</translation>
        </message>
        <message>
            <source>Retrieve metadata</source>
            <translation>取得中繼資料</translation>
        </message>
        <message>
            <source>Preview canceled locally; the server may continue retrieving metadata.</source>
            <translation>預覽取消了本地;伺服器可能會繼續接收代資料。</translation>
        </message>
        <message>
            <source>Not available until metadata is downloaded</source>
            <translation>未獲取,直到下載程式碼</translation>
        </message>
        <message>
            <source>Magnet metadata is retrieved by the remote server after adding.</source>
            <translation>新增磁力連結後，遠端伺服器將取得其中繼資料。</translation>
        </message>
        <message>
            <source>File selection is available after adding, in the Content tab.</source>
            <translation>檔案選項在新增後可在內容選項卡中找到。</translation>
        </message>
        <message>
            <source>Selected torrent files (%1)</source>
            <translation>選擇的託倫特檔案(%1)</translation>
        </message>
        <message>
            <source>Multiple torrents</source>
            <translation>多種Torrent</translation>
        </message>
        <message>
            <source>Shared options apply to all selected torrent files.</source>
            <translation>共享選項適用於所有選擇的 torrent 檔案。</translation>
        </message>
        <message>
            <source>Individual torrent files can be managed in the Content tab after adding.</source>
            <translation>單個 torrent 檔案可以在新增後在內容選項卡中進行管理。</translation>
        </message>
        <message>
            <source>Save .torrent metadata</source>
            <translation>儲存 .torrent 中繼資料</translation>
        </message>
        <message>
            <source>Torrent files (*.torrent);;All files (*)</source>
            <translation>託倫特檔案(*.torrent);;所有檔案 (*)</translation>
        </message>
        <message>
            <source>Save failed</source>
            <translation>拯救失敗</translation>
        </message>
        <message>
            <source>Could not write the .torrent metadata.</source>
            <translation>無法寫入 .torrent 中繼資料。</translation>
        </message>
        <message>
            <source>Metadata has not been retrieved.</source>
            <translation>尚未取得中繼資料。</translation>
        </message>
        <message>
            <source>Could not write the .torrent metadata locally.</source>
            <translation>無法在本機寫入 .torrent 中繼資料。</translation>
        </message>
        <message>
            <source>Torrent metadata saved locally. No torrent was added.</source>
            <translation>種子中繼資料已儲存至本機。未新增任何種子。</translation>
        </message>
        <message>
            <source>Could not save torrent metadata: %1</source>
            <translation>無法儲存種子中繼資料：%1</translation>
        </message>
        <message>
            <source>Saving metadata timed out. Try retrieving metadata again.</source>
            <translation>儲存中繼資料逾時。請嘗試重新取得中繼資料。</translation>
        </message>
        <message>
            <source>Server disconnected. Retrieve metadata again, or edit the link to continue without preview.</source>
            <translation>伺服器已中斷連線。請重新取得中繼資料，或編輯連結以在不預覽的情況下繼續。</translation>
        </message>
        <message>
            <source>Cancel retrieval</source>
            <translation>取消退款</translation>
        </message>
        <message>
            <source>Retrieving metadata on the selected server…</source>
            <translation>正在所選伺服器上取得中繼資料…</translation>
        </message>
        <message>
            <source>Metadata preview timed out. The server may continue retrieval.</source>
            <translation>中繼資料預覽逾時。伺服器可能仍在取得中繼資料。</translation>
        </message>
        <message>
            <source>The originating server is no longer connected.</source>
            <translation>起源伺服器不再連線。</translation>
        </message>
        <message>
            <source>Preparing file selection on the selected server…</source>
            <translation>在所選擇的伺服器上準備檔案選擇...</translation>
        </message>
        <message>
            <source>Select files and priorities before adding.</source>
            <translation>在新增之前選擇檔案和優先事項。</translation>
        </message>
        <message>
            <source>Server metadata parsing failed. File priorities can be changed after adding.</source>
            <translation>伺服器轉換資料失敗 檔案優先事項可以在新增後更改。</translation>
        </message>
        <message>
            <source>Connection lost. Reopen the dialog to select files again; nothing was added.</source>
            <translation>連線中斷。請重新開啟對話方塊並選取檔案；未新增任何種子。</translation>
        </message>
        <message>
            <source>Connection lost. File selection is unavailable.</source>
            <translation>連線丟失. 檔案選擇不適用。</translation>
        </message>
        <message>
            <source>Could not preview metadata; the server will validate the file.</source>
            <translation>無法預覽中繼資料；伺服器將驗證檔案。</translation>
        </message>
        <message>
            <source>Not applicable</source>
            <translation>不適用</translation>
        </message>
        <message>
            <source>File priorities can be changed after adding.</source>
            <translation>檔案優先事項可以在新增後更改。</translation>
        </message>
        <message>
            <source>Cannot open directory</source>
            <translation>無法開啟目錄</translation>
        </message>
        <message>
            <source>The desktop could not open the mapped directory.</source>
            <translation>此電腦無法開啟對應的目錄。</translation>
        </message>
        <message>
            <source>Choose mapped local NAS directory</source>
            <translation>選擇已對應的本機 NAS 目錄</translation>
        </message>
        <message>
            <source>Unmapped local directory</source>
            <translation>未對應的本機目錄</translation>
        </message>
        <message>
            <source>The chosen directory is not covered by a mapping for %1. No save path has been changed.</source>
            <translation>所選目錄不在 %1 的路徑對應範圍內。儲存路徑未變更。</translation>
        </message>
        <message>
            <source>Enter an absolute server path on %1, or use Browse.</source>
            <translation>在 %1 上輸入絕對伺服器路徑,或使用瀏覽器。</translation>
        </message>
        <message>
            <source>%1 is no longer connected. Select a connected server or reconnect before adding this torrent.</source>
            <translation>%1 不再連線 選擇連線的伺服器或重新連線,在新增此 torrent 之前。</translation>
        </message>
        <message>
            <source>Invalid torrent link</source>
            <translation>無效的Torrent連結</translation>
        </message>
        <message>
            <source>Provide valid magnet, HTTP or HTTPS URLs.</source>
            <translation>提供有效磁鐵,HTTP或HTTPS URL。</translation>
        </message>
        <message>
            <source>No torrent links</source>
            <translation>沒有託倫特連結</translation>
        </message>
        <message>
            <source>Enter at least one torrent link.</source>
            <translation>輸入至少一個 torrent 連結。</translation>
        </message>
        <message>
            <source>Invalid torrent files</source>
            <translation>無效的託倫特檔案</translation>
        </message>
        <message>
            <source>Select at least two .torrent files for a batch.</source>
            <translation>選擇至少兩個 .torrent 檔案為一組。</translation>
        </message>
        <message>
            <source>Invalid torrent file</source>
            <translation>torrent 檔案無效</translation>
        </message>
        <message>
            <source>The selected torrent metadata is empty or exceeds 32 MiB.</source>
            <translation>選擇的 torrent 資料是空的,或超過 32 MiB。</translation>
        </message>
        <message>
            <source>Invalid remote destination</source>
            <translation>不合格的遠端目的地</translation>
        </message>
        <message>
            <source>Invalid remote incomplete path</source>
            <translation>遠端未完成下載路徑無效</translation>
        </message>
        <message>
            <source>Unavailable</source>
            <translation>無法使用</translation>
        </message>
    </context>
    <context>
        <name>RemoteBanListDialog</name>
        <message>
            <source>Enter an IPv4 or IPv6 address, address range, or CIDR prefix.</source>
            <translation>輸入 IPv4 或 IPv6 地址、地址範圍或 CIDR 預定。</translation>
        </message>
        <message>
            <source>This server supports individual IPv4 and IPv6 addresses only.</source>
            <translation>此伺服器僅支援單個 IPv4 和 IPv6 地址。</translation>
        </message>
        <message>
            <source>The entered IP is already banned.</source>
            <translation>輸入的 IP 已被封鎖。</translation>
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
            <translation>分類建立錯誤</translation>
        </message>
        <message>
            <source>Default</source>
            <translation>預設</translation>
        </message>
        <message>
            <source>Path on the remote server. Empty uses the inherited default; relative paths are resolved by qBittorrent.</source>
            <translation>遠端伺服器上的路徑。留空則使用繼承的預設值；相對路徑由 qBittorrent 解析。</translation>
        </message>
        <message>
            <source>The connected server has not advertised category-specific incomplete paths.</source>
            <translation>連線的伺服器沒有廣告類別特定的不完整的路徑。</translation>
        </message>
        <message>
            <source>The connected server has not advertised category share limits.</source>
            <translation>連線伺服器沒有廣告類別共享限制。</translation>
        </message>
        <message>
            <source>Invalid category name</source>
            <translation>無效的分類名稱</translation>
        </message>
        <message>
            <source>Category name cannot contain '\', start/end with '/', or contain '//'.</source>
            <translation>類別名稱不能包含“\”,開始/結束與“/”,或包含“//”。</translation>
        </message>
        <message>
            <source>This server cannot safely preserve leading or trailing spaces in category names.</source>
            <translation>此伺服器無法安全儲存類別名稱中的引導或跟蹤空間。</translation>
        </message>
        <message>
            <source>Category with the given name already exists. Please choose a different name.</source>
            <translation>已有指定名稱的類別,請選擇另一個名稱。</translation>
        </message>
        <message>
            <source>Invalid server path</source>
            <translation>無效伺服器路線</translation>
        </message>
        <message>
            <source>Enter a valid server path, or browse a mapped directory.</source>
            <translation>輸入有效的伺服器路徑,或瀏覽地圖目錄。</translation>
        </message>
        <message>
            <source>Remove torrent content</source>
            <translation>刪除 torrent 內容</translation>
        </message>
        <message>
            <source>The server may automatically delete downloaded files when these share limits are reached. Continue?</source>
            <translation>達到這些分享限制時，伺服器可能自動刪除已下載的檔案。是否繼續？</translation>
        </message>
        <message>
            <source>The server has not provided the category's configured share limits.</source>
            <translation>伺服器沒有提供類別的配置股份限制。</translation>
        </message>
    </context>
    <context>
        <name>RemoteCookiesDialog</name>
        <message>
            <source>Manage Cookies</source>
            <translation>管理 cookie…</translation>
        </message>
        <message>
            <source>Manage Cookies — %1</source>
            <translation>管理Cookie - %1</translation>
        </message>
        <message>
            <source>Domain</source>
            <translation>網域</translation>
        </message>
        <message>
            <source>Expiration Date</source>
            <translation>到期日</translation>
        </message>
        <message>
            <source>Name</source>
            <translation>名稱</translation>
        </message>
        <message>
            <source>Path</source>
            <translation>路徑</translation>
        </message>
        <message>
            <source>Value</source>
            <translation>值</translation>
        </message>
        <message>
            <source>Loading server download cookies…</source>
            <translation>載入伺服器下載Cookie</translation>
        </message>
        <message>
            <source>Add cookie</source>
            <translation>新增Cookie</translation>
        </message>
        <message>
            <source>Remove selected cookies</source>
            <translation>刪除所選擇的Cookies</translation>
        </message>
        <message>
            <source>Server disconnected.</source>
            <translation>伺服器連線已中斷。</translation>
        </message>
        <message>
            <source>Server disconnected. No further changes can be saved.</source>
            <translation>伺服器已關閉,未能儲存任何更改。</translation>
        </message>
        <message>
            <source>Unsupported cookie response. Editing disabled.</source>
            <translation>未支援的 Cookie 回覆. 編輯被禁用。</translation>
        </message>
        <message>
            <source>Cookies used by the server's download manager, not Web API login cookies.</source>
            <translation>由伺服器的下載管理員使用的 Cookie,而不是 Web API 登入 Cookie。</translation>
        </message>
        <message>
            <source>Every cookie needs a domain and name, with no duplicate domain/path/name or invalid characters.</source>
            <translation>每個 Cookie 都需要一個域名和名稱,沒有雙重域名/路徑/名稱或無效的字元。</translation>
        </message>
        <message>
            <source>Checking for changes made elsewhere…</source>
            <translation>檢視其他地方發生的變化</translation>
        </message>
        <message>
            <source>Cookies changed on the server. Reopen this dialog before editing.</source>
            <translation>在伺服器上更改了Cookies. 在編輯之前重新開啟此對話。</translation>
        </message>
        <message>
            <source>Saving cookies…</source>
            <translation>儲存Cookie...</translation>
        </message>
    </context>
    <context>
        <name>RemoteExecutionLogWidget</name>
        <message>
            <source>Blocked IPs</source>
            <translation>被封鎖的 IP</translation>
        </message>
        <message>
            <source>Waiting for server log…</source>
            <translation>等待伺服器登記...</translation>
        </message>
        <message>
            <source>Clear</source>
            <translation>清除</translation>
        </message>
        <message>
            <source>Copy</source>
            <translation>複製</translation>
        </message>
        <message>
            <source>General</source>
            <translation>一般</translation>
        </message>
        <message>
            <source>%1 was banned</source>
            <translation>%1 被封鎖</translation>
        </message>
        <message>
            <source>%1 was blocked. Reason: %2.</source>
            <translation>%1 已被封鎖。原因：%2。</translation>
        </message>
    </context>
    <context>
        <name>RemoteFileDialog</name>
        <message>
            <source>Select remote directory — %1</source>
            <translation>選擇遠端目錄 — %1</translation>
        </message>
        <message>
            <source>Select remote file — %1</source>
            <translation>選擇遠端檔案 — %1</translation>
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
            <translation>名稱</translation>
        </message>
        <message>
            <source>Date modified</source>
            <translation>日期修改</translation>
        </message>
        <message>
            <source>Select file</source>
            <translation>選擇檔案</translation>
        </message>
        <message>
            <source>Select folder</source>
            <translation>選擇資料夾</translation>
        </message>
        <message>
            <source>The selected server is no longer connected.</source>
            <translation>選擇的伺服器不再連線。</translation>
        </message>
        <message>
            <source>Enter an absolute server directory path without dot segments.</source>
            <translation>輸入一個絕對的伺服器目錄路徑,沒有點部分。</translation>
        </message>
        <message>
            <source>Reading remote directory…</source>
            <translation>閱讀遠端目錄</translation>
        </message>
        <message>
            <source>%1 entries</source>
            <translation>%1 輸入</translation>
        </message>
        <message>
            <source>Size</source>
            <translation>大小</translation>
        </message>
    </context>
    <context>
        <name>RemoteFileSystemPathComboEdit</name>
        <message>
            <source>Browse remote or locally mounted filesystem</source>
            <translation>瀏覽遠端或本地安裝的檔案系統</translation>
        </message>
    </context>
    <context>
        <name>RemoteFilesystemBrowseButton</name>
        <message>
            <source>Browse remote filesystem…</source>
            <translation>瀏覽遠端檔案系統</translation>
        </message>
        <message>
            <source>Browse locally mounted filesystem…</source>
            <translation>瀏覽本機掛載的檔案系統…</translation>
        </message>
        <message>
            <source>Open in file manager</source>
            <translation>在檔案管理器中開啟</translation>
        </message>
        <message>
            <source>Browse locally mounted filesystem</source>
            <translation>瀏覽本機掛載的檔案系統</translation>
        </message>
        <message>
            <source>Browse remote filesystem</source>
            <translation>瀏覽遠端檔案系統</translation>
        </message>
        <message>
            <source>No filesystem browser currently available</source>
            <translation>目前沒有檔案系統瀏覽器可用</translation>
        </message>
        <message>
            <source>Cannot open directory</source>
            <translation>無法開啟目錄</translation>
        </message>
        <message>
            <source>The desktop could not open the mapped directory.</source>
            <translation>此電腦無法開啟對應的目錄。</translation>
        </message>
        <message>
            <source>Choose mapped local NAS directory</source>
            <translation>選擇已對應的本機 NAS 目錄</translation>
        </message>
        <message>
            <source>Choose mapped local NAS file</source>
            <translation>選擇地圖的NAS檔案</translation>
        </message>
        <message>
            <source>Unmapped local directory</source>
            <translation>未對應的本機目錄</translation>
        </message>
        <message>
            <source>Unmapped local file</source>
            <translation>無地圖的本地檔案</translation>
        </message>
        <message>
            <source>The selected path is not covered by a mapping for this connected server. The server path has not been changed.</source>
            <translation>所選路徑不在目前連線伺服器的對應範圍內。伺服器路徑未變更。</translation>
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
            <translation>總進展(部分資料不可用)。</translation>
        </message>
        <message>
            <source>Unavailable pieces</source>
            <translation>不可用的部份</translation>
        </message>
        <message>
            <source>Available pieces</source>
            <translation>可用的部份</translation>
        </message>
        <message>
            <source>Missing pieces</source>
            <translation>遺失部份</translation>
        </message>
        <message>
            <source>Partial pieces</source>
            <translation>未完成的部份</translation>
        </message>
        <message>
            <source>Completed pieces</source>
            <translation>已完成的部份</translation>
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
            <translation> 分鐘</translation>
        </message>
        <message>
            <source> sec</source>
            <translation> 秒</translation>
        </message>
        <message>
            <source>(None)</source>
            <translation>(無)</translation>
        </message>
        <message>
            <source>Allow encryption: Connect to peers regardless of setting
Require encryption: Only connect to peers with protocol encryption
Disable encryption: Only connect to peers without protocol encryption</source>
            <translation>允許加密：無論如何設定都可以連線到 peer
必須加密：僅連線到協議加密的 peer
停用加密：僅連線到沒有協議加密的 peer</translation>
        </message>
        <message>
            <source>Connected server</source>
            <translation>已連線的伺服器</translation>
        </message>
        <message>
            <source>Default port: %1</source>
            <translation>預設連接埠：%1</translation>
        </message>
        <message>
            <source>Delete API key</source>
            <translation>刪除 API 金鑰</translation>
        </message>
        <message>
            <source>File association</source>
            <translation>檔案關聯</translation>
        </message>
        <message>
            <source>Generate API key</source>
            <translation>產生 API 金鑰</translation>
        </message>
        <message>
            <source>Hidden</source>
            <translation>隱藏</translation>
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
            <translation>無</translation>
        </message>
        <message>
            <source>Normal</source>
            <translation>一般</translation>
        </message>
        <message>
            <source>Preferences</source>
            <translation>偏好設定</translation>
        </message>
        <message>
            <source>-1 (system default)</source>
            <translation>1(系統故障)</translation>
        </message>
        <message>
            <source>Local notification duration in milliseconds. The desktop notification service controls the final display duration.</source>
            <translation>區域性通知時間為千秒,桌面通知服務控制最終顯示時間。</translation>
        </message>
        <message>
            <source>Local desktop polling interval for all connected servers. Short intervals increase server and network load.</source>
            <translation>桌面應用程式輪詢所有已連線伺服器的時間間隔。較短的間隔會增加伺服器和網路負載。</translation>
        </message>
        <message>
            <source>Applies to the selected remote daemon, not this desktop. Use Apply to save.</source>
            <translation>適用於所選遠端背景服務，而非此電腦。使用「套用」儲存設定。</translation>
        </message>
        <message>
            <source>Network binding on the selected server. Changes may interrupt torrent connectivity.</source>
            <translation>網路連線到所選擇的伺服器. 變化可能會中斷 torrent 連線。</translation>
        </message>
        <message>
            <source>Invalid server network binding</source>
            <translation>伺服器網路繫結無效</translation>
        </message>
        <message>
            <source>Choose a verified server interface and address before applying.</source>
            <translation>在申請之前選擇驗證的伺服器介面和地址。</translation>
        </message>
        <message>
            <source>Invalid outgoing ports</source>
            <translation>無效的傳出連接埠</translation>
        </message>
        <message>
            <source>The server must expose both outgoing port limits and the minimum must not exceed the maximum.</source>
            <translation>伺服器必須提供傳出連接埠的兩個限制值，且最小值不得超過最大值。</translation>
        </message>
        <message>
            <source>Change Advanced server settings</source>
            <translation>更改先進伺服器設定</translation>
        </message>
        <message>
            <source>These settings modify the selected server's torrent engine and may affect performance, security or tracker connectivity. Ensure you have independent server access. Settings marked as requiring restart must be activated by restarting the daemon separately; this application will not restart it. Apply the changes?</source>
            <translation>這些設定會修改所選伺服器的 BitTorrent 引擎，並可能影響效能、安全性或與 Tracker 的連線。請確保您能透過其他方式存取伺服器。需要重新啟動的設定必須透過另外重新啟動背景服務來啟用；本應用程式不會重新啟動該服務。是否套用變更？</translation>
        </message>
        <message>
            <source>Server and Remote Paths</source>
            <translation>伺服器與遠端路徑</translation>
        </message>
        <message>
            <source>Saved server:</source>
            <translation>已儲存的伺服器：</translation>
        </message>
        <message>
            <source>Map local NAS mounts to directories on the selected server. Each server has its own mappings.</source>
            <translation>將本機掛載的 NAS 目錄對應至所選伺服器上的目錄。每台伺服器各有自己的路徑對應。</translation>
        </message>
        <message>
            <source>Local mounted directory</source>
            <translation>本機掛載的目錄</translation>
        </message>
        <message>
            <source>Remote server directory</source>
            <translation>伺服器目錄</translation>
        </message>
        <message>
            <source>Add…</source>
            <translation>新增...</translation>
        </message>
        <message>
            <source>Edit…</source>
            <translation>編輯...</translation>
        </message>
        <message>
            <source>Remove</source>
            <translation>移除</translation>
        </message>
        <message>
            <source>Rotate API key</source>
            <translation>輪替 API 金鑰</translation>
        </message>
        <message>
            <source>Select folder to monitor</source>
            <translation>選擇資料夾以監視</translation>
        </message>
        <message>
            <source>Make Preferred</source>
            <translation>設為優先</translation>
        </message>
        <message>
            <source>Move this mapping to the top. If multiple mappings match the same local directory, the first equally specific mapping is used for remote destinations.</source>
            <translation>將此對應移至清單頂端。若多個對應符合相同的本機目錄，遠端目的地將使用同樣精確的第一個對應。</translation>
        </message>
        <message>
            <source>Check Local Mount</source>
            <translation>檢查本機掛載</translation>
        </message>
        <message>
            <source>Multiple remote directories may share a local mount. The most specific mapping wins; for equal local roots, the first listed mapping is preferred. Mount check is local only.</source>
            <translation>多個遠端目錄可以共用同一個本機掛載點。優先採用最精確的對應；本機根目錄相同時，採用清單中的第一個對應。掛載檢查僅在本機進行。</translation>
        </message>
        <message>
            <source>A local mount check cannot verify the server filesystem. Filesystem mapping never alters or deletes any files.</source>
            <translation>本機掛載檢查無法驗證伺服器的檔案系統。路徑對應絕不會修改或刪除任何檔案。</translation>
        </message>
        <message>
            <source>Servers</source>
            <translation>伺服器</translation>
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
            <translation>將備份儲存於：</translation>
        </message>
        <message>
            <source>Supported parameters (case sensitive):</source>
            <translation>支援的參數 (區分大小寫)：</translation>
        </message>
        <message>
            <source>Test email</source>
            <translation>測試電子郵件</translation>
        </message>
        <message>
            <source>The start time and the end time can't be the same.</source>
            <translation>起始時間與終止時間不應該相同。</translation>
        </message>
        <message>
            <source>Desktop preferences are local. Remote preferences load from the server selected when this dialog opens. Unsupported controls remain disabled.</source>
            <translation>桌面偏好設定僅在本機生效。遠端偏好設定從開啟此對話方塊時選取的伺服器載入。不受支援的控制項將維持停用狀態。</translation>
        </message>
        <message>
            <source>Preferences — %1</source>
            <translation>偏好 - %1</translation>
        </message>
        <message>
            <source>Remote settings apply only to this server. Desktop settings apply to the application. The local path-mapping selector does not change the remote target.</source>
            <translation>遠端設定僅適用於此伺服器。桌面設定適用於本應用程式。本機路徑對應的伺服器選擇器不會變更遠端設定的目標伺服器。</translation>
        </message>
        <message>
            <source>Server settings: %1</source>
            <translation>伺服器設定: %1</translation>
        </message>
        <message>
            <source>No connected server — local settings only</source>
            <translation>沒有連線伺服器 - 只有本地設定</translation>
        </message>
        <message>
            <source>Requires an installed desktop entry and xdg-mime.</source>
            <translation>需要安裝桌面輸入和 xdg-mime。</translation>
        </message>
        <message>
            <source>Default handler could not be determined.</source>
            <translation>無法判斷預設處理程式。</translation>
        </message>
        <message>
            <source>Current default: qBittorrent Remote</source>
            <translation>現行預設: qBittorrent Remote</translation>
        </message>
        <message>
            <source>No default handler</source>
            <translation>沒有虛假交易</translation>
        </message>
        <message>
            <source>Current default: %1</source>
            <translation>現行預設: %1</translation>
        </message>
        <message>
            <source>Change the current user's desktop default immediately. To select another application later, use your desktop's default application settings.</source>
            <translation>立即更改當前使用者的桌面預設設定. 若要隨後選擇另一個應用程式,請使用桌面預設應用程式設定。</translation>
        </message>
        <message>
            <source>The desktop did not confirm the requested default handler. Use your desktop's default application settings.</source>
            <translation>桌面沒有確認所要求的預設操作員 使用桌面預設應用程式設定。</translation>
        </message>
        <message>
            <source>Choose qBittorrent Remote for .torrent files and magnet links in Windows Default Apps. The installed application is registered as an available handler; existing defaults are not changed automatically.</source>
            <translation>在 Windows 預設應用程式中選擇 qBittorrent Remote for .torrent 檔案和磁連結. 安裝的應用程式已註冊為可用的交易者;現有預設檔案不會自動更改。</translation>
        </message>
        <message>
            <source>Could not open Windows Default Apps. Open Settings &gt; Apps &gt; Default apps manually.</source>
            <translation>無法開啟 Windows 預設應用程式. 手動開啟設定 &gt; 應用程式 &gt; 預設應用程式。</translation>
        </message>
        <message>
            <source>File association controls are unavailable on this platform.</source>
            <translation>檔案連線控制器在該平臺上不可用。</translation>
        </message>
        <message>
            <source>Preselect removal of remote downloaded files in the confirmation dialog. With confirmation disabled, only the torrent is removed.</source>
            <translation>在確認對話中預先選擇遠端下載的檔案的刪除. 確認禁用,只有 torrent 被刪除。</translation>
        </message>
        <message>
            <source>Show the complete tracker URL in the transfer list. URLs may contain private tracker passkeys.</source>
            <translation>在傳輸清單中顯示完整的 Tracker URL。URL 可能包含私有 Tracker 的存取金鑰。</translation>
        </message>
        <message>
            <source>Display sizes and transfer rates using powers of 1000 instead of 1024. Server settings and actual byte values are unchanged.</source>
            <translation>顯示尺寸和轉換率使用 1000 的功率而不是 1024. 伺服器設定和實際位元值不變。</translation>
        </message>
        <message>
            <source>System default</source>
            <translation>系統故障</translation>
        </message>
        <message>
            <source>Local desktop appearance. Requires application restart.</source>
            <translation>現場桌面外觀. 需要應用程式重新啟動。</translation>
        </message>
        <message>
            <source>Requires Qt 6.8 or newer.</source>
            <translation>Qt 6.8 或更高。</translation>
        </message>
        <message>
            <source>Open accessible mapped content or rename the selected item on the server.</source>
            <translation>開啟可用的地圖內容或重新命名伺服器上所選擇的專案。</translation>
        </message>
        <message>
            <source>Open a single accessible file or folder through this server's local path mappings.</source>
            <translation>透過本伺服器的本地路徑地圖開啟一個可訪問的檔案或資料夾。</translation>
        </message>
        <message>
            <source>Allow dragging files from the Content tab into a file manager. Hold Alt to invert drag versus selection behavior. The files must be accessible through this server's path mappings.</source>
            <translation>允許從內容選項卡拖到一個檔案管理器的檔案。 保持 Alt 轉換拖對選擇行為. 檔案必須透過該伺服器的路徑地圖訪問。</translation>
        </message>
        <message>
            <source>Show the last external IPv4/IPv6 addresses reported by the selected server. No external lookup is performed.</source>
            <translation>顯示所選伺服器最近回報的外部 IPv4/IPv6 位址。不會執行外部查詢。</translation>
        </message>
        <message>
            <source>The system tray is unavailable in this desktop session. Your saved preference is retained.</source>
            <translation>在此桌面會議中,系統軌道不可用,您的儲存偏好保留。</translation>
        </message>
        <message>
            <source>Start qBittorrent Remote when system starts</source>
            <translation>啟動 qBittorrent Remote 系統啟動時</translation>
        </message>
        <message>
            <source>Start when you sign in to your desktop session (Linux), or when you sign in to Windows. This does not start a system daemon.</source>
            <translation>登入桌面工作階段 (Linux) 或 Windows 時啟動。此設定不會啟動系統背景服務。</translation>
        </message>
        <message>
            <source>Show available space on the connected server's default save drive, as reported by its Web API. This is not your desktop's free space.</source>
            <translation>顯示已連線伺服器透過 Web API 回報的預設儲存磁碟可用空間，而非此電腦的可用空間。</translation>
        </message>
        <message>
            <source>Local setting for all servers. Images are fetched directly by this desktop, which may reveal your IP address to their hosts. Disabled by default.</source>
            <translation>適用於所有伺服器的本機設定。圖片由此電腦直接擷取，可能向圖片託管方透露您的 IP 位址。預設停用。</translation>
        </message>
        <message>
            <source>Fetch RSS feeds on the connected server, even when this application is closed.</source>
            <translation>Fetch RSS 在連線的伺服器上播放,即使該應用程式被關閉。</translation>
        </message>
        <message>
            <source>Default feed refresh interval in minutes on the connected server.</source>
            <translation>預設 feed 在連線的伺服器上幾分鐘內更新間隔。</translation>
        </message>
        <message>
            <source>Delay between requests to the same host in seconds.</source>
            <translation>請求與同一個主機之間的延遲幾秒鐘。</translation>
        </message>
        <message>
            <source>Maximum number of stored articles per feed on the connected server.</source>
            <translation>在連線的伺服器上每 feed 儲存的文章的最大數量。</translation>
        </message>
        <message>
            <source>Automatically add torrents matching existing RSS rules on the connected server.</source>
            <translation>自動在連線伺服器上新增符合現有 RSS 規則的 torrents。</translation>
        </message>
        <message>
            <source>Allow REPACK and PROPER releases when a rule uses the smart episode filter.</source>
            <translation>允許 REPACK 和 PROPER 釋出,當規則使用智慧節點過濾器時。</translation>
        </message>
        <message>
            <source>Server smart episode filter patterns, one per line. Preserve the server's text format.</source>
            <translation>Server smart episode filter patterns, one per line. 儲存伺服器的文字格式。</translation>
        </message>
        <message>
            <source>Edit server RSS rules. Rule changes take effect immediately, independently of Preferences Apply/Cancel.</source>
            <translation>編輯伺服器上的 RSS 規則。規則變更立即生效，不受偏好設定中的「套用」或「取消」影響。</translation>
        </message>
        <message>
            <source>Enable server RSS downloads</source>
            <translation>允許伺服器 RSS 下載</translation>
        </message>
        <message>
            <source>The connected server may immediately evaluate existing RSS auto-download rules and add matching torrents. This can continue when qBittorrent Remote is closed. Apply these settings?</source>
            <translation>已連線的伺服器可能立即評估現有 RSS 自動下載規則並新增符合的種子。即使 qBittorrent Remote 已關閉，此行為仍可能繼續。是否套用這些設定？</translation>
        </message>
        <message>
            <source>Changing this server setting requires a fresh connection and verification before updating the saved profile.</source>
            <translation>更改此伺服器設定需要新連線和驗證之前更新儲存的個人資料。</translation>
        </message>
        <message>
            <source>Enter a new password only when changing it. The current password is never returned by the server. If authentication is bypassed, a fresh connection may not independently verify the new password.</source>
            <translation>只在更改時輸入一個新的密碼. 目前的密碼從未由伺服器返回. 如果身份驗證過時,新連線可能不會獨立驗證新的密碼。</translation>
        </message>
        <message>
            <source>Server API key (masked). Use Copy to retrieve it. Key changes take effect immediately.</source>
            <translation>伺服器 API 金鑰(隱藏)。使用複製以獲取它. 關鍵更改立即生效。</translation>
        </message>
        <message>
            <source>Forward the WebUI port on the server's router. This may expose the WebUI beyond the local network.</source>
            <translation>在伺服器路由器上的 WebUI 埠前面,這可能將 WebUI 曝光在本地網路之外。</translation>
        </message>
        <message>
            <source>Allow unauthenticated requests from the server's loopback interface.</source>
            <translation>允許從伺服器的 loopback 介面進行不確定的請求。</translation>
        </message>
        <message>
            <source>Allow unauthenticated requests from the configured server-side IP subnets.</source>
            <translation>允許不確認的請求從配置的伺服器側IP子網。</translation>
        </message>
        <message>
            <source>Edit the server's authentication bypass list. One IP address or CIDR subnet per line.</source>
            <translation>編輯伺服器的驗證 bypass 列表 一個 IP 地址或 CIDR 子網每行。</translation>
        </message>
        <message>
            <source>IP subnet whitelist</source>
            <translation>IP 白網</translation>
        </message>
        <message>
            <source>Clients from these IP addresses or subnets may access the WebUI without authentication. Enter one per line.</source>
            <translation>來自這些 IP 位址或子網路的用戶端無須驗證即可存取 WebUI。每行輸入一項。</translation>
        </message>
        <message>
            <source>Invalid subnet</source>
            <translation>殘疾子網</translation>
        </message>
        <message>
            <source>Enter a valid IPv4 or IPv6 address or CIDR subnet on each line.</source>
            <translation>在每個行中輸入一個有效的 IPv4 或 IPv6 地址或 CIDR 子網。</translation>
        </message>
        <message>
            <source>Changes the connected server's native browser WebUI, not qBittorrent Remote.</source>
            <translation>更改連線伺服器的原始瀏覽器 WebUI,而不是 qBittorrent Remote。</translation>
        </message>
        <message>
            <source>Directory on the connected server, not the desktop. Changes its native browser WebUI, not qBittorrent Remote.</source>
            <translation>連線伺服器上的目錄,而不是桌面. 更改其本地瀏覽器 WebUI,而不是 qBittorrent Remote。</translation>
        </message>
        <message>
            <source>Request secure session cookies on trustworthy origins (HTTPS or localhost). A fresh connection will verify continued access.</source>
            <translation>對可信來源（HTTPS 或 localhost）要求安全工作階段 Cookie。將透過新的連線驗證存取是否仍然可用。</translation>
        </message>
        <message>
            <source>Validate the server's HTTP Host header to protect against DNS rebinding.</source>
            <translation>驗證伺服器的 HTTP Host 標題,以保護您免受 DNS 連線。</translation>
        </message>
        <message>
            <source>Allowed server domain names, separated by semicolons. Wildcards (*) are supported.</source>
            <translation>允許的伺服器域名,由半字元分開. Wildcards (*) 支援。</translation>
        </message>
        <message>
            <source>Set custom response headers on the server. These may affect browser security or API connectivity.</source>
            <translation>在伺服器上設定自定義響應標題,這些可能會影響瀏覽器安全或API連線性。</translation>
        </message>
        <message>
            <source>One Header: value pair per line.</source>
            <translation>One Header:值對一行。</translation>
        </message>
        <message>
            <source>Allow the server to use forwarded client addresses from explicitly trusted reverse proxies.</source>
            <translation>允許伺服器使用從明確信任的逆向 proxies 傳送的客戶端地址。</translation>
        </message>
        <message>
            <source>Trusted reverse-proxy IP addresses or CIDR subnets, separated by semicolons. Only trust proxies you control.</source>
            <translation>信任的反向代理 IP 位址或 CIDR 子網路，以分號分隔。只信任您自己控制的代理。</translation>
        </message>
        <message>
            <source>The selected server updates its public DNS record, not the desktop client.</source>
            <translation>選擇的伺服器更新其公共DNS記錄,而不是桌面客戶端。</translation>
        </message>
        <message>
            <source>Dynamic DNS provider credential stored on the server only.</source>
            <translation>Dynamic DNS 提供商的認證僅儲存在伺服器上。</translation>
        </message>
        <message>
            <source>The connected server has not supplied an API key preference.</source>
            <translation>連線的伺服器沒有提供 API 關鍵偏好。</translation>
        </message>
        <message>
            <source>Connection changes are available for direct server connections only. For a proxy or a different externally mapped port, use independent server access.</source>
            <translation>連線變更僅適用於直接伺服器連線,對於一個代理或另一個外部地圖埠,請使用獨立的伺服器訪問。</translation>
        </message>
        <message>
            <source>Delete the selected server's API key? It will immediately stop working.</source>
            <translation>刪除所選擇的伺服器的 API 金鑰? 它會立即停止工作。</translation>
        </message>
        <message>
            <source>Generate an API key for the selected server?</source>
            <translation>為所選擇的伺服器建立 API 金鑰?</translation>
        </message>
        <message>
            <source>Rotate the selected server's API key? The existing key will immediately stop working.</source>
            <translation>旋轉所選擇的伺服器的API金鑰?現有金鑰將立即停止工作。</translation>
        </message>
        <message>
            <source>

This action takes effect immediately; Cancel in Preferences cannot undo it.</source>
            <translation>

此行動即時生效;在偏好中取消不能取消。</translation>
        </message>
        <message>
            <source>Invalid Dynamic DNS settings</source>
            <translation>無效的Dynamic DNS設定</translation>
        </message>
        <message>
            <source>Select a supported provider and enter a valid domain name, username and password (at least four characters each for the credentials).</source>
            <translation>選擇支援的提供商,並輸入有效的域名、使用者名稱和密碼(至少為每個身份證的四個字元)。</translation>
        </message>
        <message>
            <source>Change Dynamic DNS settings</source>
            <translation>更改Dynamic DNS設定</translation>
        </message>
        <message>
            <source>The selected server will manage these DNS settings. Updating its DNS record may affect access by hostname. The client does not change its saved server address or contact the DNS provider. Apply these changes?</source>
            <translation>所選伺服器將管理這些 DNS 設定。更新其 DNS 記錄可能影響透過主機名稱存取伺服器。用戶端不會變更已儲存的伺服器位址，也不會聯絡 DNS 供應商。是否套用這些變更？</translation>
        </message>
        <message>
            <source>Alternative WebUI</source>
            <translation>替代 WebUI</translation>
        </message>
        <message>
            <source>Enter the server directory containing the alternative WebUI.</source>
            <translation>輸入包含替代 WebUI 的伺服器目錄。</translation>
        </message>
        <message>
            <source>Change server WebUI settings</source>
            <translation>更改伺服器 WebUI 設定</translation>
        </message>
        <message>
            <source>These settings affect access to the selected server. Authentication bypass and router forwarding may expose the WebUI; changes to session and security policy may interrupt existing clients. Ensure you have independent access to the server before applying. Continue?</source>
            <translation>這些設定會影響對所選伺服器的存取。略過驗證及路由器連接埠轉送可能使 WebUI 暴露；變更工作階段和安全性原則可能中斷現有用戶端的連線。套用前，請確保能透過其他方式存取伺服器。是否繼續？</translation>
        </message>
        <message>
            <source>Rate limit on the selected server in KiB/s; 0 means unlimited.</source>
            <translation>在 KiB/s 中選擇的伺服器的利率限制; 0 意味著無限。</translation>
        </message>
        <message>
            <source>Schedule alternative rate limits using the connected server's local time.</source>
            <translation>使用連線伺服器的本地時間安排替代利率限制。</translation>
        </message>
        <message>
            <source>Time on the connected server, not this desktop.</source>
            <translation>時間在連線的伺服器上,而不是這個桌面上。</translation>
        </message>
        <message>
            <source>Days on which the connected server uses the alternative rate schedule.</source>
            <translation>連線伺服器使用替代利率時間表的日期。</translation>
        </message>
        <message>
            <source>Unavailable schedule</source>
            <translation>不適用的時間表</translation>
        </message>
        <message>
            <source>The connected server has not provided a complete, valid alternative rate schedule.</source>
            <translation>連線的伺服器沒有提供完整的有效的替代利率時間表。</translation>
        </message>
        <message>
            <source>Time Error</source>
            <translation>時間錯誤</translation>
        </message>
        <message>
            <source>Reduce identifying information sent by the connected server. This does not enable a VPN or proxy or hide its IP address.</source>
            <translation>減少已連線伺服器傳送的識別資訊。此功能不會啟用 VPN 或代理，也不會隱藏伺服器的 IP 位址。</translation>
        </message>
        <message>
            <source>Limit on the connected server; -1 means unlimited.</source>
            <translation>連線伺服器的限制; -1 意味著無限。</translation>
        </message>
        <message>
            <source>Slow torrents are excluded from the active download and upload limits. The maximum active torrents limit remains a hard cap.</source>
            <translation>緩慢的 torrents 被排除在活躍的下載和上傳限制中. 最大活躍的 torrents 限制仍然是一個硬封鎖。</translation>
        </message>
        <message>
            <source>Download threshold in KiB/s on the connected server.</source>
            <translation>在連線的伺服器上下載 KiB/s 的邊界。</translation>
        </message>
        <message>
            <source>Upload threshold in KiB/s on the connected server.</source>
            <translation>在連線的伺服器上載入 KiB/s 的邊界。</translation>
        </message>
        <message>
            <source>Inactivity timer in seconds on the connected server.</source>
            <translation>在連線的伺服器上數秒的無活動時間表。</translation>
        </message>
        <message>
            <source>Global limit on the connected server; uncheck to disable.</source>
            <translation>連線伺服器的全球限制;不檢查禁用。</translation>
        </message>
        <message>
            <source>Action performed by the remote server when its configured seeding limits are reached.</source>
            <translation>由遠端伺服器執行的操作,當其配置的種植限制達到時。</translation>
        </message>
        <message>
            <source>Match any or all enabled seeding limits on the connected server.</source>
            <translation>匹配連線伺服器上的任何或所有允許的種植限制。</translation>
        </message>
        <message>
            <source>Unknown seeding-limit action</source>
            <translation>未知的種子限制行動</translation>
        </message>
        <message>
            <source>The connected server has not supplied a valid action. Do not enable or change active limits until its action is known.</source>
            <translation>連線的伺服器沒有提供有效的操作 不要允許或更改活躍限制,直到其行動已知。</translation>
        </message>
        <message>
            <source>Change automatic torrent removal</source>
            <translation>更改自動 torrent 移除</translation>
        </message>
        <message>
            <source>The connected server may automatically remove torrents%1 when these limits are met, including existing torrents using global limits. These actions can occur even when qBittorrent Remote is closed. Apply changes?</source>
            <translation>達到這些限制時，已連線的伺服器可能自動移除種子%1，包括使用全域限制的現有種子。即使 qBittorrent Remote 已關閉，這些操作也可能發生。是否套用變更？</translation>
        </message>
        <message>
            <source> and delete their downloaded files</source>
            <translation> 刪除下載的檔案</translation>
        </message>
        <message>
            <source>Append trackers to new downloads on the connected server. Known private torrents are excluded by the server, but trackers may be contacted during magnet metadata retrieval before privacy is known.</source>
            <translation>向已連線伺服器上的新下載新增 Tracker。伺服器會排除已知的私人種子，但在取得磁力連結中繼資料、尚未確定私人狀態時，仍可能聯絡 Tracker。</translation>
        </message>
        <message>
            <source>One tracker URL per line. Preserve blank lines separating tiers.</source>
            <translation>1 跟蹤器 URL 每行. 保留分離第三方的白線。</translation>
        </message>
        <message>
            <source>The connected server fetches this list and appends trackers to new downloads.</source>
            <translation>連線的伺服器捕獲了這個列表,並將跟蹤器新增到新的下載。</translation>
        </message>
        <message>
            <source>Tracker-list source fetched by the connected server, not this desktop.</source>
            <translation>跟蹤列表源由連線的伺服器,而不是這個桌面。</translation>
        </message>
        <message>
            <source>Fetched trackers (last reported by server)</source>
            <translation>摺疊跟蹤器(最近由伺服器報告)</translation>
        </message>
        <message>
            <source>Read-only list from the last server preferences response. The server fetches asynchronously; reopen Preferences for a fresh snapshot.</source>
            <translation>從最後一個伺服器偏好回覆中閱讀單列表. 伺服器無同步捕獲; 重新開啟新鮮的截圖的偏好。</translation>
        </message>
        <message>
            <source>The connected server has not supplied a fetched tracker list.</source>
            <translation>連線的伺服器沒有提供一個被抓住的跟蹤列表。</translation>
        </message>
        <message>
            <source>Unavailable tracker settings</source>
            <translation>不適用的跟蹤器設定</translation>
        </message>
        <message>
            <source>The connected server has not provided the associated tracker list or source URL.</source>
            <translation>連線的伺服器沒有提供相關的跟蹤列表或源 URL。</translation>
        </message>
        <message>
            <source>Peer connection protocol used by the connected server.</source>
            <translation>Peer 連線協議由連線伺服器使用。</translation>
        </message>
        <message>
            <source>Incoming BitTorrent port on the connected server, not its Web API port. Set to 0 (Any) to let the server select an unused port.</source>
            <translation>接入 BitTorrent 埠在連線的伺服器上,而不是它的 Web API 埠. 設定為 0 (任何) 讓伺服器選擇未使用的埠。</translation>
        </message>
        <message>
            <source>Request UPnP / NAT-PMP forwarding for the connected server's BitTorrent port.</source>
            <translation>請求 UPnP / NAT-PMP 傳輸連線伺服器的 BitTorrent 埠。</translation>
        </message>
        <message>
            <source>Limit on the selected server. Uncheck for unlimited.</source>
            <translation>在選擇的伺服器上限制. Uncheck for unlimited.</translation>
        </message>
        <message>
            <source>This setting is unavailable from the connected server. Displayed values are not live.</source>
            <translation>此設定無法從連線的伺服器中獲取,顯示的值不存在。</translation>
        </message>
        <message>
            <source>SAM bridge host as seen by the connected server, not this desktop.</source>
            <translation>SAM橋主機是由連線的伺服器看到的,而不是這個桌面。</translation>
        </message>
        <message>
            <source>SAM bridge port on the connected server's network.</source>
            <translation>連線伺服器網路上的 SAM 橋樑埠。</translation>
        </message>
        <message>
            <source>Mixed mode allows I2P torrents to discover and connect to regular IP peers. This does not provide anonymization.</source>
            <translation>混合模式允許 I2P 種子探索一般 IP 對等節點並與其連線。此模式不提供匿名保護。</translation>
        </message>
        <message>
            <source>Enable I2P peer exchange on the server. Requires libtorrent 2.1 or later and a server restart; changing this preference does not restart the server.</source>
            <translation>允許 I2P 伺服器上的交換,需要 libtorrent 2.1 或更晚,並重新啟動伺服器;更改此偏好不會重新啟動伺服器。</translation>
        </message>
        <message>
            <source>Checking server libtorrent version...</source>
            <translation>檢視伺服器 libtorrent 版本</translation>
        </message>
        <message>
            <source>Server libtorrent version could not be verified.</source>
            <translation>伺服器 libtorrent 版本無法驗證。</translation>
        </message>
        <message>
            <source>Unavailable for server libtorrent %1.</source>
            <translation>不適用於伺服器 libtorrent %1。</translation>
        </message>
        <message>
            <source>I2P PeX requires server libtorrent 2.1 or later.</source>
            <translation>I2P PeX 需要 libtorrent 2.1 或更高版本的伺服器。</translation>
        </message>
        <message>
            <source>Proxy host as seen by the connected server.</source>
            <translation>Proxy 主機如連線伺服器所看到的。</translation>
        </message>
        <message>
            <source>If checked, hostname lookups are done via the proxy.</source>
            <translation>如果檢查,主機名稱搜尋透過proxy進行。</translation>
        </message>
        <message>
            <source>Otherwise, the proxy server is only used for tracker connections.</source>
            <translation>否則,proxy 伺服器僅用於跟蹤連線。</translation>
        </message>
        <message>
            <source>RSS feeds will use proxy.</source>
            <translation>RSS feed 將使用 proxy。</translation>
        </message>
        <message>
            <source>Search engine, software updates or anything else on the server will use proxy.</source>
            <translation>搜尋引擎、軟體更新或伺服器上的其他任何東西都會使用proxy。</translation>
        </message>
        <message>
            <source>Absolute IP filter file path on the connected server. Browse remotely, select a mapped NAS file, or enter the server path.</source>
            <translation>連線伺服器上的絕對 IP 過濾檔案路徑 遠端瀏覽,選擇地圖的 NAS 檔案,或輸入伺服器路徑。</translation>
        </message>
        <message>
            <source>All supported filters (*.dat *.p2p *.p2b);;.dat (*.dat);;.p2p (*.p2p);;.p2b (*.p2b)</source>
            <translation>所有支援的過濾器 (*.dat *.p2p *.p2b); .dat (*.dat); .p2p (*.p2p); .p2b (*.p2b)</translation>
        </message>
        <message>
            <source>The Web API has no explicit filter reload operation. Reload on the server itself.</source>
            <translation>Web API 沒有明確的過濾器重新載入操作. 在伺服器本身重新載入。</translation>
        </message>
        <message>
            <source>Edit manually banned addresses on the selected server. Changes are staged until Apply or OK.</source>
            <translation>在選擇的伺服器上手動編輯禁止的地址. 變更在應用或OK之前進行。</translation>
        </message>
        <message>
            <source>Unavailable filter path</source>
            <translation>不適用過濾路徑</translation>
        </message>
        <message>
            <source>The server has not reported a usable IP filter path.</source>
            <translation>伺服器沒有找到可用的 IP 過濾路徑。</translation>
        </message>
        <message>
            <source>Invalid filter path</source>
            <translation>無效過濾路徑</translation>
        </message>
        <message>
            <source>Enter an absolute server file path, or choose a mapped local NAS filter file.</source>
            <translation>輸入一個絕對的伺服器檔案路徑,或者選擇一個地圖的NAS過濾檔案。</translation>
        </message>
        <message>
            <source>Directory on the connected server, not this desktop.</source>
            <translation>連線的伺服器上的目錄,而不是這個桌面。</translation>
        </message>
        <message>
            <source>Show the desktop Add Torrent options dialog. Otherwise add to the active server using its defaults.</source>
            <translation>顯示桌面 新增 Torrent 選項對話. 否則,使用預設選項新增到活躍的伺服器。</translation>
        </message>
        <message>
            <source>Request activation of the Add Torrent window. The desktop compositor may decline.</source>
            <translation>請求啟用新增 Torrent 視窗. 桌面編輯器可能會下降。</translation>
        </message>
        <message>
            <source>Ask before merging trackers for a manually added duplicate. When unchecked, use the selected server's merge setting.</source>
            <translation>手動新增重複種子時，在合併 Tracker 前詢問。取消勾選後，將使用所選伺服器的合併設定。</translation>
        </message>
        <message>
            <source>Warning: this permanently deletes the original .torrent files selected on this computer, not downloaded content. Files are removed after the selected server confirms their addition. Cancelled files are removed only if you explicitly cancel the Add Torrent dialog and allow deletion. Use Do not delete .torrent file to retain the originals.</source>
            <translation>警告:此永久刪除原始 .torrent 在此計算機上選擇的檔案,未下載的內容. 檔案被刪除後,選擇的伺服器確認其新增. 被取消的檔案被刪除只有如果你明確取消新增 Torrent 對話並允許刪除。 .torrent 檔案保留原件。</translation>
        </message>
        <message>
            <source>Local desktop preference. Preserve the original torrent-relative folders when saving remote files, including a single selected file. Does not affect server downloads.</source>
            <translation>地方桌面偏好. 儲存原始 torrent 相關資料夾,當儲存遠端檔案,包括一個單個選定的檔案. 不影響伺服器下載。</translation>
        </message>
        <message>
            <source>Server default for duplicate torrents. Private torrents are never merged.</source>
            <translation>伺服器預設可複製 torrents. 隱私 torrents 永遠不會合並。</translation>
        </message>
        <message>
            <source>Files matching any filter will have their priority automatically set to "Do not download".
Use newlines to separate entries. Wildcards: * (zero or more characters), ? (one character), [...] (character set).
Examples: *.exe, readme.txt, ?.txt, readme[0-9].txt.</source>
            <translation>匹配任何過濾器的檔案將自動設定“不要下載”的優先事項。
使用新字元分開輸入. Wildcards: * (零或多個字元), ? (一個字元), [...] (字符集)。
例如: *.exe, readme.txt, .txt, readme[0-9].txt。</translation>
        </message>
        <message>
            <source>Files whose name has no extension (e.g. 'readme', 'setup.') will have their priority automatically set to "Do not download".</source>
            <translation>其名稱沒有擴充套件的檔案(例如“閱讀”,“設定”)將自動設定“不要下載”的優先事項。</translation>
        </message>
        <message>
            <source>SMTP host or host:port, accessed from the connected server.</source>
            <translation>SMTP 主機或主機:埠,從連線的伺服器訪問。</translation>
        </message>
        <message>
            <source>Use SSL connection</source>
            <translation>使用 SSL 連線</translation>
        </message>
        <message>
            <source>Programs run on the connected server, not this desktop, even when qBittorrent Remote is closed.</source>
            <translation>程式在連線的伺服器上執行,而不是這個桌面上,即使 qBittorrent Remote 關閉。</translation>
        </message>
        <message>
            <source>    %N: Torrent name</source>
            <translation>    %N: Torrent 名稱</translation>
        </message>
        <message>
            <source>    %L: Category</source>
            <translation>    %L: 類別</translation>
        </message>
        <message>
            <source>    %G: Tags (separated by comma)</source>
            <translation>    %G:標籤(由comma分開)</translation>
        </message>
        <message>
            <source>    %F: Content path (same as root path for multifile torrent)</source>
            <translation>    %F:內容路徑(與多元流的根路徑相同)</translation>
        </message>
        <message>
            <source>    %R: Root path (first torrent subdirectory path)</source>
            <translation>    %R:根路(第一個轉折點子路)</translation>
        </message>
        <message>
            <source>    %D: Save path</source>
            <translation>    %D:儲存路徑</translation>
        </message>
        <message>
            <source>    %C: Number of files</source>
            <translation>    %C:檔案數量</translation>
        </message>
        <message>
            <source>    %Z: Torrent size (bytes)</source>
            <translation>    %Z: Torrent 尺寸(位元)</translation>
        </message>
        <message>
            <source>    %T: Current tracker</source>
            <translation>    %T:當前跟蹤器</translation>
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
            <translation>    %M:評論(支援此引數的伺服器)</translation>
        </message>
        <message>
            <source>Tip: Encapsulate parameter with quotation marks to avoid text being cut off at whitespace (e.g., "%N")</source>
            <translation>提示：把參數以引號包起來以避免被空格切斷 (例如："%N")</translation>
        </message>
        <message>
            <source>Apply the changed email settings before sending a test email.</source>
            <translation>在傳送測試電子郵件之前,應用更改的電子郵件設定。</translation>
        </message>
        <message>
            <source>Ask the connected server to send a test email using its saved settings.</source>
            <translation>請連線伺服器透過其儲存設定傳送測試電子郵件。</translation>
        </message>
        <message>
            <source>Remove the server's backup .torrent metadata when a torrent is removed.</source>
            <translation>刪除伺服器的備份 .torrent 資料,當一個 torrent 被刪除時。</translation>
        </message>
        <message>
            <source>Legacy server export: uncheck and Apply to clear the server's saved destination.</source>
            <translation>Legacy server export: uncheck and Apply to clear the server’s saved destination. 繼承伺服器的出口:不檢查並應用,以清除伺服器的儲存目的地。</translation>
        </message>
        <message>
            <source>Server watched folders. The Web API exposes only monitored directories and save destinations.</source>
            <translation>伺服器觀看資料夾. Web API 僅顯示監控的目錄,並儲存目的地。</translation>
        </message>
        <message>
            <source>Legacy server export: disabling and applying clears the saved server destination.</source>
            <translation>繼承伺服器出口:禁用和應用清除儲存的伺服器目的地。</translation>
        </message>
        <message>
            <source>Absolute directory on the connected server, or choose a mapped local NAS directory.</source>
            <translation>連線伺服器上的絕對目錄,或者選擇地圖的本地 NAS 目錄。</translation>
        </message>
        <message>
            <source>Copy .torrent files to:</source>
            <translation>將 .torrent 檔案複製到:</translation>
        </message>
        <message>
            <source>When torrent finished move backup to:</source>
            <translation>Torrent 結束後，將備份移動至：</translation>
        </message>
        <message>
            <source>Copy .torrent files for finished downloads to:</source>
            <translation>複製 .torrent 檔案完成下載到:</translation>
        </message>
        <message>
            <source>Download destination</source>
            <translation>下載目的地</translation>
        </message>
        <message>
            <source>Watched folder</source>
            <translation>觀看資料夾</translation>
        </message>
        <message>
            <source>Default save path</source>
            <translation>預設儲存路徑</translation>
        </message>
        <message>
            <source>Only server paths and download destinations are available through the Web API.</source>
            <translation>只有伺服器路徑和下載目的地透過Web API可用。</translation>
        </message>
        <message>
            <source>Watched folder settings are unavailable from the selected server.</source>
            <translation>觀看的資料夾設定無法從所選擇的伺服器中獲取。</translation>
        </message>
        <message>
            <source>Watched folder options</source>
            <translation>檢視資料夾選項</translation>
        </message>
        <message>
            <source>Custom save path</source>
            <translation>自訂儲存路徑</translation>
        </message>
        <message>
            <source>The server's legacy Web API cannot reset an existing explicit destination to the default save path.</source>
            <translation>伺服器的遺產 Web API 無法重新設定現有明確目的地到預設儲存路徑。</translation>
        </message>
        <message>
            <source>Watched folder:</source>
            <translation>觀看資料夾:</translation>
        </message>
        <message>
            <source>Download destination:</source>
            <translation>下載目的地:</translation>
        </message>
        <message>
            <source>Custom save path:</source>
            <translation>自訂儲存路徑：</translation>
        </message>
        <message>
            <source>Invalid server directory</source>
            <translation>Invalid 伺服器目錄</translation>
        </message>
        <message>
            <source>Enter an absolute server directory without relative components, and do not duplicate an existing watched folder.</source>
            <translation>輸入沒有相對元件的絕對伺服器目錄,不要複製現有觀看資料夾。</translation>
        </message>
        <message>
            <source>Absolute directory on the connected server. Type a server path, browse remotely, or select a mapped local NAS directory.</source>
            <translation>連線伺服器上的絕對目錄 輸入伺服器路徑,遠端瀏覽,或選擇地圖的本地 NAS 目錄。</translation>
        </message>
        <message>
            <source>Pre-allocate files on the connected server's disk before downloading.</source>
            <translation>在下載之前將檔案提前分配到連線伺服器的磁碟上。</translation>
        </message>
        <message>
            <source>The server appends .!qB to incomplete files. Changing this may rename existing incomplete files.</source>
            <translation>伺服器將 .!qB 新增到不完整的檔案. 更改此可能改名現有不完整的檔案。</translation>
        </message>
        <message>
            <source>Keep unselected files in the server's .unwanted folder.</source>
            <translation>將未選擇的檔案保留在伺服器的 . 不需要的資料夾中。</translation>
        </message>
        <message>
            <source>Default management mode for newly added torrents on the server.</source>
            <translation>預設管理模式為新增的託倫特在伺服器上。</translation>
        </message>
        <message>
            <source>When a torrent category changes, relocate it or switch it to Manual Mode.</source>
            <translation>當一個 torrent 類別發生變化時,將其移動或轉換為手動模式。</translation>
        </message>
        <message>
            <source>When a default save or incomplete path changes, relocate affected torrents or switch them to Manual Mode.</source>
            <translation>當預設儲存或不完整的路徑變化時,轉移受影響的旋轉器或將其轉換為手動模式。</translation>
        </message>
        <message>
            <source>When a category save path changes, relocate affected torrents or switch them to Manual Mode.</source>
            <translation>當一個類別儲存路徑變化時,轉移受影響的旋轉器或將其轉換為手動模式。</translation>
        </message>
        <message>
            <source>Resolve relative save paths against the category path instead of the default path.</source>
            <translation>解決相對儲存路徑與類別路徑相反而不是預設路徑。</translation>
        </message>
        <message>
            <source>Missing server command</source>
            <translation>失去伺服器命令</translation>
        </message>
        <message>
            <source>Enter a supported, non-empty server command before enabling an external program.</source>
            <translation>在啟用外部程式之前輸入支援的,不空的伺服器命令。</translation>
        </message>
        <message>
            <source>Change server external programs</source>
            <translation>更改伺服器外部程式</translation>
        </message>
        <message>
            <source>These commands will run on the connected server when the configured torrent events occur, even when this application is closed. Verify the commands and server paths. Apply these changes?</source>
            <translation>設定的種子事件發生時，這些指令將在已連線的伺服器上執行，即使本應用程式已關閉亦然。請核對指令及伺服器路徑。是否套用這些變更？</translation>
        </message>
        <message>
            <source>Enter an absolute directory on the connected server, or choose a mapped local NAS directory.</source>
            <translation>在連線的伺服器上輸入一個絕對的目錄,或者選擇一個地圖的NAS目錄。</translation>
        </message>
        <message>
            <source>Unsupported watched folder change</source>
            <translation>未支援的觀看資料夾變更</translation>
        </message>
        <message>
            <source>The legacy server API cannot reset an existing explicit destination to the default save path.</source>
            <translation>繼承伺服器 API 無法將現有明確目的地重新設定到預設儲存路徑。</translation>
        </message>
        <message>
            <source>Change watched folders</source>
            <translation>更改觀看資料夾</translation>
        </message>
        <message>
            <source>The selected server will start monitoring new folders and stop monitoring removed folders. Existing .torrent files in monitored folders may be added automatically. Only folder paths and save destinations are exposed by the Web API. Apply these changes?</source>
            <translation>所選伺服器將開始監控新資料夾，並停止監控從清單移除的資料夾。受監控資料夾中已有的 .torrent 檔案可能被自動新增。Web API 僅提供資料夾路徑及儲存目的地。是否套用這些變更？</translation>
        </message>
        <message>
            <source>Change server download locations</source>
            <translation>更改伺服器下載位置</translation>
        </message>
        <message>
            <source>These settings affect the connected server. Depending on its torrent management policies, existing torrents may be relocated or switched to Manual Mode. The server performs those changes, even if this application is closed. Apply these settings?</source>
            <translation>這些設定會影響已連線的伺服器。依據種子管理原則，現有種子可能被移動或切換為手動模式。即使本應用程式已關閉，伺服器也會執行這些變更。是否套用這些設定？</translation>
        </message>
        <message>
            <source>Not supported or not verified for the connected server's build.</source>
            <translation>未支援或未驗證連線伺服器的構建。</translation>
        </message>
        <message>
            <source>Choose a random port between 1024 and 65535. Apply to change the server.</source>
            <translation>在 1024 至 65535. 之間選擇隨機埠,請申請更改伺服器。</translation>
        </message>
        <message>
            <source>The connected server does not expose a supported listening port.</source>
            <translation>連線的伺服器不會顯示支援的聽力埠。</translation>
        </message>
        <message>
            <source>Server settings: %1 (disconnected)</source>
            <translation>伺服器設定: %1(不連線)</translation>
        </message>
        <message>
            <source>Server</source>
            <translation>伺服器</translation>
        </message>
        <message>
            <source>The server disconnected. The test email request could not be confirmed.</source>
            <translation>伺服器已關閉. 測試電子郵件請求無法確認。</translation>
        </message>
        <message>
            <source>The selected server disconnected. The update could not be confirmed.</source>
            <translation>選擇的伺服器已關閉,更新無法確認。</translation>
        </message>
        <message>
            <source>Cannot confirm server preferences</source>
            <translation>無法確認伺服器偏好</translation>
        </message>
        <message>
            <source>Not yet available from the selected server. This is not a live value.</source>
            <translation>從所選擇的伺服器尚未提供,這不是現場價值。</translation>
        </message>
        <message>
            <source>Local desktop preference. Does not change any server settings.</source>
            <translation>區域性桌面偏好. 不改變任何伺服器設定。</translation>
        </message>
        <message>
            <source> MiB</source>
            <translation> MiB</translation>
        </message>
        <message>
            <source> ms</source>
            <translation> ms</translation>
        </message>
        <message>
            <source>Maximum directory depth when loading torrents</source>
            <translation>載入 torrents 時最大目錄深度</translation>
        </message>
        <message>
            <source> s</source>
            <translation> s</translation>
        </message>
        <message>
            <source>Invalid filesystem mapping</source>
            <translation>缺陷檔案系統地圖</translation>
        </message>
        <message>
            <source>Local mount check</source>
            <translation>本機掛載檢查</translation>
        </message>
        <message>
            <source>The local directory is currently accessible: %1
This does not verify that the remote server can access its mapping.</source>
            <translation>目前可存取本機目錄：%1
這無法確認遠端伺服器能否存取對應的目錄。</translation>
        </message>
        <message>
            <source>The local directory is not accessible: %1
You can keep the mapping for a share that is mounted later.</source>
            <translation>無法存取本機目錄：%1
您可以保留此對應，供稍後掛載的共享目錄使用。</translation>
        </message>
        <message>
            <source>The server is no longer available. Reopen Preferences after reconnecting.</source>
            <translation>伺服器不再可用 重新開啟重新連線後的偏好。</translation>
        </message>
        <message>
            <source>Apply connection settings separately</source>
            <translation>單獨應用連線設定</translation>
        </message>
        <message>
            <source>Revert the other remote edits and apply them separately from connection changes.</source>
            <translation>轉換其他遠端編輯,並將其單獨應用於連線變更。</translation>
        </message>
        <message>
            <source>Apply or revert local settings separately before changing the connection.</source>
            <translation>在更改連線之前,單獨應用或轉換本地設定。</translation>
        </message>
        <message>
            <source>Invalid WebUI security settings</source>
            <translation>Invalid WebUI 安全設定</translation>
        </message>
        <message>
            <source>The server does not expose its allowed domain list.</source>
            <translation>伺服器不顯示其允許的域名列表。</translation>
        </message>
        <message>
            <source>Enter domain names or wildcard patterns separated by semicolons, not URLs.</source>
            <translation>請輸入以分號分隔的網域名稱或萬用字元模式，而非 URL。</translation>
        </message>
        <message>
            <source>The allowed domains do not include the current server hostname (%1).</source>
            <translation>允許的域不包含當前伺服器主機名稱(%1)。</translation>
        </message>
        <message>
            <source>The server does not expose its custom HTTP headers.</source>
            <translation>伺服器不顯示其自定義 HTTP 標題。</translation>
        </message>
        <message>
            <source>Enter a valid HTTP header name and value separated by a colon on each line.</source>
            <translation>輸入一個有效的 HTTP 標題名稱和值,分為每個行中的一個列。</translation>
        </message>
        <message>
            <source>The server does not expose its trusted proxy list.</source>
            <translation>伺服器不會顯示其可靠的proxy列表。</translation>
        </message>
        <message>
            <source>Enter valid proxy IP addresses or CIDR subnets separated by semicolons.</source>
            <translation>輸入有效的代理 IP 地址或 CIDR 子網,分為半分子。</translation>
        </message>
        <message>
            <source>Specify at least one trusted proxy IP address or subnet.</source>
            <translation>指定至少一個可靠的代理 IP 地址或子網。</translation>
        </message>
        <message>
            <source>Invalid connection settings</source>
            <translation>無效連線設定</translation>
        </message>
        <message>
            <source>Enter a valid bind IP or *, a username of at least three characters without a colon, a new password of at least six characters if changing it, and server certificate/key paths for HTTPS.</source>
            <translation>輸入有效的連線 IP 或 *,至少有三個字元的使用者名稱,沒有列,如果更改,至少有六個字元的新密碼,以及伺服器證書/關鍵路徑為 HTTPS。</translation>
        </message>
        <message>
            <source>Change server connection</source>
            <translation>更改伺服器連線</translation>
        </message>
        <message>
            <source>These WebUI security settings can interrupt access or affect other clients. Trust only proxies you control. A fresh login at %1 will verify continued access; the saved endpoint and credentials will not be changed. Ensure you have independent recovery access.%2

Continue?</source>
            <translation>這些 WebUI 安全設定可能會阻止訪問或影響其他客戶。 信任只會阻止您控制。 %1 將驗證持續訪問;儲存的終點和認證不會被更改。%2

繼續嗎?</translation>
        </message>
        <message>
            <source>This will change the selected server's WebUI settings and close Preferences after a verified reconnect. The new connection will use %1. Ensure this is the same server and that you have independent access to restore its settings if the change fails. The saved profile will not be changed until a fresh connection confirms the requested values.%2

Continue?</source>
            <translation>這將改變所選擇的伺服器 WebUI 設定和關閉 經過驗證重新連線後偏好. 新連線將使用 %1確保這是相同的伺服器,並且您有獨立的訪問,以恢復其設定,如果更改失敗,儲存的個人資料不會被更改,直到新連線確認所需值。%2

繼續嗎?</translation>
        </message>
        <message>
            <source>

HTTP transmits login credentials without TLS protection.</source>
            <translation>

HTTP 無 TLS 保護傳輸登入認證。</translation>
        </message>
        <message>
            <source>Verify server login</source>
            <translation>檢視Login伺服器</translation>
        </message>
        <message>
            <source>Enter the password for the new connection (blank only if authentication is bypassed):</source>
            <translation>輸入新連線的密碼(僅在身份驗證過時白色):</translation>
        </message>
        <message>
            <source>Password required</source>
            <translation>需要密碼</translation>
        </message>
        <message>
            <source>Enter the password for the new connection.</source>
            <translation>輸入新連線的密碼。</translation>
        </message>
        <message>
            <source>Verify new WebUI certificate</source>
            <translation>檢視新 WebUI 證書</translation>
        </message>
        <message>
            <source>Verify this certificate independently before sending credentials to the changed endpoint.</source>
            <translation>在向更改的終點傳送認證之前,獨立檢查此證書。</translation>
        </message>
        <message>
            <source>Endpoint: %1
SHA-256: %2
%3</source>
            <translation>終點:%1
SHA-256: %2
%3</translation>
        </message>
        <message>
            <source>Cannot verify connection change</source>
            <translation>無法驗證連線變更</translation>
        </message>
        <message>
            <source>%1

The saved profile is unchanged. The server may already have applied some changes. Use independent server access or File → Reconnect to recover; do not assume the old settings were restored.</source>
            <translation>%1

儲存的個人資料是不可改變的. 伺服器可能已經實施了一些更改. 使用獨立的伺服器訪問或檔案 → 重新連線恢復; 不要假設舊設定已恢復。</translation>
        </message>
        <message>
            <source>Tray required</source>
            <translation>Tray 需要</translation>
        </message>
        <message>
            <source>A hidden startup window requires an enabled, available system tray. Choose Normal or Minimized instead.</source>
            <translation>一個隱藏的啟動視窗需要啟用,可用的系統跟蹤,選擇正常或最小。</translation>
        </message>
        <message>
            <source>Cannot save Remote Paths</source>
            <translation>無法儲存遙遠的路徑</translation>
        </message>
        <message>
            <source>Could not change autostart</source>
            <translation>不能改變開車</translation>
        </message>
        <message>
            <source>-1 (unlimited)</source>
            <translation>-1（無限制）</translation>
        </message>
        <message>
            <source>.torrent file size limit</source>
            <translation>.torrent 檔案大小限制</translation>
        </message>
        <message>
            <source>0 (disabled)</source>
            <translation>0（停用）</translation>
        </message>
        <message>
            <source>0 (permanent lease)</source>
            <translation>0（永久租約）</translation>
        </message>
        <message>
            <source>0 (system default)</source>
            <translation>0（系統預設值）</translation>
        </message>
        <message>
            <source>All addresses</source>
            <translation>所有位置</translation>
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
            <translation>合併讀取與寫入</translation>
        </message>
        <message>
            <source> %</source>
            <translation> %</translation>
        </message>
        <message>
            <source>uTP-TCP mixed mode algorithm</source>
            <translation>UTP-TCP 混合模式演算法</translation>
        </message>
        <message>
            <source>Allow multiple connections from the same IP address</source>
            <translation>允許從同一個 IP 位置而來的多重連線</translation>
        </message>
        <message>
            <source>Allow multiple connections from the same Peer ID</source>
            <translation>允許來自同一個 Peer ID 的多個連線</translation>
        </message>
        <message>
            <source>Allow outgoing connections when seeding</source>
            <translation>做種時允許連出連線</translation>
        </message>
        <message>
            <source>Always announce to all tiers</source>
            <translation>總是發佈到所有追蹤者群組</translation>
        </message>
        <message>
            <source>Always announce to all trackers in a tier</source>
            <translation>總是發佈到同一追蹤者群組內所有的追蹤者</translation>
        </message>
        <message>
            <source>Anti-leech</source>
            <translation>反蝗族</translation>
        </message>
        <message>
            <source>Any interface</source>
            <translation>任何介面</translation>
        </message>
        <message>
            <source>Asynchronous I/O threads</source>
            <translation>異步 I/O 執行緒</translation>
        </message>
        <message>
            <source>Attach "Add new torrent" dialog to main window</source>
            <translation>將「新增 torrent」對話方塊附加到主視窗</translation>
        </message>
        <message>
            <source>Bdecode depth limit</source>
            <translation>Bdecode 深度限制</translation>
        </message>
        <message>
            <source>Bdecode token limit</source>
            <translation>Bdecode 權杖限制</translation>
        </message>
        <message>
            <source>Below normal</source>
            <translation>低於一般</translation>
        </message>
        <message>
            <source>BitTorrent session shutdown timeout [-1: unlimited]</source>
            <translation>BitTorrent 工作階段關閉逾時 [-1：無限制]</translation>
        </message>
        <message>
            <source>Confirm removal of all tags</source>
            <translation>確認移除所有標籤</translation>
        </message>
        <message>
            <source>Confirm removal of tracker from all torrents</source>
            <translation>確認從所有 torrent 中移除 tracker</translation>
        </message>
        <message>
            <source>Confirm torrent recheck</source>
            <translation>Torrent 重新檢查確認</translation>
        </message>
        <message>
            <source>Customize application instance name</source>
            <translation>自訂應用程式實體名稱</translation>
        </message>
        <message>
            <source>Dark</source>
            <translation>深色</translation>
        </message>
        <message>
            <source>Default</source>
            <translation>預設</translation>
        </message>
        <message>
            <source>Delete files permanently</source>
            <translation>永久刪除檔案</translation>
        </message>
        <message>
            <source>DHT bootstrap nodes</source>
            <translation>DHT 自舉節點</translation>
        </message>
        <message>
            <source>Differentiated Services Code Point (DSCP) for connections to peers</source>
            <translation>對等連線的區分服務代碼點 (DSCP)</translation>
        </message>
        <message>
            <source>Disable OS cache</source>
            <translation>停用作業系統快取</translation>
        </message>
        <message>
            <source>Disallow connection to peers on privileged ports</source>
            <translation>不允許連線到在特權連接埠上的 peer</translation>
        </message>
        <message>
            <source>Disk cache</source>
            <translation>磁碟快取</translation>
        </message>
        <message>
            <source>Disk cache expiry interval</source>
            <translation>磁碟快取到期區間</translation>
        </message>
        <message>
            <source>Disk IO read mode</source>
            <translation>磁碟 IO 讀取模式</translation>
        </message>
        <message>
            <source>Disk IO type (requires restart)</source>
            <translation>磁碟 IO 類型（需要重新啟動）：</translation>
        </message>
        <message>
            <source>Disk IO write mode</source>
            <translation>磁碟 IO 寫入模式</translation>
        </message>
        <message>
            <source>Disk queue size</source>
            <translation>磁碟佇列大小</translation>
        </message>
        <message>
            <source>Display notifications</source>
            <translation>顯示通知</translation>
        </message>
        <message>
            <source>Display notifications for added torrents</source>
            <translation>顯示已加入 torrent 的通知</translation>
        </message>
        <message>
            <source>Download tracker's favicon</source>
            <translation>下載追蹤者的 favicon</translation>
        </message>
        <message>
            <source>Embedded tracker port</source>
            <translation>嵌入追蹤者埠</translation>
        </message>
        <message>
            <source>Enable embedded tracker</source>
            <translation>啟用嵌入追蹤者</translation>
        </message>
        <message>
            <source>Enable icons in menus</source>
            <translation>在選單中啟用圖示</translation>
        </message>
        <message>
            <source>Enable Mark-of-the-Web (MOTW) for downloaded files</source>
            <translation>啟用已下載檔案的 Mark-of-the-Web (MOTW)</translation>
        </message>
        <message>
            <source>Enable OS cache</source>
            <translation>啟用作業系統快取</translation>
        </message>
        <message>
            <source>Enable port forwarding for embedded tracker</source>
            <translation>為嵌入的追蹤器啟用通訊埠轉送</translation>
        </message>
        <message>
            <source>Enable speed graphs</source>
            <translation>啟用速率圖</translation>
        </message>
        <message>
            <source>Fastest upload</source>
            <translation>上傳最快</translation>
        </message>
        <message>
            <source>Fastresume files</source>
            <translation>快速復原檔案</translation>
        </message>
        <message>
            <source>File pool size</source>
            <translation>檔案叢集大小</translation>
        </message>
        <message>
            <source>Fixed slots</source>
            <translation>固定通道</translation>
        </message>
        <message>
            <source>Hashing threads</source>
            <translation>雜湊執行緒</translation>
        </message>
        <message>
            <source>I2P inbound length</source>
            <translation>I2P 傳入長度</translation>
        </message>
        <message>
            <source>I2P inbound length variance</source>
            <translation>I2P 傳入長度偏差</translation>
        </message>
        <message>
            <source>I2P inbound quantity</source>
            <translation>I2P 傳入量</translation>
        </message>
        <message>
            <source>I2P outbound length</source>
            <translation>I2P 傳出長度</translation>
        </message>
        <message>
            <source>I2P outbound length variance</source>
            <translation>I2P 傳出長度偏差</translation>
        </message>
        <message>
            <source>I2P outbound quantity</source>
            <translation>I2P 傳出量</translation>
        </message>
        <message>
            <source>Ignore SSL errors</source>
            <translation>忽略 SSL 錯誤</translation>
        </message>
        <message>
            <source>Internal hostname resolver cache expiry interval</source>
            <translation>內部主機名稱解析器快取過期間隔</translation>
        </message>
        <message>
            <source>IP address reported to trackers (requires restart)</source>
            <translation>向追蹤器回報的 IP 位置（需要重新啟動）</translation>
        </message>
        <message>
            <source>libtorrent Section</source>
            <translation>libtorrent 小節</translation>
        </message>
        <message>
            <source>Light</source>
            <translation>淺色</translation>
        </message>
        <message>
            <source>Low</source>
            <translation>低</translation>
        </message>
        <message>
            <source>Max concurrent HTTP announces</source>
            <translation>最大並行 HTTP 宣佈</translation>
        </message>
        <message>
            <source>Maximum outstanding block requests from a peer</source>
            <translation>來自 peer 的最大未處理區塊請求</translation>
        </message>
        <message>
            <source>Maximum outstanding requests to a single peer</source>
            <translation>對單個 peer 的最多未完成請求</translation>
        </message>
        <message>
            <source>Medium</source>
            <translation>中等</translation>
        </message>
        <message>
            <source>Memory mapped files</source>
            <translation>記憶體對映檔案</translation>
        </message>
        <message>
            <source>Move files to trash (if possible)</source>
            <translation>移動檔案到回收桶（若可能）</translation>
        </message>
        <message>
            <source>Network interface</source>
            <translation>網路介面</translation>
        </message>
        <message>
            <source>Notification timeout [0: infinite, -1: system default]</source>
            <translation>通知逾時 [0：無限大，-1：系統預設值]</translation>
        </message>
        <message>
            <source>Open</source>
            <translation>開啟</translation>
        </message>
        <message>
            <source>Open documentation</source>
            <translation>開啟文件</translation>
        </message>
        <message>
            <source>Optional IP address to bind to</source>
            <translation>可選擇繫結的 IP 位址</translation>
        </message>
        <message>
            <source>Outgoing connections per second</source>
            <translation>每秒對外連線數</translation>
        </message>
        <message>
            <source>Outgoing ports (Max) [0: disabled]</source>
            <translation>連出埠（最大）[0：停用]</translation>
        </message>
        <message>
            <source>Outgoing ports (Min) [0: disabled]</source>
            <translation>連出埠（最小）[0：停用]</translation>
        </message>
        <message>
            <source>Outstanding memory when checking torrents</source>
            <translation>檢查 torrent 時的未完成記憶</translation>
        </message>
        <message>
            <source>Peer proportional (throttles TCP)</source>
            <translation>下載者比例 (TCP 節流)</translation>
        </message>
        <message>
            <source>Peer turnover disconnect interval</source>
            <translation>Peer 流動斷線間隔</translation>
        </message>
        <message>
            <source>Peer turnover disconnect percentage</source>
            <translation>Peer 流動斷線百分比</translation>
        </message>
        <message>
            <source>Peer turnover threshold percentage</source>
            <translation>Peer 流動閾值百分比</translation>
        </message>
        <message>
            <source>Physical memory (RAM) usage limit</source>
            <translation>實體記憶體 (RAM) 使用率限制</translation>
        </message>
        <message>
            <source>Port reported to trackers (requires restart) [0: listening port]</source>
            <translation>回報給 tracker 的連接埠（需要重新啟動）[0：監聽埠]</translation>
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
            <translation>偏好 TCP</translation>
        </message>
        <message>
            <source>Process memory priority</source>
            <translation>處理程序記憶體優先程度</translation>
        </message>
        <message>
            <source>Python executable path (may require restart)</source>
            <translation>Python 可執行檔路徑（可能需要重新啟動）</translation>
        </message>
        <message>
            <source>qBittorrent Section</source>
            <translation>qBittorrent 小節</translation>
        </message>
        <message>
            <source>Reannounce to all trackers when IP or port changed</source>
            <translation>當 IP 或連接埠變更時通知所有追蹤者</translation>
        </message>
        <message>
            <source>Recheck torrents on completion</source>
            <translation>完成後重新檢查 torrent</translation>
        </message>
        <message>
            <source>Refresh interval</source>
            <translation>重新整理間隔</translation>
        </message>
        <message>
            <source>Rename</source>
            <translation>重新命名</translation>
        </message>
        <message>
            <source>Resolve peer countries</source>
            <translation>解析 peer 國家</translation>
        </message>
        <message>
            <source>Resolve peer host names</source>
            <translation>解析下載者的主機名</translation>
        </message>
        <message>
            <source>Resume data storage type (requires restart)</source>
            <translation>復原資料儲存類型（需要重新啟動）</translation>
        </message>
        <message>
            <source>Round-robin</source>
            <translation>循環</translation>
        </message>
        <message>
            <source>Save path history length</source>
            <translation>儲存路徑歷史長度</translation>
        </message>
        <message>
            <source>Save resume data interval [0: disabled]</source>
            <translation>儲存復原資料區間 [0：停用]</translation>
        </message>
        <message>
            <source>Save statistics interval [0: disabled]</source>
            <translation>儲存統計資料間隔 [0：停用]</translation>
        </message>
        <message>
            <source>Send buffer low watermark</source>
            <translation>傳送緩衝低浮水印</translation>
        </message>
        <message>
            <source>Send buffer watermark</source>
            <translation>傳送緩衝浮水印</translation>
        </message>
        <message>
            <source>Send buffer watermark factor</source>
            <translation>傳送緩衝浮水印因子</translation>
        </message>
        <message>
            <source>Send upload piece suggestions</source>
            <translation>傳送上傳分塊建議</translation>
        </message>
        <message>
            <source>Server-side request forgery (SSRF) mitigation</source>
            <translation>伺服器端請求偽造 (SSRF) 緩解</translation>
        </message>
        <message>
            <source>Setting</source>
            <translation>設定</translation>
        </message>
        <message>
            <source>Simple pread/pwrite</source>
            <translation>簡易預先讀取/預先寫入</translation>
        </message>
        <message>
            <source>Socket backlog size</source>
            <translation>Socket 紀錄檔大小</translation>
        </message>
        <message>
            <source>Socket receive buffer size [0: system default]</source>
            <translation>插座接收緩衝大小 [0：系統預設值]</translation>
        </message>
        <message>
            <source>Socket send buffer size [0: system default]</source>
            <translation>插座傳送緩衝大小 [0：系統預設值]</translation>
        </message>
        <message>
            <source>SQLite database (experimental)</source>
            <translation>SQLite 資料庫（實驗性）</translation>
        </message>
        <message>
            <source>Start BitTorrent session in paused state</source>
            <translation>以暫停狀態啟動 BitTorrent 工作階段</translation>
        </message>
        <message>
            <source>Stop tracker timeout [0: disabled]</source>
            <translation>停止追蹤器逾時 [0：停用]</translation>
        </message>
        <message>
            <source>STUN server for WebTorrent NAT traversal</source>
            <translation>用來 WebTorrent NAT 穿透的 STUN 伺服器</translation>
        </message>
        <message>
            <source>Support internationalized domain name (IDN)</source>
            <translation>支援國際化域名 (IDN)</translation>
        </message>
        <message>
            <source>System</source>
            <translation>系統</translation>
        </message>
        <message>
            <source>Torrent content removing mode</source>
            <translation>Torrent 內容移除模式</translation>
        </message>
        <message>
            <source>Unavailable</source>
            <translation>無法使用</translation>
        </message>
        <message>
            <source>Upload choking algorithm</source>
            <translation>是否上傳演算法</translation>
        </message>
        <message>
            <source>Upload rate based</source>
            <translation>上傳速率基於</translation>
        </message>
        <message>
            <source>Upload slots behavior</source>
            <translation>上傳通道行為</translation>
        </message>
        <message>
            <source>UPnP lease duration [0: permanent lease]</source>
            <translation>UPnP 租約期限 [0：永久租約]</translation>
        </message>
        <message>
            <source>Use piece extent affinity</source>
            <translation>使用片段範圍關聯</translation>
        </message>
        <message>
            <source>Validate HTTPS tracker certificates</source>
            <translation>驗證 HTTPS 追蹤器憑證</translation>
        </message>
        <message>
            <source>Value</source>
            <translation>值</translation>
        </message>
        <message>
            <source>Very low</source>
            <translation>非常低</translation>
        </message>
        <message>
            <source>Watched Folder</source>
            <translation>監視資料夾</translation>
        </message>
        <message>
            <source>Write-through</source>
            <translation>連續寫入</translation>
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
            <translation>規則變更即時適用於此伺服器。</translation>
        </message>
        <message>
            <source>New subscription...</source>
            <translation>新訂閱…</translation>
        </message>
        <message>
            <source>New folder...</source>
            <translation>新資料夾…</translation>
        </message>
        <message>
            <source>Edit URL...</source>
            <translation>編輯 URL...</translation>
        </message>
        <message>
            <source>Refresh interval...</source>
            <translation>冷卻間隔...</translation>
        </message>
        <message>
            <source>Rename / move...</source>
            <translation>改名 / 移動</translation>
        </message>
        <message>
            <source>Remove</source>
            <translation>移除</translation>
        </message>
        <message>
            <source>Refresh</source>
            <translation>清新</translation>
        </message>
        <message>
            <source>RSS Downloader...</source>
            <translation>RSS 下載器…</translation>
        </message>
        <message>
            <source>Subscriptions</source>
            <translation>訂閱</translation>
        </message>
        <message>
            <source>Status</source>
            <translation>狀態</translation>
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
            <translation>Mark Feed(s) 閱讀</translation>
        </message>
        <message>
            <source>Mark article read</source>
            <translation>馬克文章閱讀</translation>
        </message>
        <message>
            <source>Download torrent...</source>
            <translation>下載Torrent</translation>
        </message>
        <message>
            <source>RSS reader</source>
            <translation>RSS 閱讀器</translation>
        </message>
        <message>
            <source>New rule...</source>
            <translation>新規則......</translation>
        </message>
        <message>
            <source>Edit rule...</source>
            <translation>編輯規則...</translation>
        </message>
        <message>
            <source>Rename...</source>
            <translation>改名...</translation>
        </message>
        <message>
            <source>Duplicate rule...</source>
            <translation>雙重規則......</translation>
        </message>
        <message>
            <source>Import rules...</source>
            <translation>進口規則...</translation>
        </message>
        <message>
            <source>Export rules...</source>
            <translation>出口規則...</translation>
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
            <translation>啟用: %1
必須包含: %2
必須不包含: %3
片段過濾器: %4
標籤: %5</translation>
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
            <translation>自動下載規則</translation>
        </message>
        <message>
            <source>Reload</source>
            <translation>重新充電</translation>
        </message>
        <message>
            <source>Server disconnected. Reopen RSS after reconnecting.</source>
            <translation>連線後重新開啟 RSS。</translation>
        </message>
        <message>
            <source>RSS request failed or could not be confirmed. Reload from the server.</source>
            <translation>RSS 要求失敗或無法確認。請從伺服器重新載入。</translation>
        </message>
        <message>
            <source>Reading server RSS data...</source>
            <translation>閱讀伺服器 RSS 資料...</translation>
        </message>
        <message>
            <source>All feeds</source>
            <translation>所有食物</translation>
        </message>
        <message>
            <source>Error</source>
            <translation>錯誤</translation>
        </message>
        <message>
            <source>Loading</source>
            <translation>充電</translation>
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
            <translation>開啟原創文章</translation>
        </message>
        <message>
            <source>Sending RSS change to server...</source>
            <translation>傳送 RSS 轉換到伺服器</translation>
        </message>
        <message>
            <source>New RSS folder</source>
            <translation>新 RSS 資料夾</translation>
        </message>
        <message>
            <source>New RSS subscription</source>
            <translation>新 RSS 訂閱</translation>
        </message>
        <message>
            <source>Folder name:</source>
            <translation>資料夾名稱：</translation>
        </message>
        <message>
            <source>Subscription name:</source>
            <translation>訂閱名稱:</translation>
        </message>
        <message>
            <source>URL:</source>
            <translation>URL：</translation>
        </message>
        <message>
            <source>Invalid subscription</source>
            <translation>無效訂閱</translation>
        </message>
        <message>
            <source>Enter a name without backslashes and, for a feed, a valid HTTP or HTTPS URL.</source>
            <translation>輸入一個名稱沒有背景漏洞,並在 feed 中輸入一個有效的 HTTP 或 HTTPS URL。</translation>
        </message>
        <message>
            <source>Edit feed URL</source>
            <translation>編輯 feed URL</translation>
        </message>
        <message>
            <source>Feed URL:</source>
            <translation>點選 URL:</translation>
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
            <translation>食用新鮮間隔</translation>
        </message>
        <message>
            <source>Use global interval</source>
            <translation>使用全球間隔</translation>
        </message>
        <message>
            <source>Refresh interval (seconds):</source>
            <translation>冷卻間隔(秒):</translation>
        </message>
        <message>
            <source>Rename or move subscription</source>
            <translation>改名或移動訂閱</translation>
        </message>
        <message>
            <source>Destination path (backslash separates folders):</source>
            <translation>目的地路徑(backslash 分開資料夾):</translation>
        </message>
        <message>
            <source>Remove RSS subscription</source>
            <translation>刪除 RSS 訂閱</translation>
        </message>
        <message>
            <source>Remove the selected subscription or folder and its articles from this server? Existing torrents will not be removed.</source>
            <translation>從此伺服器中刪除所選擇的訂閱或資料夾及其文章? 現有 torrents 不會被刪除。</translation>
        </message>
        <message>
            <source>Download RSS torrent</source>
            <translation>首頁 〉外文書 〉西洋文學 〉RSS torrent</translation>
        </message>
        <message>
            <source>Add this article's torrent to the selected server using its default torrent settings?</source>
            <translation>使用預設的 torrent 設定將本文的 torrent 新增到所選擇的伺服器?</translation>
        </message>
        <message>
            <source>New RSS rule</source>
            <translation>新 RSS 規則</translation>
        </message>
        <message>
            <source>Rule name:</source>
            <translation>規則名稱:</translation>
        </message>
        <message>
            <source>RSS rule</source>
            <translation>RSS 規則</translation>
        </message>
        <message>
            <source>A rule with that name already exists.</source>
            <translation>這個名字的規則已經存在了。</translation>
        </message>
        <message>
            <source>RSS rule — %1</source>
            <translation>RSS 規則 — %1</translation>
        </message>
        <message>
            <source>Enabled</source>
            <translation>已啟用</translation>
        </message>
        <message>
            <source>Use regular expressions</source>
            <translation>使用正規表示式</translation>
        </message>
        <message>
            <source>Must contain</source>
            <translation>必須包含</translation>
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
            <translation>智慧節目過濾器</translation>
        </message>
        <message>
            <source>Ignore subsequent matches for days</source>
            <translation>忽略後續比賽幾天</translation>
        </message>
        <message>
            <source>Rule priority is unavailable on this server.</source>
            <translation>優先規則不適用於此伺服器。</translation>
        </message>
        <message>
            <source>Priority</source>
            <translation>優先程度</translation>
        </message>
        <message>
            <source>Unavailable feed %1</source>
            <translation>可用的食物 %1</translation>
        </message>
        <message>
            <source>Affected feeds</source>
            <translation>受影響的食物</translation>
        </message>
        <message>
            <source>Torrent options...</source>
            <translation>多倫多選項...</translation>
        </message>
        <message>
            <source>Unchanged torrent options and match history are preserved.</source>
            <translation>未改變的託倫特選項和比賽歷史被保留。</translation>
        </message>
        <message>
            <source>Invalid rule</source>
            <translation>殘疾規則</translation>
        </message>
        <message>
            <source>Check the regular expressions.</source>
            <translation>檢查常規表示式。</translation>
        </message>
        <message>
            <source>Enable RSS rule</source>
            <translation>啟用 RSS 規則</translation>
        </message>
        <message>
            <source>This rule may automatically add matching torrents on the server. Save it?</source>
            <translation>此規則可能在伺服器上自動新增符合的種子。是否儲存？</translation>
        </message>
        <message>
            <source>RSS rule torrent options</source>
            <translation>RSS 規則 torrent 選項</translation>
        </message>
        <message>
            <source>Server default</source>
            <translation>伺服器預設設定</translation>
        </message>
        <message>
            <source>Category:</source>
            <translation>分類：</translation>
        </message>
        <message>
            <source>Remote save path:</source>
            <translation>遠端儲存路徑:</translation>
        </message>
        <message>
            <source>Start torrent:</source>
            <translation>啟動 torrent：</translation>
        </message>
        <message>
            <source>Content layout:</source>
            <translation>內容佈局：</translation>
        </message>
        <message>
            <source>Original</source>
            <translation>原始</translation>
        </message>
        <message>
            <source>Create subfolder</source>
            <translation>建立子資料夾</translation>
        </message>
        <message>
            <source>Do not create subfolder</source>
            <translation>不要建立欄位</translation>
        </message>
        <message>
            <source>Create subfolder:</source>
            <translation>建立下資料夾:</translation>
        </message>
        <message>
            <source>Torrent management mode:</source>
            <translation>託倫特管理模式:</translation>
        </message>
        <message>
            <source>Manual</source>
            <translation>手動</translation>
        </message>
        <message>
            <source>Automatic</source>
            <translation>自動</translation>
        </message>
        <message>
            <source>Use incomplete path:</source>
            <translation>使用不完整的路徑:</translation>
        </message>
        <message>
            <source>Remote incomplete path:</source>
            <translation>遙遠不完整的路徑:</translation>
        </message>
        <message>
            <source>Add to top of queue:</source>
            <translation>新增至佇列頂部：</translation>
        </message>
        <message>
            <source>Stop condition:</source>
            <translation>停止條件：</translation>
        </message>
        <message>
            <source>None</source>
            <translation>無</translation>
        </message>
        <message>
            <source>Metadata received</source>
            <translation>收到的詮釋資料</translation>
        </message>
        <message>
            <source>Files checked</source>
            <translation>已檢查的檔案</translation>
        </message>
        <message>
            <source>Seed mode:</source>
            <translation>種子模式:</translation>
        </message>
        <message>
            <source>Tags (comma separated):</source>
            <translation>標籤(如分開):</translation>
        </message>
        <message>
            <source>Rules changed on the server. Review the updated list and retry.</source>
            <translation>在伺服器上改變了規則. 檢視更新列表和退出。</translation>
        </message>
        <message>
            <source>Rename RSS rule</source>
            <translation>名稱 RSS 規則</translation>
        </message>
        <message>
            <source>New name:</source>
            <translation>新名稱：</translation>
        </message>
        <message>
            <source>That name already exists.</source>
            <translation>這個名字已經存在了。</translation>
        </message>
        <message>
            <source>Duplicate RSS rule</source>
            <translation>重複 RSS 規則</translation>
        </message>
        <message>
            <source>New rule name:</source>
            <translation>新規則名稱:</translation>
        </message>
        <message>
            <source> (copy)</source>
            <translation> (影印件)</translation>
        </message>
        <message>
            <source>Export RSS rules</source>
            <translation>匯出 RSS 規則</translation>
        </message>
        <message>
            <source>JSON rules (*.json)</source>
            <translation>JSON 規則(JSON)</translation>
        </message>
        <message>
            <source>Could not save the rules file.</source>
            <translation>無法儲存規則檔案。</translation>
        </message>
        <message>
            <source>RSS rules exported. Keep the file private; it may contain feed credentials.</source>
            <translation>RSS 規則出口. 保持檔案隱私; 它可能包含 feed 認證。</translation>
        </message>
        <message>
            <source>Import RSS rules</source>
            <translation>匯入 RSS 規則</translation>
        </message>
        <message>
            <source>RSS rules</source>
            <translation>RSS 規則</translation>
        </message>
        <message>
            <source>Cannot read the rules file or it exceeds 32 MiB.</source>
            <translation>無法閱讀規則檔案或超過 32 MiB。</translation>
        </message>
        <message>
            <source>Select a valid nonempty qBittorrent JSON rules file.</source>
            <translation>選擇一個有效的無空 qBittorrent JSON 規則檔案。</translation>
        </message>
        <message>
            <source>Import %1 rules to this server? Existing rules with the same name may be replaced. Enabled rules may automatically add matching torrents.</source>
            <translation>是否匯入 %1 條規則至此伺服器？現有同名規則可能被取代。已啟用的規則可能自動新增符合的種子。</translation>
        </message>
        <message>
            <source>Remove RSS rule</source>
            <translation>取消 RSS 規則</translation>
        </message>
        <message>
            <source>Remove this automatic downloading rule from the server?</source>
            <translation>從伺服器中刪除此自動下載規則嗎?</translation>
        </message>
        <message>
            <source>No matching articles.</source>
            <translation>沒有匹配的文章。</translation>
        </message>
    </context>
    <context>
        <name>RemoteSession</name>
        <message>
            <source>TLS certificate is missing, expired or not yet valid.</source>
            <translation>TLS 憑證遺失、已過期或尚未生效。</translation>
        </message>
        <message>
            <source>TLS certificate rejected: a verification error cannot be overridden.</source>
            <translation>TLS 憑證遭拒絕：無法略過驗證錯誤。</translation>
        </message>
        <message>
            <source>Legacy certificate without Subject Alternative Names; the server IP matches its Common Name. Regenerating with an IP SAN is recommended.</source>
            <translation>舊版憑證沒有主體別名 (SAN)，伺服器 IP 與其通用名稱 (CN) 相符。建議重新產生包含 IP SAN 的憑證。</translation>
        </message>
        <message>
            <source>Certificate identity mismatch: the certificate does not identify the requested server address.</source>
            <translation>證書身份錯誤:證書不確定所要求的伺服器地址。</translation>
        </message>
        <message>
            <source>Certificate trust declined or the certificate changed.</source>
            <translation>證書信任下降或證書變更。</translation>
        </message>
        <message>
            <source>TLS certificate is invalid or expired.</source>
            <translation>TLS 憑證無效或已過期。</translation>
        </message>
        <message>
            <source>Certificate identity mismatch: the certificate does not identify the requested server IP address.</source>
            <translation>證書身份不匹配:證書不識別所要求的伺服器 IP 地址。</translation>
        </message>
        <message>
            <source>The server certificate changed and was not trusted.</source>
            <translation>伺服器證書改變,並未被信任。</translation>
        </message>
        <message>
            <source>This connection is already active.</source>
            <translation>這個連線已經活躍了。</translation>
        </message>
        <message>
            <source>The server URL is invalid.</source>
            <translation>伺服器URL是無效的。</translation>
        </message>
        <message>
            <source>Login failed. Check your username and password.</source>
            <translation>登入失敗。請檢查使用者名稱和密碼。</translation>
        </message>
        <message>
            <source>The server redirected the API request. Redirects are blocked.</source>
            <translation>伺服器重新引導了 API 請求. 重新引導被阻止。</translation>
        </message>
        <message>
            <source>Server synchronization denied (HTTP 403). The session may have expired or access was revoked. Reconnect to continue.</source>
            <translation>伺服器同步遭拒絕 (HTTP 403)。工作階段可能已過期，或存取權限已被撤銷。請重新連線以繼續。</translation>
        </message>
        <message>
            <source>Access denied (HTTP 403). Permission or session validity could not be confirmed.</source>
            <translation>拒絕訪問(HTTP 403) 許可或會議有效性無法確認。</translation>
        </message>
        <message>
            <source>Access denied (HTTP 403). Check server access restrictions or an authentication IP ban.</source>
            <translation>存取遭拒（HTTP 403）。請檢查伺服器存取限制，或是否因身分驗證而封鎖了 IP 位址。</translation>
        </message>
        <message>
            <source>Server synchronization rejected (HTTP 401). The session is no longer authorized. Reconnect to continue.</source>
            <translation>伺服器同步遭拒絕 (HTTP 401)。工作階段已不再獲得授權。請重新連線以繼續。</translation>
        </message>
        <message>
            <source>Authentication was rejected (HTTP 401).</source>
            <translation>確認已被拒絕(HTTP 401)。</translation>
        </message>
        <message>
            <source>The server could not find the requested resource (HTTP 404).</source>
            <translation>伺服器無法找到所需的資源(HTTP 404)。</translation>
        </message>
        <message>
            <source>The server reported an internal error (HTTP %1).</source>
            <translation>伺服器報告了內部錯誤(HTTP %1)。</translation>
        </message>
        <message>
            <source>The server rejected the request (HTTP %1).</source>
            <translation>伺服器拒絕了請求(HTTP %1)。</translation>
        </message>
        <message>
            <source>%1 %2</source>
            <translation>%1 %2</translation>
        </message>
        <message>
            <source>TLS certificate validation failed. The certificate was not trusted.</source>
            <translation>TLS 憑證驗證失敗。該憑證未獲信任。</translation>
        </message>
        <message>
            <source>Cannot reach the server: %1</source>
            <translation>無法訪問伺服器:%1</translation>
        </message>
        <message>
            <source>Unexpected HTTP response: %1</source>
            <translation>意外 HTTP 回覆: %1</translation>
        </message>
        <message>
            <source>The server returned an empty qBittorrent version.</source>
            <translation>伺服器返回了一個空的 qBittorrent 版本。</translation>
        </message>
        <message>
            <source>The server returned an empty Web API version.</source>
            <translation>伺服器返回了一個空白的 Web API 版本。</translation>
        </message>
        <message>
            <source>Incompatible Web API generation %1 on qBittorrent %2. This client requires Web API v2; use a server with a v2 Web API.</source>
            <translation>不相容的 Web API 生成 %1 在 qBittorrent %2此客戶端需要 Web API v2;使用具有 v2 Web API 的伺服器。</translation>
        </message>
        <message>
            <source>Invalid /sync/maindata JSON: %1</source>
            <translation>無效 /sync/maindata JSON: %1</translation>
        </message>
        <message>
            <source>Invalid category name in /sync/maindata response.</source>
            <translation>Invalid category name in /sync/maindata 答案。</translation>
        </message>
        <message>
            <source>Invalid categories in /sync/maindata response.</source>
            <translation>在 /sync/maindata 回覆中的殘疾類別。</translation>
        </message>
        <message>
            <source>Invalid or incomplete /sync/maindata response.</source>
            <translation>無效或不完整的 /sync/maindata 答案。</translation>
        </message>
        <message>
            <source>Server is not connected.</source>
            <translation>伺服器不連線。</translation>
        </message>
        <message>
            <source>Change session pause state</source>
            <translation>會議休息狀態變更</translation>
        </message>
        <message>
            <source>Pause session</source>
            <translation>休息會議</translation>
        </message>
        <message>
            <source>Resume session</source>
            <translation>回覆會議</translation>
        </message>
        <message>
            <source>Read alternative speed mode</source>
            <translation>閱讀替代速度模式</translation>
        </message>
        <message>
            <source>Invalid alternative speed mode returned by the server.</source>
            <translation>錯誤的替代速度模式由伺服器返回。</translation>
        </message>
        <message>
            <source>Set alternative speed mode</source>
            <translation>設定替代速度模式</translation>
        </message>
        <message>
            <source>A speed mode change is already being verified.</source>
            <translation>速度模式的變化已經被驗證了。</translation>
        </message>
        <message>
            <source>%1 Check the synchronized speed mode before trying again.</source>
            <translation>%1 檢查同步速度模式,然後再試一次。</translation>
        </message>
        <message>
            <source>The server did not retain the requested speed mode.</source>
            <translation>伺服器沒有保留所要求的速度模式。</translation>
        </message>
        <message>
            <source>The selected server is not connected.</source>
            <translation>選擇的伺服器不連線。</translation>
        </message>
        <message>
            <source>Read server preferences</source>
            <translation>閱讀伺服器偏好</translation>
        </message>
        <message>
            <source>Enter one valid magnet, HTTP or HTTPS link.</source>
            <translation>請輸入一個有效的磁力連結、HTTP 或 HTTPS 連結。</translation>
        </message>
        <message>
            <source>Retrieve torrent metadata</source>
            <translation>取得種子中繼資料</translation>
        </message>
        <message>
            <source>Server-side torrent metadata parsing is unavailable, or the file exceeds the size limit.</source>
            <translation>伺服器端種子中繼資料解析無法使用，或檔案超過大小限制。</translation>
        </message>
        <message>
            <source>Parse torrent metadata</source>
            <translation>解析種子中繼資料</translation>
        </message>
        <message>
            <source>Rotate server API key</source>
            <translation>更新伺服器 API 金鑰</translation>
        </message>
        <message>
            <source>Delete server API key</source>
            <translation>刪除伺服器 API 金鑰</translation>
        </message>
        <message>
            <source>Read server build information</source>
            <translation>讀取伺服器建置資訊</translation>
        </message>
        <message>
            <source>Read server process information</source>
            <translation>讀取伺服器程序資訊</translation>
        </message>
        <message>
            <source>Read remote execution log</source>
            <translation>閱讀遠端執行日誌</translation>
        </message>
        <message>
            <source>Tracker status is not available.</source>
            <translation>無法取得 Tracker 狀態。</translation>
        </message>
        <message>
            <source>Read tracker health</source>
            <translation>讀取 Tracker 運作狀態</translation>
        </message>
        <message>
            <source>The selected server or directory is unavailable.</source>
            <translation>選擇的伺服器或目錄不適用。</translation>
        </message>
        <message>
            <source>Read remote directory</source>
            <translation>閱讀遠端目錄</translation>
        </message>
        <message>
            <source>Path-specific free space is unavailable.</source>
            <translation>無法取得此路徑的可用磁碟空間。</translation>
        </message>
        <message>
            <source>Read available remote disk space</source>
            <translation>閱讀可用的遠端磁碟空間</translation>
        </message>
        <message>
            <source>Available disk space is unknown.</source>
            <translation>可用的磁碟空間不明。</translation>
        </message>
        <message>
            <source>Read remote download cookies</source>
            <translation>閱讀遠端下載Cookies</translation>
        </message>
        <message>
            <source>This cookie list cannot be replaced without risking a change to non-ASCII cookie bytes.</source>
            <translation>此 Cookie 列表不能被取代,而不會冒險對非 ASCII Cookie 位元進行更改。</translation>
        </message>
        <message>
            <source>Update remote download cookies</source>
            <translation>更新遠端下載 Cookie</translation>
        </message>
        <message>
            <source>Read remote network interfaces</source>
            <translation>閱讀遠端網路介面</translation>
        </message>
        <message>
            <source>Read remote interface addresses</source>
            <translation>閱讀遠端介面地址</translation>
        </message>
        <message>
            <source>This server incorrectly copies the comment into the source field. Use identical values for both, or upgrade qBittorrent.</source>
            <translation>此伺服器錯誤地將評論複製到源欄位. 使用相同的值為兩者,或升級 qBittorrent。</translation>
        </message>
        <message>
            <source>Create torrent on server</source>
            <translation>在伺服器上建立Torrent</translation>
        </message>
        <message>
            <source>Read torrent creation status</source>
            <translation>閱讀Torrent建立狀態</translation>
        </message>
        <message>
            <source>Invalid preview infohash.</source>
            <translation>預覽的 infohash 無效。</translation>
        </message>
        <message>
            <source>Retrieve torrent metadata before saving.</source>
            <translation>請先取得種子中繼資料，再儲存。</translation>
        </message>
        <message>
            <source>Save retrieved torrent metadata</source>
            <translation>儲存已取得的種子中繼資料</translation>
        </message>
        <message>
            <source>The returned torrent metadata is invalid or does not match the preview.</source>
            <translation>傳回的種子中繼資料無效或與預覽不符。</translation>
        </message>
        <message>
            <source>The torrent creation task is unavailable.</source>
            <translation>託倫特建立任務不適用。</translation>
        </message>
        <message>
            <source>Retrieve created torrent</source>
            <translation>取得已建立的種子</translation>
        </message>
        <message>
            <source>No torrent creation task was selected.</source>
            <translation>沒有Torrent建立任務被選中。</translation>
        </message>
        <message>
            <source>Remove torrent creation task</source>
            <translation>刪除 torrent 建立任務</translation>
        </message>
        <message>
            <source>RSS request is unavailable.</source>
            <translation>RSS 請求不適用。</translation>
        </message>
        <message>
            <source>Read RSS data</source>
            <translation>閱讀 RSS 資料</translation>
        </message>
        <message>
            <source>Unsupported RSS operation.</source>
            <translation>不支援 RSS 操作。</translation>
        </message>
        <message>
            <source>Update RSS</source>
            <translation>更新 RSS</translation>
        </message>
        <message>
            <source>RSS rule export is unavailable.</source>
            <translation>無法匯出 RSS 規則。</translation>
        </message>
        <message>
            <source>Export RSS rules</source>
            <translation>匯出 RSS 規則</translation>
        </message>
        <message>
            <source>Invalid RSS rules returned by the server.</source>
            <translation>伺服器傳回了無效的 RSS 規則。</translation>
        </message>
        <message>
            <source>Invalid RSS rule returned by the server.</source>
            <translation>伺服器傳回了無效的 RSS 規則。</translation>
        </message>
        <message>
            <source>RSS rule import is unavailable, or the file exceeds the size limit.</source>
            <translation>無法匯入 RSS 規則，或檔案超過大小限制。</translation>
        </message>
        <message>
            <source>Select a nonempty qBittorrent JSON rules file.</source>
            <translation>請選取一個非空的 qBittorrent JSON 規則檔案。</translation>
        </message>
        <message>
            <source>Invalid RSS rule definition.</source>
            <translation>無效 RSS 規則定義。</translation>
        </message>
        <message>
            <source>Import RSS rules</source>
            <translation>匯入 RSS 規則</translation>
        </message>
        <message>
            <source>This server supports only pause and remove for global share limits.</source>
            <translation>此伺服器僅支援在達到全域分享限制時暫停或移除種子。</translation>
        </message>
        <message>
            <source>Update server preferences</source>
            <translation>更新伺服器偏好</translation>
        </message>
        <message>
            <source>Use canonical RSS preference names; no preferences were changed.</source>
            <translation>使用可用 RSS 偏好名稱; 沒有更改的偏好。</translation>
        </message>
        <message>
            <source>Invalid historical preference value. No preferences were changed.</source>
            <translation>未有效的歷史偏好值. 沒有更改偏好值。</translation>
        </message>
        <message>
            <source>Cannot preserve historical server preferences. No preferences were changed.</source>
            <translation>無法儲存歷史伺服器偏好. 沒有更改偏好。</translation>
        </message>
        <message>
            <source>Send test email</source>
            <translation>傳送測試電子郵件</translation>
        </message>
        <message>
            <source>This qBittorrent version may still download and add a torrent despite returning Fails. Check the synchronized torrent list and allow time for the download before retrying.</source>
            <translation>此版本的 qBittorrent 即使傳回「Fails」，仍可能下載並新增種子。請檢查已同步的種子清單，等待下載完成後再重試。</translation>
        </message>
        <message>
            <source>No new torrents were accepted. An existing torrent may still have received metadata or trackers.</source>
            <translation>未接受任何新種子，但現有種子仍可能已收到中繼資料或 Tracker。</translation>
        </message>
        <message>
            <source>Unexpected torrent addition response. Check the synchronized torrent list before retrying.</source>
            <translation>新增種子時收到非預期的回應。請先檢查已同步的種子清單，再重試。</translation>
        </message>
        <message>
            <source>Partially accepted: %1 accepted, %2 failed, %3 pending. Check the torrent list before retrying.</source>
            <translation>部分接受：已接受 %1 個，失敗 %2 個，待處理 %3 個。重試前請檢查種子清單。</translation>
        </message>
        <message>
            <source>The server returned an invalid or oversized torrent file.</source>
            <translation>伺服器傳回的種子檔案無效或過大。</translation>
        </message>
        <message>
            <source>Invalid or oversized torrent file returned by the server.</source>
            <translation>伺服器傳回的種子檔案無效或過大。</translation>
        </message>
        <message>
            <source>Invalid list returned by the server.</source>
            <translation>伺服器傳回無效的清單。</translation>
        </message>
        <message>
            <source>Invalid torrent metadata response.</source>
            <translation>無效的託倫特資料響應。</translation>
        </message>
        <message>
            <source>Invalid build information returned by the server.</source>
            <translation>伺服器傳回無效的建置資訊。</translation>
        </message>
        <message>
            <source>Invalid process information returned by the server.</source>
            <translation>伺服器傳回無效的程序資訊。</translation>
        </message>
        <message>
            <source>Invalid RSS data returned by the server.</source>
            <translation>錯誤 RSS 由伺服器返回的資料。</translation>
        </message>
        <message>
            <source>Invalid torrent creation response returned by the server.</source>
            <translation>無效的託倫特建立回覆由伺服器返回。</translation>
        </message>
        <message>
            <source>Invalid peer-addition response returned by the server.</source>
            <translation>由伺服器返回的無效 peer-addition 響應。</translation>
        </message>
        <message>
            <source>Invalid API key response returned by the server.</source>
            <translation>錯誤的 API 關鍵回覆由伺服器返回。</translation>
        </message>
        <message>
            <source>Invalid preferences returned by the server.</source>
            <translation>由伺服器返回的無效偏好。</translation>
        </message>
        <message>
            <source>Unexpected torrent-details response.</source>
            <translation>意外的Torrent細節回應。</translation>
        </message>
        <message>
            <source>Invalid or missing file indexes.</source>
            <translation>檔案索引無效或遺失。</translation>
        </message>
        <message>
            <source>Unexpected peer synchronization response.</source>
            <translation>意外的同步反應。</translation>
        </message>
        <message>
            <source>The server rejected the request.</source>
            <translation>伺服器拒絕了請求。</translation>
        </message>
        <message>
            <source>No new torrents were accepted (HTTP 409). An existing torrent may still have received metadata or trackers.</source>
            <translation>未被接受新的託倫特(HTTP 409) 現有託倫特可能仍然收到代資料或跟蹤器。</translation>
        </message>
        <message>
            <source>Invalid torrent metadata (HTTP 415). Earlier items may already have been submitted.</source>
            <translation>種子中繼資料無效（HTTP 415）。先前的項目可能已提交。</translation>
        </message>
        <message>
            <source>Invalid torrent addition parameters (HTTP 400). Earlier items may already have been submitted.</source>
            <translation>新增種子的參數無效（HTTP 400）。先前的項目可能已提交。</translation>
        </message>
        <message>
            <source>Set file priorities</source>
            <translation>設定檔案優先順序</translation>
        </message>
        <message>
            <source>Invalid hash, file IDs or priority.</source>
            <translation>無效的Hash、檔案ID或優先事項。</translation>
        </message>
        <message>
            <source>Invalid file index.</source>
            <translation>不合格的檔案索引。</translation>
        </message>
        <message>
            <source>Refresh the selected torrent's file list first.</source>
            <translation>請先重新整理所選種子的檔案清單。</translation>
        </message>
        <message>
            <source>The selected file index is no longer available.</source>
            <translation>已選擇的檔案指數不再可用。</translation>
        </message>
        <message>
            <source>The server's file-priority contract is unknown.</source>
            <translation>伺服器的檔案優先順序規則未知。</translation>
        </message>
        <message>
            <source>Torrent action</source>
            <translation>託倫特行動</translation>
        </message>
        <message>
            <source>No torrents selected.</source>
            <translation>沒有選擇的託倫特。</translation>
        </message>
        <message>
            <source>Invalid torrent hash.</source>
            <translation>無效的Torrent Hash。</translation>
        </message>
        <message>
            <source>Start torrents</source>
            <translation>啟動 torrent</translation>
        </message>
        <message>
            <source>Stop torrents</source>
            <translation>停止 torrent</translation>
        </message>
        <message>
            <source>Force start torrents</source>
            <translation>強制開始 torrent</translation>
        </message>
        <message>
            <source>Force recheck torrents</source>
            <translation>強制重新檢查種子</translation>
        </message>
        <message>
            <source>Force reannounce torrents</source>
            <translation>強制向 Tracker 重新回報</translation>
        </message>
        <message>
            <source>Remove torrents</source>
            <translation>移除 torrents</translation>
        </message>
        <message>
            <source>Increase queue priority</source>
            <translation>提高佇列優先順序</translation>
        </message>
        <message>
            <source>Decrease queue priority</source>
            <translation>降低佇列優先順序</translation>
        </message>
        <message>
            <source>Move to top of queue</source>
            <translation>移至佇列頂端</translation>
        </message>
        <message>
            <source>Move to bottom of queue</source>
            <translation>移至佇列底端</translation>
        </message>
        <message>
            <source>Set torrent location</source>
            <translation>設定 torrent 位置</translation>
        </message>
        <message>
            <source>Select valid torrents and a non-root absolute folder on the remote server.</source>
            <translation>請選擇有效的種子以及遠端伺服器上使用絕對路徑且不是根目錄的資料夾。</translation>
        </message>
        <message>
            <source>This qBittorrent version silently ignores nonexistent remote directories. Verify the updated save path; the server does not confirm the move.</source>
            <translation>此版本的 qBittorrent 會在不發出警告的情況下忽略不存在的遠端目錄。請確認更新後的儲存路徑；伺服器不會確認移動操作。</translation>
        </message>
        <message>
            <source>Set torrent category</source>
            <translation>設定 torrent 類別</translation>
        </message>
        <message>
            <source>Invalid torrent selection or category.</source>
            <translation>無效的託倫特選擇或類別。</translation>
        </message>
        <message>
            <source>This server cannot safely preserve leading or trailing spaces in category names.</source>
            <translation>此伺服器無法可靠保留分類名稱開頭或結尾的空格。</translation>
        </message>
        <message>
            <source>Create torrent category</source>
            <translation>建立 torrent 類別</translation>
        </message>
        <message>
            <source>Invalid torrent selection.</source>
            <translation>無效的託倫特選擇</translation>
        </message>
        <message>
            <source>Save torrent category</source>
            <translation>儲存種子分類</translation>
        </message>
        <message>
            <source>Invalid category name or torrent selection.</source>
            <translation>類別名稱或 Torrent 選取項目無效。</translation>
        </message>
        <message>
            <source>Edit torrent category</source>
            <translation>編輯種子分類</translation>
        </message>
        <message>
            <source>This server replaces category paths. Both current path settings must be supplied to preserve them.</source>
            <translation>此伺服器會取代類別路徑。若要保留現有路徑，必須同時提供目前的兩項路徑設定。</translation>
        </message>
        <message>
            <source>Remove categories</source>
            <translation>刪除類別</translation>
        </message>
        <message>
            <source>Manage tags</source>
            <translation>管理標籤</translation>
        </message>
        <message>
            <source>Invalid tag names.</source>
            <translation>標籤名稱無效。</translation>
        </message>
        <message>
            <source>Add tags</source>
            <translation>新增標籤</translation>
        </message>
        <message>
            <source>Remove tags</source>
            <translation>刪除標籤</translation>
        </message>
        <message>
            <source>Change torrent tags</source>
            <translation>變更 Torrent 標籤</translation>
        </message>
        <message>
            <source>Invalid selection or tag names.</source>
            <translation>選取項目或標籤名稱無效。</translation>
        </message>
        <message>
            <source>Add torrent tags</source>
            <translation>為 Torrent 新增標籤</translation>
        </message>
        <message>
            <source>Remove torrent tags</source>
            <translation>移除 Torrent 標籤</translation>
        </message>
        <message>
            <source>Create torrent tags</source>
            <translation>建立 Torrent 標籤</translation>
        </message>
        <message>
            <source>Automatic Torrent Management</source>
            <translation>自動託倫特管理</translation>
        </message>
        <message>
            <source>%1 [received %2 of %3 bytes; elapsed %4 s; average %5 bytes/s]</source>
            <translation>%1 [已接收 %2/%3 位元組；經過 %4 秒；平均 %5 位元組/秒]</translation>
        </message>
        <message>
            <source>Remote file retrieval is not available on this connection.</source>
            <translation>此連線不支援遠端檔案擷取。</translation>
        </message>
        <message>
            <source>Invalid remote file identity or size.</source>
            <translation>遠端檔案的識別資訊或大小無效。</translation>
        </message>
        <message>
            <source>Destination is unavailable or already reserved, or replacement was not authorized.</source>
            <translation>目的地無法使用或已被保留，或未獲授權取代。</translation>
        </message>
        <message>
            <source>Cannot create a temporary destination file.</source>
            <translation>無法建立臨時目的地檔案。</translation>
        </message>
        <message>
            <source>Unexpected file size or local write failure.</source>
            <translation>意外的檔案大小或本地寫作故障。</translation>
        </message>
        <message>
            <source>File retrieval failed (HTTP %1, network error %2): %3</source>
            <translation>檔案擷取失敗（HTTP %1，網路錯誤 %2）：%3</translation>
        </message>
        <message>
            <source>The received file size does not match the server's file listing.</source>
            <translation>收到的檔案大小不符合伺服器的檔案列表。</translation>
        </message>
        <message>
            <source>Cannot publish the downloaded file safely.</source>
            <translation>無法將下載的檔案安全地儲存至目的地。</translation>
        </message>
        <message>
            <source>File retrieval cancelled.</source>
            <translation>已取消擷取檔案。</translation>
        </message>
        <message>
            <source>Export .torrent</source>
            <translation>匯出 .torrent</translation>
        </message>
        <message>
            <source>Server is disconnected or torrent hash is invalid.</source>
            <translation>伺服器未連線或 Torrent 雜湊值無效。</translation>
        </message>
        <message>
            <source>Rename torrent folder</source>
            <translation>重新命名 Torrent 資料夾</translation>
        </message>
        <message>
            <source>Rename torrent file</source>
            <translation>重新命名 Torrent 檔案</translation>
        </message>
        <message>
            <source>Invalid torrent or content path.</source>
            <translation>Torrent 或內容路徑無效。</translation>
        </message>
        <message>
            <source>Invalid file path.</source>
            <translation>檔案路徑無效。</translation>
        </message>
        <message>
            <source>This server only supports renaming one known file within its original directory.</source>
            <translation>此伺服器僅支援在其原始目錄中重定義一個已知檔案。</translation>
        </message>
        <message>
            <source>Set torrent save path</source>
            <translation>設定 Torrent 儲存路徑</translation>
        </message>
        <message>
            <source>Invalid torrent or server path.</source>
            <translation>Torrent 或伺服器路徑無效。</translation>
        </message>
        <message>
            <source>Set incomplete torrent path</source>
            <translation>設定 Torrent 未完成下載路徑</translation>
        </message>
        <message>
            <source>Set torrent speed limit</source>
            <translation>設定 Torrent 速度限制</translation>
        </message>
        <message>
            <source>Invalid selection or speed.</source>
            <translation>選取項目或速度無效。</translation>
        </message>
        <message>
            <source>Set torrent share limits</source>
            <translation>設定 Torrent 分享限制</translation>
        </message>
        <message>
            <source>The server's share limit contract is unknown, or required configured settings are missing or invalid.</source>
            <translation>伺服器的分享限制規則未知，或缺少必要的設定，或設定無效。</translation>
        </message>
        <message>
            <source>Super seeding mode</source>
            <translation>超級種子模式</translation>
        </message>
        <message>
            <source>Torrent download mode</source>
            <translation>Torrent 下載模式</translation>
        </message>
        <message>
            <source>Download in sequential order</source>
            <translation>依順序下載</translation>
        </message>
        <message>
            <source>Download first and last pieces first</source>
            <translation>先下載第一和最後一塊</translation>
        </message>
        <message>
            <source>Add peers</source>
            <translation>新增對等節點</translation>
        </message>
        <message>
            <source>Peer addition requires a selected non-private torrent and valid IP:port addresses.</source>
            <translation>新增 Peer 需要選取一個非私有 Torrent，並提供有效的 IP:連接埠 位址。</translation>
        </message>
        <message>
            <source>The server did not return valid peer-addition results.</source>
            <translation>伺服器未傳回有效的 Peer 新增結果。</translation>
        </message>
        <message>
            <source>Peers added: %1; failed: %2.</source>
            <translation>已新增 Peer：%1；失敗：%2。</translation>
        </message>
        <message>
            <source>Ban peers</source>
            <translation>封鎖對等節點</translation>
        </message>
        <message>
            <source>Invalid peer selection.</source>
            <translation>選取的對等節點無效。</translation>
        </message>
        <message>
            <source>Peer ban accepted by the server.</source>
            <translation>伺服器已接受封鎖 Peer 的請求。</translation>
        </message>
        <message>
            <source>Change web seeds</source>
            <translation>變更 Web 種子</translation>
        </message>
        <message>
            <source>Invalid torrent selection or web seed URL.</source>
            <translation>選取的 Torrent 或 Web 種子 URL 無效。</translation>
        </message>
        <message>
            <source>Edit torrent comment</source>
            <translation>編輯 Torrent 註解</translation>
        </message>
        <message>
            <source>Comment editing is unavailable or the torrent selection is invalid.</source>
            <translation>無法編輯註解，或選取的 Torrent 無效。</translation>
        </message>
        <message>
            <source>Rename torrent</source>
            <translation>名稱:Torrent</translation>
        </message>
        <message>
            <source>A valid torrent hash and nonempty name are required.</source>
            <translation>需要有效的 Torrent 雜湊值及非空白名稱。</translation>
        </message>
        <message>
            <source>The selected server cannot confirm support for the requested addition option: %1.</source>
            <translation>選擇的伺服器無法確認對所需的新增選項的支援: %1。</translation>
        </message>
        <message>
            <source>Choose Manual or Automatic Torrent Management before requesting destination overrides.</source>
            <translation>在要求覆寫目的地路徑之前，請先選擇手動或自動 Torrent 管理模式。</translation>
        </message>
        <message>
            <source>Incomplete-download path</source>
            <translation>未完成下載的儲存路徑</translation>
        </message>
        <message>
            <source>Add to top of queue</source>
            <translation>新增至佇列頂部</translation>
        </message>
        <message>
            <source>Stop condition</source>
            <translation>停止條件</translation>
        </message>
        <message>
            <source>Add stopped</source>
            <translation>以停止狀態新增</translation>
        </message>
        <message>
            <source>Seed mode</source>
            <translation>種子模式</translation>
        </message>
        <message>
            <source>Force subfolder</source>
            <translation>強制建立子資料夾</translation>
        </message>
        <message>
            <source>No subfolder</source>
            <translation>不建立子資料夾</translation>
        </message>
        <message>
            <source>Add torrent links</source>
            <translation>增加 torrent 連結</translation>
        </message>
        <message>
            <source>Use valid magnet, HTTP or HTTPS URLs.</source>
            <translation>使用有效磁鐵,HTTP或HTTPS URL。</translation>
        </message>
        <message>
            <source>No torrent URLs supplied.</source>
            <translation>沒有提供的 torrent URL。</translation>
        </message>
        <message>
            <source>File priorities require one supported link with retrieved metadata and valid priorities.</source>
            <translation>設定檔案優先順序需要一個已擷取中繼資料的受支援連結，以及有效的優先順序。</translation>
        </message>
        <message>
            <source>Merge torrent trackers</source>
            <translation>合併 Torrent Tracker</translation>
        </message>
        <message>
            <source>Invalid torrent hash or tracker list.</source>
            <translation>Torrent 雜湊值或 Tracker 清單無效。</translation>
        </message>
        <message>
            <source>Invalid tracker URL.</source>
            <translation>錯誤的Tracker URL。</translation>
        </message>
        <message>
            <source>Edit torrent tracker</source>
            <translation>編輯 Torrent 的 Tracker</translation>
        </message>
        <message>
            <source>Invalid hash or tracker URL.</source>
            <translation>雜湊值或 Tracker URL 無效。</translation>
        </message>
        <message>
            <source>Change trackers</source>
            <translation>變更 Tracker</translation>
        </message>
        <message>
            <source>Invalid torrent selection or tracker list.</source>
            <translation>選取的 Torrent 或 Tracker 清單無效。</translation>
        </message>
        <message>
            <source>Adding additional trackers to private or unknown torrents is blocked.</source>
            <translation>禁止向私有種子或私有狀態未知的種子新增額外的 Tracker。</translation>
        </message>
        <message>
            <source>This tracker is already in the list.</source>
            <translation>這個跟蹤器已經在列表中。</translation>
        </message>
        <message>
            <source>The tracker selection changed.</source>
            <translation>跟蹤器的選擇改變了。</translation>
        </message>
        <message>
            <source>Invalid or duplicate replacement tracker.</source>
            <translation>替換用的 Tracker 無效或重複。</translation>
        </message>
        <message>
            <source>Invalid tracker action.</source>
            <translation>Tracker 操作無效。</translation>
        </message>
        <message>
            <source>Change tracker tiers</source>
            <translation>變更 Tracker 層級</translation>
        </message>
        <message>
            <source>Tracker tier editing is unavailable or the selection is invalid.</source>
            <translation>無法編輯 Tracker 層級，或選取項目無效。</translation>
        </message>
        <message>
            <source>Invalid tracker URL or tier.</source>
            <translation>Tracker URL 或層級無效。</translation>
        </message>
        <message>
            <source>%1 tracker edit(s) failed. The server's current tiers will be refreshed.</source>
            <translation>%1 項 Tracker 編輯失敗。將重新整理伺服器目前的 Tracker 層級。</translation>
        </message>
        <message>
            <source>Remove torrent trackers</source>
            <translation>刪除Torrent Tracker</translation>
        </message>
        <message>
            <source>Invalid torrent or tracker list.</source>
            <translation>Torrent 或 Tracker 清單無效。</translation>
        </message>
        <message>
            <source>Replace torrent trackers</source>
            <translation>替換Torrent Tracker</translation>
        </message>
        <message>
            <source>Invalid torrent hash or tracker URL. No trackers were modified.</source>
            <translation>Torrent 雜湊或 Tracker URL 無效。未修改任何 Tracker。</translation>
        </message>
        <message>
            <source>Adding additional trackers to private torrents is blocked. Use the server's Web UI if necessary.</source>
            <translation>將額外的跟蹤器新增到私人 torrents 被阻止 使用伺服器的 Web UI 如果需要。</translation>
        </message>
        <message>
            <source>This server cannot preserve tracker tier groups during replacement.</source>
            <translation>此伺服器在取代 Tracker 時無法保留層級群組。</translation>
        </message>
        <message>
            <source>Restore original torrent trackers</source>
            <translation>恢復原始Torrent Tracker</translation>
        </message>
        <message>
            <source>Replace private torrent tracker</source>
            <translation>替換私人 Torrent 的 Tracker</translation>
        </message>
        <message>
            <source>Restore original private tracker</source>
            <translation>還原原始私人 Tracker</translation>
        </message>
        <message>
            <source>Add torrent file</source>
            <translation>新增 torrent 檔案</translation>
        </message>
        <message>
            <source>Add %1 torrent files</source>
            <translation>新增 %1 torrent 檔案</translation>
        </message>
        <message>
            <source>File priorities require one server-parsed torrent with a matching full infohash.</source>
            <translation>設定檔案優先順序需要一個由伺服器解析且完整 infohash 相符的 Torrent。</translation>
        </message>
        <message>
            <source>Select between 1 and 256 torrent files.</source>
            <translation>選擇 1 到 256 個 torrent 檔案。</translation>
        </message>
        <message>
            <source>Torrent metadata must be nonempty, at most 32 MiB each and 128 MiB total.</source>
            <translation>Torrent 中繼資料不得為空，每個最多 32 MiB，總計最多 128 MiB。</translation>
        </message>
        <message>
            <source>Server disconnected.</source>
            <translation>伺服器連線已中斷。</translation>
        </message>
        <message>
            <source>Tags</source>
            <translation>標籤</translation>
        </message>
    </context>
    <context>
        <name>RemoteSpeedLimitsDialog</name>
        <message>
            <source>The selected server is disconnected.</source>
            <translation>所選伺服器未連線。</translation>
        </message>
        <message>
            <source>The server did not supply a usable %1 rate limit.</source>
            <translation>伺服器未提供可用的 %1 速率限制。</translation>
        </message>
        <message>
            <source>Unavailable</source>
            <translation>無法使用</translation>
        </message>
        <message>
            <source>Current server limit: %1 B/s. Editing uses whole KiB/s.</source>
            <translation>目前的伺服器限制: %1 B/s. 編輯使用全 KiB/s。</translation>
        </message>
        <message>
            <source>Cannot read remote speed limits</source>
            <translation>無法讀取伺服器的速度限制</translation>
        </message>
        <message>
            <source>Cannot change remote speed limits</source>
            <translation>不能改變遠端速度限制</translation>
        </message>
        <message>
            <source>The selected server is no longer connected.</source>
            <translation>選擇的伺服器不再連線。</translation>
        </message>
    </context>
    <context>
        <name>RemoteStatisticsDialog</name>
        <message>
            <source>All-time download:</source>
            <translation>累計下載量：</translation>
        </message>
        <message>
            <source>All-time share ratio:</source>
            <translation>累計分享率：</translation>
        </message>
        <message>
            <source>All-time upload:</source>
            <translation>累計上傳量：</translation>
        </message>
        <message>
            <source>Average time in queue:</source>
            <translation>在佇列的平均時間：</translation>
        </message>
        <message>
            <source>Cache statistics</source>
            <translation>快取的統計資料</translation>
        </message>
        <message>
            <source>Connected peers:</source>
            <translation>已連線的對等節點：</translation>
        </message>
        <message>
            <source>Performance statistics</source>
            <translation>效能統計</translation>
        </message>
        <message>
            <source>Queued I/O jobs:</source>
            <translation>佇列的 I/O 任務：</translation>
        </message>
        <message>
            <source>Queued tracker announces:</source>
            <translation>佇列中等待傳送的 Tracker 通告：</translation>
        </message>
        <message>
            <source>Server information</source>
            <translation>伺服器資訊</translation>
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
            <translation>啟動時間：</translation>
        </message>
        <message>
            <source>Server launch time, displayed in the desktop's local time zone.</source>
            <translation>伺服器啟動時間，以桌面電腦的本機時區顯示。</translation>
        </message>
        <message>
            <source>Estimated uptime:</source>
            <translation>預估運作時間：</translation>
        </message>
        <message>
            <source>Calculated from the server launch timestamp and the desktop clock; clock differences may affect this estimate.</source>
            <translation>根據伺服器啟動時間戳記與桌面電腦的時鐘計算；時鐘的差異可能影響此估計值。</translation>
        </message>
        <message>
            <source>Read cache hits:</source>
            <translation>讀取快取命中：</translation>
        </message>
        <message>
            <source>Read cache overload:</source>
            <translation>讀取快取超載：</translation>
        </message>
        <message>
            <source>Request latency:</source>
            <translation>請求延遲：</translation>
        </message>
        <message>
            <source>Session waste:</source>
            <translation>本次工作階段丟棄的資料：</translation>
        </message>
        <message>
            <source>Statistics</source>
            <translation>統計資料</translation>
        </message>
        <message>
            <source>The time it takes from receiving a request from a peer until we're sending the response back on the socket</source>
            <translation>從收到對等節點的請求到透過通訊端傳送回應所需的時間</translation>
        </message>
        <message>
            <source>Total buffer size:</source>
            <translation>總緩衝大小：</translation>
        </message>
        <message>
            <source>Total queued size:</source>
            <translation>佇列資料總大小：</translation>
        </message>
        <message>
            <source>Tracker statistics</source>
            <translation>Tracker 統計資料</translation>
        </message>
        <message>
            <source>User statistics</source>
            <translation>使用者的統計資料</translation>
        </message>
        <message>
            <source>Write cache overload:</source>
            <translation>寫入快取超載：</translation>
        </message>
        <message>
            <source>Statistics — %1</source>
            <translation>統計資料 — %1</translation>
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
            <translation>管理 Torrent 內容</translation>
        </message>
        <message>
            <source>Could not retrieve the remote torrent's files: %1</source>
            <translation>無法擷取遠端 Torrent 的檔案：%1</translation>
        </message>
        <message>
            <source>Index</source>
            <translation>索引</translation>
        </message>
        <message>
            <source>Path</source>
            <translation>路徑</translation>
        </message>
        <message>
            <source>Rename error</source>
            <translation>重新命名錯誤</translation>
        </message>
        <message>
            <source>More than one file would use the same path.</source>
            <translation>多個檔案將使用相同的路徑。</translation>
        </message>
        <message>
            <source>Invalid torrent-relative file path: %1</source>
            <translation>相對於 Torrent 根目錄的檔案路徑無效：%1</translation>
        </message>
        <message>
            <source>Destination conflicts with an existing torrent file: %1</source>
            <translation>目標路徑與 Torrent 中現有的檔案衝突：%1</translation>
        </message>
        <message>
            <source>A file would also be used as a directory.</source>
            <translation>檔案也將被用作目錄。</translation>
        </message>
    </context>
    <context>
        <name>RemoteTorrentContentWidget</name>
        <message>
            <source>Do not download</source>
            <translation>不要下載</translation>
        </message>
        <message>
            <source>Download Priority</source>
            <translation>下載優先度</translation>
        </message>
        <message>
            <source>File priorities can be changed after adding the torrent in the Content tab. Pre-add changes are not supported for this source.</source>
            <translation>新增 Torrent 後，可以在「內容」分頁中變更檔案優先順序。此來源不支援在新增前變更。</translation>
        </message>
        <message>
            <source>Check files or folders to select them. Right-click to set download priority.</source>
            <translation>勾選檔案或資料夾以選取它們。按滑鼠右鍵可設定下載優先順序。</translation>
        </message>
        <message>
            <source>File priorities can be changed after adding the torrent in the Content tab.</source>
            <translation>新增 Torrent 後，可以在「內容」分頁中變更檔案優先順序。</translation>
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
            <translation>名稱</translation>
        </message>
        <message>
            <source>Normal</source>
            <translation>一般</translation>
        </message>
        <message>
            <source>Total Size</source>
            <translation>總大小</translation>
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
            <translation>[拖曳區]</translation>
        </message>
        <message>
            <source>Align to piece boundary for files larger than:</source>
            <translation>將大於下列大小的檔案對齊至分塊邊界：</translation>
        </message>
        <message>
            <source>Auto</source>
            <translation>自動</translation>
        </message>
        <message>
            <source>Calculate number of pieces:</source>
            <translation>計算分塊數：</translation>
        </message>
        <message>
            <source>Comments:</source>
            <translation>註解：</translation>
        </message>
        <message>
            <source>Create Torrent</source>
            <translation>製作 torrent</translation>
        </message>
        <message>
            <source>Disabled</source>
            <translation>已停用</translation>
        </message>
        <message>
            <source>Fields</source>
            <translation>資訊項</translation>
        </message>
        <message>
            <source>Hybrid</source>
            <translation>混合</translation>
        </message>
        <message>
            <source>If checked, filenames starting with a period punctuation mark `.` will not be added to the created torrent.</source>
            <translation>若勾選，名稱以半形句點 `.` 開頭的檔案將不會新增至建立的種子中。</translation>
        </message>
        <message>
            <source>Ignore dotfiles</source>
            <translation>忽略名稱以點開頭的檔案</translation>
        </message>
        <message>
            <source>Server that will seed the completed torrent</source>
            <translation>將為建立完成的 Torrent 做種的伺服器</translation>
        </message>
        <message>
            <source>Existing data on seeding server:</source>
            <translation>做種伺服器上的現有資料：</translation>
        </message>
        <message>
            <source>Absolute file or folder path</source>
            <translation>檔案或資料夾的絕對路徑</translation>
        </message>
        <message>
            <source>Ignore share ratio limits for this torrent</source>
            <translation>忽略此種子的分享率限制</translation>
        </message>
        <message>
            <source>Optimize alignment</source>
            <translation>最佳化對齊</translation>
        </message>
        <message>
            <source>Path:</source>
            <translation>路徑：</translation>
        </message>
        <message>
            <source>Piece size:</source>
            <translation>分塊大小：</translation>
        </message>
        <message>
            <source>Private torrent (Won't distribute on DHT network)</source>
            <translation>私有的 torrent（不會發佈到 DHT 網路）</translation>
        </message>
        <message>
            <source>Progress:</source>
            <translation>進度：</translation>
        </message>
        <message>
            <source>Select file</source>
            <translation>選擇檔案</translation>
        </message>
        <message>
            <source>Select file/folder to share</source>
            <translation>選擇要分享的檔案／資料夾</translation>
        </message>
        <message>
            <source>Select folder</source>
            <translation>選擇資料夾</translation>
        </message>
        <message>
            <source>Settings</source>
            <translation>設定</translation>
        </message>
        <message>
            <source>Source:</source>
            <translation>來源：</translation>
        </message>
        <message>
            <source>Start seeding immediately</source>
            <translation>立即開始做種</translation>
        </message>
        <message>
            <source>Torrent Creator</source>
            <translation>Torrent 製作器</translation>
        </message>
        <message>
            <source>Torrent format:</source>
            <translation>Torrent 格式：</translation>
        </message>
        <message>
            <source>Tracker URLs:</source>
            <translation>追蹤者 URL：</translation>
        </message>
        <message>
            <source>Web seed URLs:</source>
            <translation>網頁種子 URL：</translation>
        </message>
        <message>
            <source>You can separate tracker tiers / groups with an empty line.</source>
            <translation>您可以用一行空白來分隔追蹤器層級 / 群組。</translation>
        </message>
        <message>
            <source>Torrent saved locally. Seeding on %1 could not be confirmed: server disconnected.</source>
            <translation>種子已儲存至本機。無法確認在 %1 上做種：伺服器已中斷連線。</translation>
        </message>
        <message>
            <source>Torrent Creator — %1</source>
            <translation>託倫特建立器 - %1</translation>
        </message>
        <message>
            <source>Absolute path on the selected server</source>
            <translation>所選伺服器上的絕對路徑</translation>
        </message>
        <message>
            <source>Drop a locally mapped file or folder</source>
            <translation>將已建立本機路徑對應的檔案或資料夾拖放至此處</translation>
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
            <translation>將種子儲存至本機：</translation>
        </message>
        <message>
            <source>Choose a local .torrent filename</source>
            <translation>選擇本機 .torrent 檔名</translation>
        </message>
        <message>
            <source>Browse…</source>
            <translation>瀏覽...</translation>
        </message>
        <message>
            <source>Checking server torrent creation support…</source>
            <translation>正在檢查伺服器是否支援建立種子…</translation>
        </message>
        <message>
            <source>Cannot establish the server's torrent format capabilities.</source>
            <translation>無法判斷伺服器支援哪些種子格式。</translation>
        </message>
        <message>
            <source>Files will be hashed by the selected server.</source>
            <translation>所選伺服器將計算檔案的雜湊值。</translation>
        </message>
        <message>
            <source>Torrent creation API unavailable: %1</source>
            <translation>託倫特建立 API 不可用: %1</translation>
        </message>
        <message>
            <source>Cannot read server build information: %1</source>
            <translation>無法讀取伺服器的建置資訊：%1</translation>
        </message>
        <message>
            <source>Torrent saved locally. Adding it to %1…</source>
            <translation>種子已儲存至本機。正在新增至 %1…</translation>
        </message>
        <message>
            <source>Torrent saved locally. Seeding on %1 could not start: server disconnected.</source>
            <translation>種子已儲存至本機。無法在 %1 上開始做種：伺服器已中斷連線。</translation>
        </message>
        <message>
            <source>Torrent saved locally. Seeding on %1 was not started: the target file or folder name does not match the torrent.</source>
            <translation>種子已儲存至本機。未在 %1 上開始做種：目標檔案或資料夾名稱與種子不符。</translation>
        </message>
        <message>
            <source>Torrent saved locally. Immediate seeding was requested on %1.</source>
            <translation>種子已儲存至本機。已要求在 %1 上立即開始做種。</translation>
        </message>
        <message>
            <source>Torrent saved locally. Seeding on %1 could not be confirmed: %2</source>
            <translation>種子已儲存至本機。無法確認在 %1 上做種：%2</translation>
        </message>
        <message>
            <source>Save Torrent</source>
            <translation>儲存Torrent</translation>
        </message>
        <message>
            <source>Close</source>
            <translation>關閉</translation>
        </message>
        <message>
            <source>Retry Status</source>
            <translation>重新查詢狀態</translation>
        </message>
        <message>
            <source>Cancel Task</source>
            <translation>取消任務</translation>
        </message>
        <message>
            <source>The selected local path is not mapped to this server. Configure Remote Paths or type the server path.</source>
            <translation>所選本機路徑未對應至此伺服器。請設定遠端路徑或輸入伺服器路徑。</translation>
        </message>
        <message>
            <source>Folder</source>
            <translation>資料夾</translation>
        </message>
        <message>
            <source>File</source>
            <translation>檔案</translation>
        </message>
        <message>
            <source>Torrent files (*.torrent)</source>
            <translation>torrent 檔案 (*.torrent)</translation>
        </message>
        <message>
            <source>Save torrent locally</source>
            <translation>將種子儲存至本機</translation>
        </message>
        <message>
            <source>Enter an absolute path on the selected server.</source>
            <translation>在選擇的伺服器上輸入絕對路徑。</translation>
        </message>
        <message>
            <source>Enter valid tracker and web seed URLs, one per line.</source>
            <translation>請輸入有效的追蹤器及 Web Seed URL，每行一個。</translation>
        </message>
        <message>
            <source>Choose an absolute local output filename.</source>
            <translation>請選擇本機輸出檔案的絕對路徑。</translation>
        </message>
        <message>
            <source>The selected seeding server is not connected.</source>
            <translation>所選做種伺服器尚未連線。</translation>
        </message>
        <message>
            <source>Enter the absolute existing file or folder path on the seeding server, with the same name as the source.</source>
            <translation>請輸入做種伺服器上現有檔案或資料夾的絕對路徑，其名稱必須與來源相同。</translation>
        </message>
        <message>
            <source>Seed on another server</source>
            <translation>在另一台伺服器上做種</translation>
        </message>
        <message>
            <source>Start seeding on %1 using existing data at:
%2

Only torrent metadata will be sent. Confirm that this is the same data and is accessible to that server.</source>
            <translation>開始在 %1 上種植,使用現有資料:
%2

只有 torrent 資料將被髮送. 確認這是相同的資料,並可訪問該伺服器。</translation>
        </message>
        <message>
            <source>This server copies the comment into the source field. Use identical values for both, or upgrade qBittorrent.</source>
            <translation>此伺服器會將註解複製到來源欄位。請在兩個欄位中填入相同的值，或升級 qBittorrent。</translation>
        </message>
        <message>
            <source>Submitting creation task to server…</source>
            <translation>正在向伺服器提交建立種子的工作…</translation>
        </message>
        <message>
            <source>The server did not return a task ID. Check its Torrent Creator before resubmitting.</source>
            <translation>伺服器未傳回工作 ID。重新提交工作前請檢查伺服器上的種子製作工具。</translation>
        </message>
        <message>
            <source>Creation could not be confirmed: %1. Check the server before resubmitting.</source>
            <translation>無法確認種子是否已建立：%1。重新提交工作前請檢查伺服器。</translation>
        </message>
        <message>
            <source>Checking server creation task…</source>
            <translation>正在檢查伺服器上的種子建立工作…</translation>
        </message>
        <message>
            <source>Torrent created on the server. Retrieving metadata…</source>
            <translation>種子已在伺服器上建立。正在擷取中繼資料…</translation>
        </message>
        <message>
            <source>Server creation failed: %1</source>
            <translation>伺服器建立種子失敗：%1</translation>
        </message>
        <message>
            <source>Queued on server…</source>
            <translation>正在伺服器上的佇列中等候…</translation>
        </message>
        <message>
            <source>Hashing on server…</source>
            <translation>正在伺服器上計算雜湊值…</translation>
        </message>
        <message>
            <source>Unrecognized task status. Task ID: %1</source>
            <translation>無法識別的工作狀態。工作 ID：%1</translation>
        </message>
        <message>
            <source>Cannot read task status: %1. Task ID: %2</source>
            <translation>無法讀取工作狀態：%1。工作 ID：%2</translation>
        </message>
        <message>
            <source>Replace file?</source>
            <translation>取代檔案?</translation>
        </message>
        <message>
            <source>Replace the existing local torrent file?</source>
            <translation>取代現有託倫特檔案嗎?</translation>
        </message>
        <message>
            <source>Downloading torrent metadata…</source>
            <translation>下載Torrent Metadata</translation>
        </message>
        <message>
            <source>Invalid torrent metadata: %1. The server task was retained.</source>
            <translation>種子中繼資料無效：%1。伺服器上的工作已保留。</translation>
        </message>
        <message>
            <source>Cannot save local torrent: %1. Choose another file and retry.</source>
            <translation>無法將種子儲存至本機：%1。請選擇其他檔案並重試。</translation>
        </message>
        <message>
            <source>Cannot retrieve torrent: %1. Retry saving.</source>
            <translation>無法擷取種子：%1。請重試儲存。</translation>
        </message>
        <message>
            <source>Torrent saved locally. Removing completed task…</source>
            <translation>種子已儲存至本機。正在移除已完成的工作…</translation>
        </message>
        <message>
            <source>Removing server task…</source>
            <translation>刪除伺服器任務</translation>
        </message>
        <message>
            <source>Torrent saved locally. Immediate seeding was requested on the server.</source>
            <translation>種子已儲存至本機。已要求在伺服器上立即開始做種。</translation>
        </message>
        <message>
            <source>Torrent saved locally. Seeding was not requested.</source>
            <translation>種子已儲存至本機。未要求做種。</translation>
        </message>
        <message>
            <source>%1 Server task %2 could not be removed: %3</source>
            <translation>%1 無法移除伺服器工作 %2：%3</translation>
        </message>
        <message>
            <source>Torrent saved locally.</source>
            <translation>種子已儲存至本機。</translation>
        </message>
        <message>
            <source>Cancellation not confirmed.</source>
            <translation>取消未得到確認。</translation>
        </message>
        <message>
            <source>Remove torrent creation task</source>
            <translation>刪除 torrent 建立任務</translation>
        </message>
        <message>
            <source>Remove this server task? If creation already finished, its torrent may already have been added for seeding.</source>
            <translation>是否移除此伺服器工作？如果建立已完成，其種子可能已新增以供做種。</translation>
        </message>
        <message>
            <source>The server disconnected. Any submitted task may still be running; check the server before retrying.</source>
            <translation>伺服器已中斷連線。已提交的工作可能仍在執行；重試前請檢查伺服器。</translation>
        </message>
        <message>
            <source>%1 Server disconnected; task %2 may still exist. Check the server before resubmitting.</source>
            <translation>%1 伺服器已中斷連線；工作 %2 可能仍然存在。重新提交前請檢查伺服器。</translation>
        </message>
    </context>
    <context>
        <name>RemoteTorrentOptionsDialog</name>
        <message>
            <source>The server did not provide this setting for every selected torrent.</source>
            <translation>伺服器沒有為每個選擇的 torrent 提供此設定。</translation>
        </message>
        <message>
            <source>Path on the remote server</source>
            <translation>遠端伺服器的路徑</translation>
        </message>
        <message>
            <source>Incomplete-torrent path on the remote server</source>
            <translation>在遠端伺服器上不完整的旋轉路徑</translation>
        </message>
        <message>
            <source>No path mappings</source>
            <translation>沒有路線地圖</translation>
        </message>
        <message>
            <source>Enter a server path, or configure local NAS mappings in Preferences.</source>
            <translation>輸入伺服器路徑,或在偏好中設定本地 NAS 地圖。</translation>
        </message>
        <message>
            <source>Choose mapped local NAS directory</source>
            <translation>選擇已對應的本機 NAS 目錄</translation>
        </message>
        <message>
            <source>Unmapped directory</source>
            <translation>未編寫的目錄</translation>
        </message>
        <message>
            <source>The selected folder is not mapped to the remote server.</source>
            <translation>所選擇的資料夾不被匯入遠端伺服器。</translation>
        </message>
        <message>
            <source>The server did not provide the automatic management setting for every selected torrent.</source>
            <translation>伺服器沒有為每個選擇的託倫特提供自動管理設定。</translation>
        </message>
        <message>
            <source>Mixed categories</source>
            <translation>混合類別</translation>
        </message>
        <message>
            <source>The server did not provide a usable rate limit for every selected torrent.</source>
            <translation>伺服器沒有為每個選擇的託倫特提供可用的利率限制。</translation>
        </message>
        <message>
            <source>Current server limit: %1 B/s. Editing uses whole KiB/s.</source>
            <translation>目前的伺服器限制: %1 B/s. 編輯使用全 KiB/s。</translation>
        </message>
        <message>
            <source>Invalid remote location</source>
            <translation>遠端位置無效</translation>
        </message>
        <message>
            <source>Enter a valid absolute directory on the remote server.</source>
            <translation>在遠端伺服器上輸入有效的絕對目錄。</translation>
        </message>
        <message>
            <source>Unavailable</source>
            <translation>無法使用</translation>
        </message>
    </context>
    <context>
        <name>RemoteTorrentShareLimitsWidget</name>
        <message>
            <source>Default</source>
            <translation>預設</translation>
        </message>
        <message>
            <source>Unlimited</source>
            <translation>無限制</translation>
        </message>
        <message>
            <source>Set to</source>
            <translation>設定為</translation>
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
            <translation>移除 torrent</translation>
        </message>
        <message>
            <source>Remove torrent and its content</source>
            <translation>移除 torrent 與其內容</translation>
        </message>
        <message>
            <source>Enable super seeding for torrent</source>
            <translation>為 torrent 啟用超級做種</translation>
        </message>
        <message>
            <source>The server's share limit contract is unknown, or required settings are unavailable.</source>
            <translation>伺服器的股份限制合同不明,或者所需設定不可用。</translation>
        </message>
        <message>
            <source>Only share limits supported by this server can be edited.</source>
            <translation>只有由此伺服器支援的共享限制才能編輯。</translation>
        </message>
    </context>
    <context>
        <name>RemoteTrackerEntriesDialog</name>
        <message>
            <source>The remote server or torrent selection changed.</source>
            <translation>更改了遠端伺服器或託倫特選項。</translation>
        </message>
        <message>
            <source>Edit trackers</source>
            <translation>編輯追蹤者</translation>
        </message>
        <message>
            <source>Could not load every selected torrent's tracker list: %1</source>
            <translation>不能載入每個選擇的 torrent 的跟蹤列表: %1</translation>
        </message>
        <message>
            <source>Invalid tracker URL: %1</source>
            <translation>錯誤跟蹤器 URL: %1</translation>
        </message>
        <message>
            <source>Additional trackers blocked</source>
            <translation>額外的跟蹤器被阻止</translation>
        </message>
        <message>
            <source>For your safety, qBittorrent Remote does not allow adding additional trackers to private torrents. Doing so can expose the private swarm and affect ratio accounting.

You can still edit or remove existing trackers, or restore one tracker to a trackerless torrent.

If you know what you are doing and still want to add trackers, please use the server's qBittorrent Web UI.

No torrents were changed.</source>
            <translation>為了您的安全,qBittorrent Remote不允許將額外的跟蹤器新增到私人旋轉器中,這樣做可以暴露私人旋轉,並影響比例會計。

您仍然可以編輯或刪除現有跟蹤器,或者將一個跟蹤器恢復到無跟蹤器的旋轉器。

如果你知道你正在做什麼,並且仍然想新增跟蹤器,請使用伺服器的qBittorrent Web UI。

沒有變更的託倫特。</translation>
        </message>
    </context>
    <context>
        <name>ServerCapabilities</name>
        <message>
            <source>Editing categories on qBittorrent %1 can reset their share limits. Use the server's native interface or upgrade the server to 5.3 or later.</source>
            <translation>在 qBittorrent %1 中編輯分類可能會重設其分享限制。請使用伺服器原生介面，或將伺服器升級至 5.3 或更新版本。</translation>
        </message>
        <message>
            <source>This operation is not supported by qBittorrent %1.</source>
            <translation>此操作不受 qBittorrent %1 支援。</translation>
        </message>
        <message>
            <source>Compatibility is unknown for this operation on qBittorrent %1 (Web API %2).</source>
            <translation>無法確定此操作與 qBittorrent %1（Web API %2）的相容性。</translation>
        </message>
        <message>
            <source>Incompatible Web API generation; this client requires Web API v2.</source>
            <translation>Web API 世代不相容；此用戶端需要 Web API v2。</translation>
        </message>
        <message>
            <source>Unrecognized stable release or Web API version; some operations are unavailable.</source>
            <translation>無法辨識穩定版或 Web API 版本；部分操作無法使用。</translation>
        </message>
        <message>
            <source>Daemon and Web API versions disagree on some capabilities; affected operations are unavailable.</source>
            <translation>常駐程式與 Web API 版本支援的部分功能不一致；相關操作無法使用。</translation>
        </message>
        <message>
            <source>Older server: available features depend on its version and build. Not every release has been live-tested. Keep the server updated for security.</source>
            <translation>舊版伺服器：可用功能取決於版本與建置方式。並非每個版本都經過實際伺服器測試。為確保安全，請保持伺服器更新。</translation>
        </message>
    </context>
    <context>
        <name>ServerPane</name>
        <message>
            <source>Automatic Torrent Management</source>
            <translation>自動 torrent 管理</translation>
        </message>
        <message>
            <source>Category</source>
            <translation>分類</translation>
        </message>
        <message>
            <source>Download first and last pieces first</source>
            <translation>先下載第一和最後一塊</translation>
        </message>
        <message>
            <source>Download in sequential order</source>
            <translation>依順序下載</translation>
        </message>
        <message>
            <source>Execution Log</source>
            <translation>活動紀錄</translation>
        </message>
        <message>
            <source>Manage content...</source>
            <translation>管理內容⋯⋯</translation>
        </message>
        <message>
            <source>Open destination folder</source>
            <translation>開啟目的地資料夾</translation>
        </message>
        <message>
            <source>Remove</source>
            <translation>移除</translation>
        </message>
        <message>
            <source>Resize all non-hidden columns to the size of their contents</source>
            <translation>調整所有非隱藏欄與其內容的大小</translation>
        </message>
        <message>
            <source>Resize columns</source>
            <translation>調整欄大小</translation>
        </message>
        <message>
            <source>Super seeding mode</source>
            <translation>超級種子模式</translation>
        </message>
        <message>
            <source>Tags</source>
            <translation>標籤</translation>
        </message>
        <message>
            <source>Transfers</source>
            <translation>傳輸</translation>
        </message>
        <message>
            <source>Close %1 tab</source>
            <translation>接近 %1 選項卡</translation>
        </message>
        <message>
            <source>Free: %1</source>
            <translation>可用空間：%1</translation>
        </message>
        <message>
            <source>Start</source>
            <translation>開始</translation>
        </message>
        <message>
            <source>Force Start</source>
            <translation>力量開始</translation>
        </message>
        <message>
            <source>Set Location...</source>
            <translation>設定位置...</translation>
        </message>
        <message>
            <source>Rename...</source>
            <translation>改名...</translation>
        </message>
        <message>
            <source>Edit trackers...</source>
            <translation>編輯Tracker...</translation>
        </message>
        <message>
            <source>New...</source>
            <translation>新...</translation>
        </message>
        <message>
            <source>Add...</source>
            <translation>新增……</translation>
        </message>
        <message>
            <source>Remove All</source>
            <translation>刪除全部</translation>
        </message>
        <message>
            <source>Applied to some selected torrents; select to apply to all.</source>
            <translation>適用於某些選擇的 torrents; 選擇適用於所有。</translation>
        </message>
        <message>
            <source>The server has not reported this setting for every selected torrent.</source>
            <translation>伺服器未在每個選擇的託倫特中獲取此設定。</translation>
        </message>
        <message>
            <source>Mixed selection; select to enable for all selected torrents.</source>
            <translation>混合選項; 選擇,以啟用所有選擇的 torrents。</translation>
        </message>
        <message>
            <source>Torrent options...</source>
            <translation>多倫多選項...</translation>
        </message>
        <message>
            <source>Force Recheck</source>
            <translation>強力迴歸</translation>
        </message>
        <message>
            <source>Force Reannounce</source>
            <translation>強度重新啟動</translation>
        </message>
        <message>
            <source>Cannot reannounce stopped, queued, errored or checking torrents.</source>
            <translation>無法重新識別停止、錯誤、錯誤或檢查的旋轉。</translation>
        </message>
        <message>
            <source>Queue</source>
            <translation>查詢</translation>
        </message>
        <message>
            <source>Move to top</source>
            <translation>移動到頂部</translation>
        </message>
        <message>
            <source>Move up</source>
            <translation>移動上</translation>
        </message>
        <message>
            <source>Move down</source>
            <translation>移動下</translation>
        </message>
        <message>
            <source>Move to bottom</source>
            <translation>移動到底部</translation>
        </message>
        <message>
            <source>Copy</source>
            <translation>複製</translation>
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
            <translation>磁力連結</translation>
        </message>
        <message>
            <source>Torrent ID</source>
            <translation>託倫特 ID</translation>
        </message>
        <message>
            <source>Comment</source>
            <translation>如何</translation>
        </message>
        <message>
            <source>Content Path</source>
            <translation>內容之路</translation>
        </message>
        <message>
            <source>Export .torrent...</source>
            <translation>出口 .torrent</translation>
        </message>
        <message>
            <source>Name</source>
            <translation>名稱</translation>
        </message>
        <message>
            <source>Reset</source>
            <translation>重設</translation>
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
            <translation>每次最多選取 256 個 torrent 檔案或磁力連結。</translation>
        </message>
        <message>
            <source>Invalid local file URL.</source>
            <translation>本機檔案 URL 無效。</translation>
        </message>
        <message>
            <source>Only local .torrent files and magnet links can be opened.</source>
            <translation>只能開啟本機 .torrent 檔案與磁力連結。</translation>
        </message>
        <message>
            <source>Cannot create the application data directory.</source>
            <translation>無法建立應用資料目錄。</translation>
        </message>
        <message>
            <source>Cannot resolve the application data directory.</source>
            <translation>無法確定應用程式資料目錄。</translation>
        </message>
        <message>
            <source>The file-opening request is too large.</source>
            <translation>檔案開啟請求過大。</translation>
        </message>
        <message>
            <source>Cannot acquire the desktop instance lock.</source>
            <translation>無法獲得桌面例項鎖。</translation>
        </message>
        <message>
            <source>Cannot start the local file-opening service: %1</source>
            <translation>無法啟動本地檔案開啟服務:%1</translation>
        </message>
        <message>
            <source>The existing qBittorrent Remote instance is not responding. No second instance was opened.</source>
            <translation>已執行的 qBittorrent Remote 執行個體沒有回應。未啟動第二個執行個體。</translation>
        </message>
        <message>
            <source>Cannot send the file-opening request.</source>
            <translation>無法傳送檔案開啟請求。</translation>
        </message>
        <message>
            <source>The existing instance did not acknowledge the file-opening request. Check its window before retrying.</source>
            <translation>已執行的執行個體未確認收到檔案開啟請求。請先檢查其視窗，再重試。</translation>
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
            <translation>上傳</translation>
        </message>
        <message>
            <source>Alternative speed limits</source>
            <translation>替補速率限制</translation>
        </message>
        <message>
            <source>Download:</source>
            <translation>下載：</translation>
        </message>
        <message>
            <source>Global Speed Limits</source>
            <translation>全域速率限制</translation>
        </message>
        <message>
            <source>Speed limits</source>
            <translation>速率限制</translation>
        </message>
    </context>
    <context>
        <name>TorrentCategoryDialog</name>
        <message>
            <source>Default</source>
            <translation>預設</translation>
        </message>
        <message>
            <source>Name:</source>
            <translation>名稱：</translation>
        </message>
        <message>
            <source>No</source>
            <translation>否</translation>
        </message>
        <message>
            <source>Path:</source>
            <translation>路徑：</translation>
        </message>
        <message>
            <source>Save path for incomplete torrents:</source>
            <translation>儲存不完整 torrents 的路徑：</translation>
        </message>
        <message>
            <source>Save path:</source>
            <translation>儲存路徑：</translation>
        </message>
        <message>
            <source>Torrent Category Properties</source>
            <translation>Torrent 分類屬性</translation>
        </message>
        <message>
            <source>Torrent share limits</source>
            <translation>Torrent 分享限制</translation>
        </message>
        <message>
            <source>Use another path for incomplete torrents:</source>
            <translation>使用其他路徑取得不完整的 torrents：</translation>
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
            <translation>通用路徑：</translation>
        </message>
        <message>
            <source>Manage Torrent Content</source>
            <translation>管理 Torrent 內容</translation>
        </message>
    </context>
    <context>
        <name>TorrentDetailsWidget</name>
        <message>
            <source>Add peers...</source>
            <translation>新增下載者...</translation>
        </message>
        <message>
            <source>Add trackers...</source>
            <translation>新增追蹤者……</translation>
        </message>
        <message>
            <source>Add web seed:</source>
            <translation>新增 web 種子：</translation>
        </message>
        <message>
            <source>Add web seed...</source>
            <translation>新增 web 種子……</translation>
        </message>
        <message>
            <source>Availability</source>
            <translation>可得性</translation>
        </message>
        <message>
            <source>Ban peer permanently</source>
            <translation>永遠封鎖下載者</translation>
        </message>
        <message>
            <source>Batch rename...</source>
            <translation>批次重新命名⋯⋯</translation>
        </message>
        <message>
            <source>BT Protocol</source>
            <translation>BT 協定</translation>
        </message>
        <message>
            <source>By shown file order</source>
            <translation>按顯示的檔案順序</translation>
        </message>
        <message>
            <source>Connection</source>
            <translation>連線</translation>
        </message>
        <message>
            <source>Copy IP:port</source>
            <translation>複製 IP:埠</translation>
        </message>
        <message>
            <source>Copy tracker URL</source>
            <translation>複製追蹤者 URL</translation>
        </message>
        <message>
            <source>Copy web seed URL</source>
            <translation>複製 web 種子 URL</translation>
        </message>
        <message>
            <source>Country/Region</source>
            <translation>國家／區域</translation>
        </message>
        <message>
            <source>Do not download</source>
            <translation>不要下載</translation>
        </message>
        <message>
            <source>Download Priority</source>
            <translation>下載優先度</translation>
        </message>
        <message>
            <source>Edit tracker URL...</source>
            <translation>編輯追蹤者 URL…</translation>
        </message>
        <message>
            <source>Edit web seed URL...</source>
            <translation>編輯 web 種子 URL……</translation>
        </message>
        <message>
            <source>Filter files...</source>
            <translation>過濾檔案…</translation>
        </message>
        <message>
            <source>Flags</source>
            <translation>旗標</translation>
        </message>
        <message>
            <source>Force reannounce to all trackers</source>
            <translation>強制重新回報到所有追蹤者</translation>
        </message>
        <message>
            <source>Force reannounce to selected trackers</source>
            <translation>強制重新宣告到選取的追蹤器</translation>
        </message>
        <message>
            <source>IP/Address</source>
            <translation>IP/地址</translation>
        </message>
        <message>
            <source>Leeches</source>
            <translation>蝗族</translation>
        </message>
        <message>
            <source>Message</source>
            <translation>訊息</translation>
        </message>
        <message>
            <source>Min Announce</source>
            <translation>最小公告</translation>
        </message>
        <message>
            <source>Additional trackers are blocked on private or unknown torrents.</source>
            <translation>額外的跟蹤器在私人或未知的旋轉器上被阻止。</translation>
        </message>
        <message>
            <source>Tracker URL editing is unavailable.</source>
            <translation>跟蹤器 URL 編輯不適用。</translation>
        </message>
        <message>
            <source>Requires qBittorrent 5.2 or newer.</source>
            <translation>需要 qBittorrent 5.2 或更高版本。</translation>
        </message>
        <message>
            <source>Resize columns</source>
            <translation>重複列</translation>
        </message>
        <message>
            <source>Requires a non-private torrent that is not queued or checking.</source>
            <translation>需要一個非私人旋轉,不受審查或檢查。</translation>
        </message>
        <message>
            <source>Name</source>
            <translation>名稱</translation>
        </message>
        <message>
            <source>Column visibility</source>
            <translation>列可見性</translation>
        </message>
        <message>
            <source>Resize all non-hidden columns to the size of their contents</source>
            <translation>將所有未隱藏的列重定向到其內容的尺寸</translation>
        </message>
        <message>
            <source>Retrieve completed files directly from this server.</source>
            <translation>從此伺服器直接恢復完成的檔案。</translation>
        </message>
        <message>
            <source>Select at least one fully downloaded file.</source>
            <translation>選擇至少一個完整下載的檔案。</translation>
        </message>
        <message>
            <source>Normal priority</source>
            <translation>正常優先事項</translation>
        </message>
        <message>
            <source>High priority</source>
            <translation>高優先事項</translation>
        </message>
        <message>
            <source>Maximum priority</source>
            <translation>最大優先事項</translation>
        </message>
        <message>
            <source>Pattern format</source>
            <translation>模型格式</translation>
        </message>
        <message>
            <source>Comment editing requires qBittorrent 5.2 or newer.</source>
            <translation>評論編輯需要 qBittorrent 5.2 或更高版本。</translation>
        </message>
        <message>
            <source>Edit the selected torrent's comment on this server.</source>
            <translation>在此伺服器上編輯所選擇的 torrent 的評論。</translation>
        </message>
        <message>
            <source>Edit torrent comment</source>
            <translation>編輯Torrent評論</translation>
        </message>
        <message>
            <source>The torrent selection or comment changed. Reopen the editor and try again.</source>
            <translation>Torrent 選擇或評論改變了. 重新開啟編輯器,然後再次嘗試。</translation>
        </message>
        <message>
            <source>Changing tracker tiers requires remote Web API 2.13.0 or later.</source>
            <translation>更改跟蹤第三方需要遠端 Web API 2.13.0 或更高版本。</translation>
        </message>
        <message>
            <source>Decrease selected tracker tiers</source>
            <translation>減少選擇的拖拉機第三方</translation>
        </message>
        <message>
            <source>Increase selected tracker tiers</source>
            <translation>增加所選擇的第三方跟蹤器</translation>
        </message>
        <message>
            <source>Tracker URLs (one per line):</source>
            <translation>跟蹤 URL(每行一行):</translation>
        </message>
        <message>
            <source>Additional trackers blocked</source>
            <translation>額外的跟蹤器被阻止</translation>
        </message>
        <message>
            <source>Only one tracker may be restored to a private or unknown trackerless torrent.</source>
            <translation>只有一個跟蹤器可以恢復到私人或未知的無跟蹤器的旋轉器。</translation>
        </message>
        <message>
            <source>Add peers</source>
            <translation>新增Peers</translation>
        </message>
        <message>
            <source>Enter numeric IP:port or [IPv6]:port addresses, one per line:</source>
            <translation>輸入數字 IP:port 或 [IPv6]:port 地址,一行:</translation>
        </message>
        <message>
            <source>One or more peer addresses are invalid.</source>
            <translation>一個或多個聯絡人地址是無效的。</translation>
        </message>
        <message>
            <source>Permanently ban the selected peer IP addresses on this server? This affects all torrents on this server.</source>
            <translation>永久禁止在此伺服器上選擇的對手 IP 地址? 這影響該伺服器上的所有 torrents。</translation>
        </message>
        <message>
            <source>Enter a valid HTTP, HTTPS or FTP URL.</source>
            <translation>輸入有效的 HTTP、HTTPS 或 FTP URL。</translation>
        </message>
        <message>
            <source>Rename folder</source>
            <translation>名稱資料夾</translation>
        </message>
        <message>
            <source>Rename file</source>
            <translation>改名檔案</translation>
        </message>
        <message>
            <source>New name:</source>
            <translation>新名稱：</translation>
        </message>
        <message>
            <source>Invalid name</source>
            <translation>殘疾名稱</translation>
        </message>
        <message>
            <source>Enter a single file or folder name, not a path.</source>
            <translation>輸入單個檔案或資料夾名稱,而不是路徑。</translation>
        </message>
        <message>
            <source>Could not load torrent details: %1</source>
            <translation>不能載入 torrent 細節: %1</translation>
        </message>
        <message>
            <source>Next Announce</source>
            <translation>下次公告</translation>
        </message>
        <message>
            <source>No</source>
            <translation>否</translation>
        </message>
        <message>
            <source>Peers</source>
            <translation>下載者</translation>
        </message>
        <message>
            <source>Port</source>
            <translation>埠</translation>
        </message>
        <message>
            <source>Priority</source>
            <translation>優先程度</translation>
        </message>
        <message>
            <source>Progress</source>
            <translation>進度</translation>
        </message>
        <message>
            <source>Remaining</source>
            <translation>剩餘的</translation>
        </message>
        <message>
            <source>Remove tracker</source>
            <translation>移除追蹤者</translation>
        </message>
        <message>
            <source>Remove web seed</source>
            <translation>移除 web 種子</translation>
        </message>
        <message>
            <source>Rename...</source>
            <translation>重新命名……</translation>
        </message>
        <message>
            <source>Save file(s) locally (experimental)...</source>
            <translation>將檔案儲存至本機（實驗性）...</translation>
        </message>
        <message>
            <source>Seeds</source>
            <translation>種子</translation>
        </message>
        <message>
            <source>Status</source>
            <translation>狀態</translation>
        </message>
        <message>
            <source>This web seed is already in the list.</source>
            <translation>這 web 種子已經在清單裡了。.</translation>
        </message>
        <message>
            <source>Tier</source>
            <translation>層</translation>
        </message>
        <message>
            <source>Times Downloaded</source>
            <translation>下載時間</translation>
        </message>
        <message>
            <source>Total Size</source>
            <translation>總大小</translation>
        </message>
        <message>
            <source>Tracker editing</source>
            <translation>編輯追蹤者</translation>
        </message>
        <message>
            <source>Tracker URL:</source>
            <translation>追蹤者 URL：</translation>
        </message>
        <message>
            <source>URL/Announce Endpoint</source>
            <translation>URL/公告端點</translation>
        </message>
        <message>
            <source>Web seed editing</source>
            <translation>編輯網頁種子中</translation>
        </message>
        <message>
            <source>Web seed URL:</source>
            <translation>網頁種子 URL：</translation>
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
            <translation>新增追蹤者</translation>
        </message>
        <message>
            <source>Add web seed</source>
            <translation>新增 web 種子</translation>
        </message>
        <message>
            <source>Client</source>
            <translation>用戶端</translation>
        </message>
        <message>
            <source>Contribution</source>
            <translation>貢獻</translation>
        </message>
        <message>
            <source>Down Speed</source>
            <translation>下載速率</translation>
        </message>
        <message>
            <source>Downloaded</source>
            <translation>已下載</translation>
        </message>
        <message>
            <source>Files</source>
            <translation>檔案</translation>
        </message>
        <message>
            <source>Peer ID Client</source>
            <translation>Peer ID 用戶端</translation>
        </message>
        <message>
            <source>Plain text</source>
            <translation>純文字</translation>
        </message>
        <message>
            <source>Regular expression</source>
            <translation>正則表示式</translation>
        </message>
        <message>
            <source>Relevance</source>
            <translation>關聯</translation>
        </message>
        <message>
            <source>Up Speed</source>
            <translation>上傳速率</translation>
        </message>
        <message>
            <source>Uploaded</source>
            <translation>已上傳</translation>
        </message>
        <message>
            <source>Wildcards</source>
            <translation>萬用字元</translation>
        </message>
    </context>
    <context>
        <name>TorrentModel</name>
        <message>
            <source>Name</source>
            <translation>名稱</translation>
        </message>
        <message>
            <source>Size</source>
            <translation>大小</translation>
        </message>
        <message>
            <source>Progress</source>
            <translation>進度</translation>
        </message>
        <message>
            <source>Status</source>
            <translation>狀態</translation>
        </message>
        <message>
            <source>Seeds</source>
            <translation>種子</translation>
        </message>
        <message>
            <source>Peers</source>
            <translation>下載者</translation>
        </message>
        <message>
            <source>Down Speed</source>
            <translation>下載速率</translation>
        </message>
        <message>
            <source>Up Speed</source>
            <translation>上傳速率</translation>
        </message>
        <message>
            <source>ETA</source>
            <translation>預估剩餘時間</translation>
        </message>
        <message>
            <source>Ratio</source>
            <translation>分享率</translation>
        </message>
        <message>
            <source>Category</source>
            <translation>分類</translation>
        </message>
        <message>
            <source>Tags</source>
            <translation>標籤</translation>
        </message>
        <message>
            <source>Availability</source>
            <translation>可得性</translation>
        </message>
        <message>
            <source>Added On</source>
            <translation>增加於</translation>
        </message>
        <message>
            <source>Completed On</source>
            <translation>完成於</translation>
        </message>
        <message>
            <source>Created On</source>
            <translation>建立於</translation>
        </message>
        <message>
            <source>Tracker</source>
            <translation>追蹤者</translation>
        </message>
        <message>
            <source>Down Limit</source>
            <translation>下載限制</translation>
        </message>
        <message>
            <source>Up Limit</source>
            <translation>上傳限制</translation>
        </message>
        <message>
            <source>Downloaded</source>
            <translation>已下載</translation>
        </message>
        <message>
            <source>Uploaded</source>
            <translation>已上傳</translation>
        </message>
        <message>
            <source>Session Downloaded</source>
            <translation>工作階段已下載</translation>
        </message>
        <message>
            <source>Session Uploaded</source>
            <translation>工作階段已上傳</translation>
        </message>
        <message>
            <source>Remaining</source>
            <translation>剩餘的</translation>
        </message>
        <message>
            <source>Time Active</source>
            <translation>經過時間</translation>
        </message>
        <message>
            <source>Save Path</source>
            <translation>儲存路徑</translation>
        </message>
        <message>
            <source>Incomplete Save Path</source>
            <translation>不完整的儲存路徑</translation>
        </message>
        <message>
            <source>Completed</source>
            <translation>已完成</translation>
        </message>
        <message>
            <source>Ratio Limit</source>
            <translation>分享率限制</translation>
        </message>
        <message>
            <source>Last Seen Complete</source>
            <translation>最後完整可見</translation>
        </message>
        <message>
            <source>Last Activity</source>
            <translation>最後活動</translation>
        </message>
        <message>
            <source>Total Size</source>
            <translation>總大小</translation>
        </message>
        <message>
            <source>Info Hash v1</source>
            <translation>資訊雜湊值 v1</translation>
        </message>
        <message>
            <source>Info Hash v2</source>
            <translation>資訊雜湊值 v2</translation>
        </message>
        <message>
            <source>Reannounce In</source>
            <translation>重新發佈於</translation>
        </message>
        <message>
            <source>Private</source>
            <translation>私人</translation>
        </message>
        <message>
            <source>Popularity</source>
            <translation>人氣</translation>
        </message>
        <message>
            <source>Queue Position</source>
            <translation>佇列位置</translation>
        </message>
        <message>
            <source>Downloading</source>
            <translation>下載中</translation>
        </message>
        <message>
            <source>Downloading metadata</source>
            <translation>正在下載詮釋資料</translation>
        </message>
        <message>
            <source>Forced downloading metadata</source>
            <translation>強制下載中繼資料</translation>
        </message>
        <message>
            <source>Allocating</source>
            <translation>正在配置空間</translation>
        </message>
        <message>
            <source>Queued for checking</source>
            <translation>排隊等待檢查</translation>
        </message>
        <message>
            <source>Forced downloading</source>
            <translation>強制下載</translation>
        </message>
        <message>
            <source>Stalled downloading</source>
            <translation>下載停滯</translation>
        </message>
        <message>
            <source>Seeding</source>
            <translation>正在做種</translation>
        </message>
        <message>
            <source>Forced seeding</source>
            <translation>強制做種</translation>
        </message>
        <message>
            <source>Paused</source>
            <translation>已暫停</translation>
        </message>
        <message>
            <source>Stopped</source>
            <translation>已停止</translation>
        </message>
        <message>
            <source>Queued</source>
            <translation>佇列</translation>
        </message>
        <message>
            <source>Checking</source>
            <translation>正在檢查</translation>
        </message>
        <message>
            <source>Moving</source>
            <translation>正在移動</translation>
        </message>
        <message>
            <source>Errored</source>
            <translation>錯誤</translation>
        </message>
        <message>
            <source>Missing files</source>
            <translation>檔案遺失</translation>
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
            <translation>自動模式代表了多個 torrent 屬性（例如儲存路徑）將會由相關的分類來決定</translation>
        </message>
        <message>
            <source>Automatic Torrent Management</source>
            <translation>自動 Torrent 管理</translation>
        </message>
        <message>
            <source>Category:</source>
            <translation>分類：</translation>
        </message>
        <message>
            <source>Download first and last pieces first</source>
            <translation>先下載第一和最後一塊</translation>
        </message>
        <message>
            <source>Download in sequential order</source>
            <translation>依順序下載</translation>
        </message>
        <message>
            <source>Download:</source>
            <translation>下載：</translation>
        </message>
        <message>
            <source>Save at</source>
            <translation>儲存於</translation>
        </message>
        <message>
            <source>These will not exceed the global limits</source>
            <translation>這些不會超過全域限制</translation>
        </message>
        <message>
            <source>Torrent Options</source>
            <translation>Torrent 選項</translation>
        </message>
        <message>
            <source>Torrent Share Limits</source>
            <translation>Torrent 分享限制</translation>
        </message>
        <message>
            <source>Torrent Speed Limits</source>
            <translation>Torrent 速率限制</translation>
        </message>
        <message>
            <source>Upload:</source>
            <translation>上傳：</translation>
        </message>
        <message>
            <source>Use another path for incomplete torrent</source>
            <translation>使用其他路徑取得不完整的 torrent</translation>
        </message>
    </context>
    <context>
        <name>TorrentShareLimitsWidget</name>
        <message>
            <source> min</source>
            <extracomment>minutes</extracomment>
            <translation> 分鐘</translation>
        </message>
        <message>
            <source>Action when the limit is reached:</source>
            <translation>達到限制時要採取的動作：</translation>
        </message>
        <message>
            <source>Inactive seeding time:</source>
            <translation>不活躍的做種時間：</translation>
        </message>
        <message>
            <source>Mode:</source>
            <translation>模式：</translation>
        </message>
        <message>
            <source>Ratio:</source>
            <translation>分享率：</translation>
        </message>
        <message>
            <source>Seeding time:</source>
            <translation>做種時間：</translation>
        </message>
    </context>
    <context>
        <name>TrackerEntriesDialog</name>
        <message>
            <source>Edit trackers</source>
            <translation>編輯追蹤者</translation>
        </message>
        <message>
            <source>One tracker URL per line.

- You can split the trackers into groups by inserting blank lines.
- All trackers within the same group will belong to the same tier.
- The group on top will be tier 0, the next group tier 1 and so on.
- Below will show the common subset of trackers of the selected torrents.</source>
            <translation>一行一個追蹤者 URL。

- 您可以透過插入空白行將追蹤者分組。
- 所有在同一個群組的追蹤者都會屬於同一層。
- 頂部的群組會是第 0 層，下一個群組會是第 1 層，以此類推。
- 下面將會顯示選定種子追蹤者的一般子集。</translation>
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
            <translation>下載內容超過允許的大小，或無法寫入檔案。</translation>
        </message>
        <message>
            <source>The update request timed out.</source>
            <translation>更新請求逾時。</translation>
        </message>
        <message>
            <source>The update server returned an unexpected response.</source>
            <translation>更新伺服器返回了一個意想不到的回應。</translation>
        </message>
        <message>
            <source>The downloaded installer size does not match its release asset.</source>
            <translation>下載的安裝程式大小與發佈檔案的大小不符。</translation>
        </message>
        <message>
            <source>Check for Updates</source>
            <translation>檢查更新</translation>
        </message>
        <message>
            <source>This build has an unrecognized version. Check the project releases manually.</source>
            <translation>無法辨識此建置版本。請手動查看專案發佈的版本。</translation>
        </message>
        <message>
            <source>Checking GitHub for updates...</source>
            <translation>檢視 GitHub 更新...</translation>
        </message>
        <message>
            <source>GitHub returned an invalid release list.</source>
            <translation>GitHub 傳回了無效的版本清單。</translation>
        </message>
        <message>
            <source>No newer compatible release was found.</source>
            <translation>未找到較新的相容版本。</translation>
        </message>
        <message>
            <source>Version %1 is available, but its Windows installer or SHA-256 digest is missing or invalid. No installer was downloaded.</source>
            <translation>版本 %1 已發布，但其 Windows 安裝程式或 SHA-256 摘要遺失或無效。未下載安裝程式。</translation>
        </message>
        <message>
            <source>Update available</source>
            <translation>可用的更新</translation>
        </message>
        <message>
            <source>Version %1 is available (installed: %2). Download the Windows installer and verify its GitHub SHA-256 digest?</source>
            <translation>版本 %1 可用（已安裝：%2）。是否下載 Windows 安裝程式並驗證 GitHub 上公布的 SHA-256 雜湊值？</translation>
        </message>
        <message>
            <source>Could not create a temporary installer file.</source>
            <translation>無法建立臨時安裝檔案。</translation>
        </message>
        <message>
            <source>Downloading and verifying the Windows installer...</source>
            <translation>正在下載並驗證 Windows 安裝程式...</translation>
        </message>
        <message>
            <source>Installer verification failed. Nothing will be executed.</source>
            <translation>安裝程式驗證失敗。不會執行任何程式。</translation>
        </message>
        <message>
            <source>Install update</source>
            <translation>安裝更新</translation>
        </message>
        <message>
            <source>The installer matches the published SHA-256 digest. Close qBittorrent Remote and start the installer? Remote torrents will continue running. Windows may display its usual publisher and elevation warnings.</source>
            <translation>安裝程式的 SHA-256 雜湊值與公布的雜湊值相符。是否關閉 qBittorrent Remote 並啟動安裝程式？遠端 torrent 工作將繼續執行。Windows 可能顯示一般的發行者及權限提升警告。</translation>
        </message>
        <message>
            <source>Could not protect the downloaded installer for verification.</source>
            <translation>無法保護已下載的安裝程式以供驗證。</translation>
        </message>
        <message>
            <source>The downloaded installer changed after verification.</source>
            <translation>已下載的安裝程式在驗證後發生變更。</translation>
        </message>
        <message>
            <source>The installer could not be started.</source>
            <translation>無法啟動安裝程式。</translation>
        </message>
        <message>
            <source>The existing installation could not be verified. Download the installer manually.</source>
            <translation>無法驗證現有安裝。請手動下載安裝程式。</translation>
        </message>
        <message>
            <source>The existing installation path is invalid.</source>
            <translation>現有安裝路徑無效。</translation>
        </message>
        <message>
            <source>Windows did not start the installer (error %1).</source>
            <translation>Windows 未啟動安裝程式（錯誤 %1）。</translation>
        </message>
    </context>
</TS>

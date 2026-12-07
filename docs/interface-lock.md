# Local interface lock

The original native Lock action (View menu, toolbar and Ctrl+L) now protects the
desktop interface independently of qBittorrent server authentication. Set or
change the local password through the Lock submenu; clearing or changing an
existing password requires the current password. The first Lock action requests
a confirmed password if none has been configured.

While locked, the main window is hidden and cannot be restored through the
normal tray actions, shortcuts or external torrent/magnet activation. A separate
unlock window remains available even if the system tray is disabled. Native
keyboard, pointer and focus handling is left to Qt; only unexpected window
show events are suppressed. The unlock screen displays the current build
version. Diagnostics record lock transitions and verification outcomes,
never passwords or verifiers. Incoming
external additions remain queued for the originating connection and are not
displayed or submitted until after authentication. Existing server connections,
synchronization and remote torrent operations are not paused by locking.

The state survives a normal restart and application termination. The unlock
window and restricted tray menu offer an explicit Quit action without requiring
the password. Quit respects the existing exit confirmation preference, does not
reveal the main window, and preserves the lock state for the next launch.
Remote torrents continue; pending local additions are discarded on exit.
The settings
store a versioned, randomly salted PBKDF2-HMAC-SHA256 verifier (600,000 iterations)
and a lock flag, not the plaintext password. Wrong unlock attempts have a short
retry delay. An existing malformed verifier cannot authenticate. A failure to
persist the unlocked state leaves the interface locked.

Locking requires other interactive dialogs (including transfer dialogs) to be
closed first. Unexpected background dialogs are rejected while locked; a
certificate trust challenge is rejected rather than approved or displayed.
Inspect server status and reconnect manually if a credential or trust prompt
was interrupted. New torrent completion and addition notifications are
suppressed while locked; notifications previously delivered by the operating
system may remain visible.

This is a local UI privacy control, not operating-system authentication,
encrypted storage, or a replacement for server credentials. Someone with
access to the same OS account, its settings files, or process memory is outside
its security boundary. Use the operating-system screen lock for that threat.

## Verification

CTest includes a no-tray restart, wrong-password and correct-password workflow
using native QWindow keyboard and pointer input (not programmatic text setters),
and an authenticated two-server workflow covering continuing synchronization,
the restricted unlock/quit tray menu, rejected normal close, explicit locked
quit with cancellation/confirmation, and deferred external magnet
addition to the originating server. Live Linux and Windows tray and window
manager behavior must still be verified before accepting this checkpoint.

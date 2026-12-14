# qBittorrent Remote

**The familiar qBittorrent desktop experience, wherever your torrents are running.**

qBittorrent Remote is a free, open-source, native desktop application for managing remote qBittorrent servers from Linux and Windows. It brings the familiar qBittorrent interface to your computer without requiring you to run a local torrent engine or manage your downloads through a browser.

Whether qBittorrent runs on a NAS, a home server, a seedbox or another computer, you can manage your torrents from a single desktop application — even when they are distributed across multiple servers.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/dark.png">
  <img alt="qBittorrent Remote showing a demonstration server with sample torrents and transfer statistics" src="docs/screenshots/light.png">
</picture>

*Screenshots show fictional demonstration data.*


## Why qBittorrent Remote?

When I got my first NAS, I switched from qBittorrent to Transmission because that's the client that was available natively on my NAS at the time. I was impressed by the quality and quantity of the applications available to work with the remote instance of Transmission. However, I have found very few remote access desktop clients for qBittorrent. When I was compelled to switch back to qBittorrent this year due to bugs that had been introduced to Transmission, I noticed the same issues.

Even though I am not a software developer, I decided to build, with the assistance of AI, this program. While developing, I was struck by how feature-rich qBittorrent is, and how many of those features are exposed by the API. This allowed a stand-alone, qBittorrent Remote program to be created with very close parity to the native qBittorrent program that runs on a local machine.

I understand that some may not want to consider using this because it was built with the assistance of AI, and if that is you, then I respect that. I decided to build this anyway because I could not find any programs available that could do what this can. I invite developers to review and improve the codebase, because I understand that there are often inherent limitations to what AI can accomplish.


## Features

- **Familiar desktop interface:** Native torrent list, filtering sidebar, detailed properties, customizable columns, keyboard shortcuts, light and dark themes, system tray integration and desktop notifications.
- **Multiple servers:** Connect to independent qBittorrent instances simultaneously, with automatic connection on startup for selected profiles and separate server tabs when needed.
- **Torrent management:** Add torrents and magnet links, start, stop, force-start, recheck, reannounce, manage queues, set speed and share limits, and remove torrents.
- **Categories, tags and trackers:** Organize and filter torrents, manage categories and tags, and edit tracker information.
- **Detailed torrent information:** Inspect files, peers, trackers, HTTP sources, piece progress, availability and transfer statistics, where supported by the server.
- **Flexible torrent addition:** Preview metadata, select files and priorities before adding supported torrents, and save retrieved torrent metadata locally.
- **Server configuration:** Manage supported qBittorrent preferences, RSS feeds and download rules, torrent creation, execution logs and statistics from the desktop.
- **Desktop file integration:** Open accessible files and folders through mapped network paths, preview partially downloaded media in an external player, and associate `.torrent` files and magnet links with the application.
- **Remote file retrieval:** Save selected files locally on supported servers without a mounted network share. This feature is experimental; mapped network storage remains preferable for large transfers.
- **Privacy and authentication:** HTTPS certificate verification, explicit trust for eligible private certificates, optional protected password storage and a local interface lock.

## Installation

Download the package for your operating system from [GitHub Releases](https://github.com/username227/qBittorrent-remote/releases). Prebuilt packages target x86_64 (amd64 on Debian/Ubuntu).

### Arch Linux

Two packages are available in the Arch User Repository (AUR):

- `qbittorrent-remote` — the latest numbered release, built from the checksummed release source archive.
- `qbittorrent-remote-git` — development snapshots from the Git repository.

Install **one** of them with your preferred AUR helper, for example:

```sh
yay -S qbittorrent-remote
# Or, for development snapshots:
yay -S qbittorrent-remote-git
```

Alternatively, build the desired package using `makepkg -si` from its AUR checkout.

To install the prebuilt Arch package instead, download the `.pkg.tar.zst` file from GitHub Releases and install it using pacman. For example, for version 0.9.0:

```sh
sudo pacman -U ./qbittorrent-remote-0.9.0-1-x86_64.pkg.tar.zst
```

### Ubuntu and Linux Mint

The [Launchpad PPA](https://launchpad.net/~plenty-boot4220/+archive/ubuntu/qbittorrent-remote) provides packages for Ubuntu 24.04 (Noble), Ubuntu 26.04 (Resolute) and compatible Ubuntu-based Linux Mint releases. Add the PPA and install:

```sh
sudo add-apt-repository ppa:plenty-boot4220/qbittorrent-remote
sudo apt update
sudo apt install qbittorrent-remote
```

If `add-apt-repository` is missing, install `software-properties-common` first. PPA installations receive package updates through APT.

Linux Mint 22 uses the Ubuntu 24.04 package base. LMDE uses Debian instead; do not add the Ubuntu PPA to LMDE.

Alternatively, download the matching amd64 `.deb` from GitHub Releases and use APT to install it with its dependencies:

**Ubuntu 24.04 / Linux Mint 22:**

```sh
sudo apt install ./qbittorrent-remote_0.9.0-1~ubuntu24.04mint22+ppa1_amd64.deb
```

**Ubuntu 26.04:**

```sh
sudo apt install ./qbittorrent-remote_0.9.0-1~ubuntu26.04+ppa1_amd64.deb
```

### Debian and LMDE

For Debian 13 (Trixie) or LMDE 7, download the Debian 13 amd64 `.deb` from GitHub Releases:

```sh
sudo apt install ./qbittorrent-remote_0.9.0-1~debian13_amd64.deb
```

The Ubuntu and Debian packages are built and tested separately against their target distributions. Mint and LMDE share the corresponding Ubuntu and Debian bases but have not been independently tested.

For directly downloaded packages, use the matching file from each newer release to upgrade. Do not mix packages intended for different distributions.

### Windows

For Windows 10 or 11 (64-bit), download and run `qBittorrent-Remote-0.9.0-Windows-x64-Setup.exe` from GitHub Releases. The NSIS installer bundles the required runtime libraries; Qt, MSYS2 and other development tools are not required.

Choose installation for the current user or all users. The latter installs to Program Files by default. Server profiles and personal settings remain associated with your Windows account rather than the installation directory.

**The installer is unsigned. Windows may therefore display publisher or SmartScreen warnings.**

For subsequent releases, use **Help → Check for Updates** or download and run the new installer.

### macOS

macOS support may be added in the future if there is sufficient demand and we find volunteers willing to test the application on macOS.

### Other Linux distributions

The application can also be compiled from source with Qt 6.4 or newer. See [Build from source](#build-from-source) below.

### Verifying downloaded packages

Each release includes a SHA256SUMS file. To verify a downloaded asset on Linux, download SHA256SUMS alongside it and compare its SHA-256 checksum with the corresponding entry:

```sh
sha256sum filename
```

On Windows, the equivalent PowerShell command is:

```powershell
Get-FileHash -Algorithm SHA256 .\filename
```

Replace `filename` with the downloaded package or installer name.

## Getting started

1. Enable the Web User Interface in your existing qBittorrent server's preferences, if it is not already enabled.
2. Open qBittorrent Remote and select **File → Connect to Server…**.
3. Enter a profile name, the complete HTTP or HTTPS Web UI address (for example, `https://nas.example.net:8443`), and the credentials required by your server.
4. Optionally save the profile, remember the password securely, and enable automatic connection on startup.
5. Connect. Your server's torrents and current transfer information will appear in the familiar desktop interface.

Repeat these steps to connect to additional servers. Each connection has its own authentication session, torrent state, preferences and capability detection.

Use HTTPS or a trusted encrypted tunnel when accessing a server over an untrusted network. For servers using private or self-signed certificates, verify the displayed fingerprint independently before approving trust.

## Working with remote files

Download and save paths refer to the **server's filesystem**, not the computer running qBittorrent Remote.

If your downloads are accessible through SMB, NFS or another mounted network filesystem, configure a path mapping for the server. This allows the Content tab to open accessible files and folders on your computer using the usual desktop applications. No built-in media player is required.

Where supported, the experimental **Save file(s) locally** feature can retrieve selected files directly through the server's API. It is separate from path mapping and does not turn qBittorrent Remote into a local BitTorrent client. Do not depend on this feature at the current time for accurate downloads. I have noted many instances, particularly with large files, where files get dropped and do not save properly. As of now, I believe that this is an upstream issue, because failures were also observed in the WebUI.

## Server compatibility

The current audited compatibility range is **qBittorrent 4.1.0–5.3.1 (Web API v2)**.

Features are determined independently for each connected server. Older versions do not expose every modern operation; unavailable controls are disabled or identified accordingly. **Not every qBittorrent version has undergone extensive live testing, but care was taken to review changes to the Web API across all 68 stable releases within this range and to account for version-specific differences in functionality.**

The native Search interface is not yet implemented and is deferred until after the initial release.

English is the original interface language. Experimental and user-supplied translations can be selected under **Preferences → Behavior → Interface → Language**. See [translation instructions](docs/translations.md) for contributing and testing.

## Build from source

Requirements: CMake 3.21+, a C++17 compiler, Qt 6.4+ (Core, Widgets, Network, SVG, Multimedia, DBus on Linux), and Ninja for the included presets. QtKeychain enables protected password storage; Qt Linguist tools are required to compile translations; Qt Test is required when building the test suite.

```sh
git clone https://github.com/username227/qBittorrent-remote.git
cd qBittorrent-remote
cmake --preset release
cmake --build --preset release
ctest --preset release
```

On Linux, run `./build/release/qbittorrent-remote` or install with CMake. For Windows builds, see the [Windows build and installer guide](docs/windows-build.md).

CMake and CTest are the supported build and test system. Development includes native functional workflows and separate Linux and Windows CI.

## Feedback and contributing

Report bugs and suggest improvements through [GitHub Issues](https://github.com/username227/qBittorrent-remote/issues). For server-related problems, include your client version, operating system, qBittorrent server version and Web API version when available. Remove credentials, private tracker URLs, passkeys and other sensitive information from screenshots and logs.

## License and acknowledgments

qBittorrent Remote is an independent project, licensed under the [GNU General Public License, version 3 or later](LICENSE). It is not an official release of the qBittorrent project.

Thanks to the [qBittorrent](https://github.com/qbittorrent/qBittorrent) contributors for their application, Web API and reusable GPL-licensed interface resources. Imported components retain their original copyright and license notices; see [upstream attribution](src/gui/upstream/README.md).

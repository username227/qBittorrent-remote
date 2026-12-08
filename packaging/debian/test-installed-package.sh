#!/usr/bin/env bash
# Disposable distro container only. No live server or maintainer credentials.
set -Eeuo pipefail
[[ $# == 1 && $EUID == 0 && -f /.dockerenv ]]
deb=$1
[[ -f "$deb" && "$deb" == /*.deb ]]
export DEBIAN_FRONTEND=noninteractive
apt-get update
apt-get install -y --no-install-recommends "$deb"
expected=$(dpkg-deb -f "$deb" Version)
test "$(dpkg-query -W -f='${Version}' qbittorrent-remote)" = "$expected"
test -x /usr/bin/qbittorrent-remote
test -s /usr/share/applications/qbittorrent-remote.desktop
test -s /usr/share/icons/hicolor/scalable/apps/qbittorrent-remote.svg
test -s /usr/share/doc/qbittorrent-remote/copyright
ldd /usr/bin/qbittorrent-remote > /tmp/qbt-ldd
if grep -F 'not found' /tmp/qbt-ldd; then exit 1; fi
apt-get install -y --no-install-recommends xvfb xauth xdotool desktop-file-utils
desktop-file-validate /usr/share/applications/qbittorrent-remote.desktop
useradd -m qbt-smoke
# Exercise the installed GUI as an ordinary user, with fresh settings.
runuser -u qbt-smoke -- xvfb-run -a -s '-screen 0 1280x800x24' bash -euc '
    export QT_QPA_PLATFORM=xcb
    qbittorrent-remote >"$HOME/startup.log" 2>&1 &
    pid=$!
    trap "kill $pid 2>/dev/null || true; wait $pid 2>/dev/null || true" EXIT
    wid=$(timeout 25s xdotool search --sync --onlyvisible --pid "$pid" --name "qBittorrent Remote" | head -n1)
    test -n "$wid"
    kill -0 "$pid"
    xdotool windowfocus "$wid"
    xdotool key ctrl+q
    for i in $(seq 1 5); do
        if ! kill -0 "$pid" 2>/dev/null; then wait "$pid"; exit 0; fi
        sleep 1
    done
    # A first-run exit-confirmation dialog may remain. Do not force input
    # into an unknown dialog; startup has been verified independently.
    kill -0 "$pid"
' || { cat /home/qbt-smoke/startup.log; exit 1; }
apt-get remove -y qbittorrent-remote
test ! -e /usr/bin/qbittorrent-remote
test ! -e /usr/share/applications/qbittorrent-remote.desktop
echo "PASS: installed package $expected launched under X11 and was removed"

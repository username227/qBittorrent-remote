#!/usr/bin/env bash
# Run as an unprivileged build user in the matching disposable distro.
set -Eeuo pipefail
if [[ $# != 3 || $EUID == 0 ]]; then
    echo 'Usage (non-root): build-package.sh CHECKOUT TARGET OUTPUT_DIR' >&2
    exit 2
fi
repo=$(realpath -- "$1")
target=$2
mkdir -p -- "$3"
out=$(realpath -- "$3")
case "$target" in
    ubuntu24.04) os=ubuntu; os_version=24.04; series=noble; revision='1~ubuntu24.04mint22+ppa1' ;;
    ubuntu26.04) os=ubuntu; os_version=26.04; series=resolute; revision='1~ubuntu26.04+ppa1' ;;
    ubuntu26.10) os=ubuntu; os_version=26.10; series=stonking; revision='1~ubuntu26.10+ppa1' ;;
    debian13) os=debian; os_version=13; series=trixie; revision='1~debian13' ;;
    *) echo "Unsupported target: $target" >&2; exit 2 ;;
esac
. /etc/os-release
[[ $ID == "$os" && $VERSION_ID == "$os_version" ]]
[[ $(dpkg --print-architecture) == amd64 ]]
git_repo=(git -c "safe.directory=$repo" -C "$repo")
base=$(sed -nE 's/^project\(qBittorrentRemote VERSION ([0-9]+\.[0-9]+\.[0-9]+) LANGUAGES CXX\)$/\1/p' "$repo/CMakeLists.txt")
[[ $base =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]]
commit=$("${git_repo[@]}" rev-parse HEAD)
[[ $commit =~ ^[0-9a-f]{40}$ ]]
release_version=${QBT_REMOTE_RELEASE_VERSION:-}
if [[ -n "$release_version" ]]; then
    [[ "$release_version" == "$base" ]]
    test -s "${QBT_REMOTE_RELEASE_ARCHIVE:?Missing release source archive}"
    upstream="$base"
    changelog_message="Release $base (Git commit $commit)."
else
    upstream="$base~ci+${commit:0:12}"
    changelog_message="Unpublished packaging validation of Git commit $commit."
fi
version="$upstream-$revision"
work=$(mktemp -d)
trap 'rm -rf -- "$work"' EXIT
tree="$work/qbittorrent-remote-$upstream"
orig="$work/qbittorrent-remote_${upstream}.orig.tar.xz"
if [[ -n "$release_version" ]]; then
    cp "$QBT_REMOTE_RELEASE_ARCHIVE" "$orig"
    xz -dc "$orig" | cmp - <("${git_repo[@]}" archive --format=tar --prefix="qbittorrent-remote-$upstream/" "$commit")
else
    "${git_repo[@]}" archive --format=tar --prefix="qbittorrent-remote-$upstream/" "$commit" | xz -T2 > "$orig"
fi
tar -xJf "$orig" -C "$work"
test ! -e "$tree/debian"
cp -a "$tree/packaging/debian/debian" "$tree/debian"
chmod 0755 "$tree/debian/rules"
cat > "$tree/debian/changelog" <<EOF
qbittorrent-remote ($version) $series; urgency=medium

  * $changelog_message

 -- qBittorrent Remote contributors <noreply@github.com>  $(LC_ALL=C date -Ru)
EOF
export DEB_BUILD_OPTIONS='parallel=2 noautodbgsym'
(cd "$tree" && dpkg-buildpackage -S -sa -us -uc)
dsc="$work/qbittorrent-remote_${version}.dsc"
test -s "$dsc"
dpkg-source -x "$dsc" "$work/binary-source"
if (cd "$work/binary-source" && dpkg-buildpackage -b -us -uc); then
    :
else
    status=$?
    # Preserve the failing status. Diagnose crashes before the temporary
    # build directory (including the unstripped executable) is removed.
    if command -v gdb >/dev/null && [[ -s "$work/binary-source/build-debian/Testing/Temporary/LastTestsFailed.log" ]]; then
        python3 "$tree/packaging/debian/trace-failed-workflows.py" "$work/binary-source/build-debian" || true
    fi
    exit "$status"
fi
deb="$work/qbittorrent-remote_${version}_amd64.deb"
test -s "$deb"
dpkg-deb --info "$deb"
dpkg-deb --contents "$deb"
mkdir -p "$out/binary" "$out/source"
cp "$deb" "$out/binary/"
for f in "$orig" "$dsc" "$work/qbittorrent-remote_${version}.debian.tar.xz" \
    "$work/qbittorrent-remote_${version}_source.changes" \
    "$work/qbittorrent-remote_${version}_source.buildinfo"; do
    test -s "$f"
    cp "$f" "$out/source/"
done
for dir in "$out/binary" "$out/source"; do
    (cd "$dir" && sha256sum -- * > SHA256SUMS && sha256sum -c SHA256SUMS)
done
echo "PASS: unsigned $target source package and native .deb, CTest completed"

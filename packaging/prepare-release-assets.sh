#!/usr/bin/env bash
set -Eeuo pipefail
[[ $# == 4 ]]
artifacts=$(realpath "$1")
mkdir -p "$2"
out=$(realpath "$2")
version=$3
commit=$4
[[ "$version" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ && "$commit" =~ ^[0-9a-f]{40}$ ]]
test -z "$(ls -A "$out")"
orig="qbittorrent-remote_${version}.orig.tar.xz"
verify() { (cd "$1" && sha256sum -c SHA256SUMS); }
verify "$artifacts/release-source"
cp "$artifacts/release-source/$orig" "$out/"
verify "$artifacts/release-arch"
arch="qbittorrent-remote-$version-1-x86_64.pkg.tar.zst"
cp "$artifacts/release-arch/$arch" "$out/"
cp "$artifacts/release-arch/PKGBUILD" "$out/qbittorrent-remote-$version-PKGBUILD"
cp "$artifacts/release-arch/SRCINFO" "$out/qbittorrent-remote-$version-SRCINFO"
cp "$artifacts/qBittorrent-Remote-Windows-x64-Setup/qBittorrent-Remote-$version-Windows-x64-Setup.exe" "$out/"
for target in ubuntu24.04 ubuntu26.04 ubuntu26.10 debian13; do
    case "$target" in
        ubuntu24.04) revision='1~ubuntu24.04mint22+ppa1' ;;
        ubuntu26.04) revision='1~ubuntu26.04+ppa1' ;;
        ubuntu26.10) revision='1~ubuntu26.10+ppa1' ;;
        debian13) revision='1~debian13' ;;
    esac
    package="qbittorrent-remote_${version}-$revision"
    binary="$artifacts/qbittorrent-remote-deb-$target"
    source="$artifacts/qbittorrent-remote-source-$target"
    verify "$binary"
    verify "$source"
    cmp "$source/$orig" "$out/$orig"
    cp "$binary/${package}_amd64.deb" "$out/"
    bundle=("$orig" "$package.dsc" "$package.debian.tar.xz" "${package}_source.changes" "${package}_source.buildinfo" SHA256SUMS)
    for name in "${bundle[@]}"; do test -s "$source/$name"; done
    tar -czf "$out/qbittorrent-remote-$version-$target-source.tar.gz" -C "$source" "${bundle[@]}"
done
printf 'tag=v%s\ncommit=%s\n' "$version" "$commit" > "$out/BUILD-INFO.txt"
(cd "$out" && sha256sum -- * > SHA256SUMS && sha256sum -c SHA256SUMS)

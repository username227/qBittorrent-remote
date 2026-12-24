# Prepare a release

Use a plain numeric version (for example `0.9.1`). The CMake project
version, release notes in `docs/releases/<version>.md`, and tag must agree.

1. Merge and review the release preparation changes.
2. In Actions → Prepare Release, select the intended branch and enter
   `v0.9.1` with **Create draft** unchecked. This rehearsal runs the
   full release build and validation without creating a release or tag.
3. After review, tag the exact master commit (e.g. `git tag -a v0.9.1 -m "v0.9.1"`
   and `git push origin v0.9.1`).
4. Run Prepare Release on master with **Create draft** checked. It requires
   the existing tag to resolve to a commit in the selected master history.
   Release assets are built from the tag, not the workflow revision, so
   later CI-only or documentation changes do not require moving a tag.
5. Review the generated draft, assets, checksums and installed application.
   Publish manually when ready. Keep the GitHub prerelease flag **off**
   for plain numeric tags; the Windows updater checks tag/flag consistency.

Both modes run the offline and native CTest suites, Windows installer
scope/upgrade verification, Debian/Ubuntu source and native package builds
and fresh install tests, and a native Arch package build/install check.
The rehearsal's generated assets are not a public release.

## Assets

The draft release and its SHA256SUMS contain only the public assets:
- Windows x64 NSIS installer (unsigned).
- Arch x86_64 package.
- Native amd64 Debian 13, Ubuntu 24.04, Ubuntu 26.04 and Ubuntu 26.10 packages.
- Common Git source archive.

The separate prepared-release Actions artifact retains the complete build
outputs, including stable PKGBUILD and SRCINFO, unsigned distribution
source bundles, BUILD-INFO.txt (exact Git commit), and its own SHA256SUMS.
These preparation files are not attached to the draft release.

## Launchpad PPA

Extract each Ubuntu source bundle into its own directory. Verify
`sha256sum -c SHA256SUMS` before signing. The source archive is identical
across the three series; the .dsc, .debian.tar.xz, .changes and .buildinfo
are specific to the series. The existing distribution revisions are retained.

On a machine with the maintainer's registered Launchpad signing key,
`devscripts` and `dput` installed, run separately in each extracted directory:

```sh
debsign -k YOUR_KEY_ID qbittorrent-remote_*_source.changes
dput ppa:plenty-boot4220/qbittorrent-remote qbittorrent-remote_*_source.changes
```

Inspect the changes file first and confirm the correct series (noble,
resolute or stonking). Signing changes the checksums of the signed metadata; do not
reuse the unsigned SHA256SUMS afterward. Verify Launchpad accepts and
builds all uploads before advertising the PPA. Never upload the Debian
Trixie source bundle to the Ubuntu PPA. No signing keys are used by CI.

The stable Arch recipe refers to the GitHub release source asset; upload
to the AUR separately only after the corresponding release is published.
The development `-git` recipe remains separate.

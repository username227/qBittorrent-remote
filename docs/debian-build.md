# Debian and Ubuntu packaging

The same CMake installation and CTest workflows used on Arch and Windows
are used to produce distribution-native Debian packages. No local
BitTorrent engine or bundled Qt installation is introduced.

Validated native packaging targets (amd64): Ubuntu 24.04 (Noble),
Ubuntu 26.04 (Resolute), and Debian 13 (Trixie). Mint 22 and LMDE 7 use
the Noble and Trixie bases respectively but have not been independently
certified.

The Debian and Ubuntu native packages workflow exports the exact Git
checkout, builds an unsigned Debian source package, extracts it and
builds the binary with debhelper, and exercises the CTest suite. It
uploads the binary and source package artifacts with SHA256SUMS.
A separate clean-container job verifies APT dependencies, installed
paths, X11 GUI startup and removal.

CMake remains the sole application build/install definition. Debhelper
derives the shared-library dependencies from the target distribution;
the control file adds required Qt platform and SVG plugins. Secure
credential storage is required at build time.

The Ubuntu source package validates the format needed for Launchpad.
CI versions contain a commit identifier and are **not release packages**.
Do not sign or upload them to a public PPA. The manual Prepare Release
workflow produces release-versioned unsigned source bundles for both
Ubuntu series, using the same original source archive. See
[release preparation](release-preparation.md) for signing and upload.
No workflow automatically publishes packages to Launchpad.

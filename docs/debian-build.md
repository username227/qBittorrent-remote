# Debian and Ubuntu packaging

The same CMake installation and CTest workflows used on Arch and Windows
are used to produce distribution-native Debian packages. No local
BitTorrent engine or bundled Qt installation is introduced.

Initial validation targets (amd64): Ubuntu 26.04 (Resolute) and Debian 13
(Trixie, also the basis of LMDE 7). Ubuntu 24.04 (Noble, the base of
Mint 22) is an experimental third target: the Qt minimum is lowered to
6.4 for compilation and full CTest evaluation. Do not advertise support
until the results have been reviewed and accepted.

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
Do not sign or upload them to a public PPA. Tagged beta/stable source
preparation, signing and upload are separate release steps. No workflow
here publishes packages, creates releases, or installs packages on the
maintainer's computer.

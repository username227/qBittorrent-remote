# Interface translations

English is the original interface language. Other bundled catalogs are
experimental until reviewed by fluent speakers. They are never selected
automatically. Choose **View → Language…**, then restart the application.
Untranslated strings remain in English. This does not change the language
or configuration of a remote server.

## Contributing and testing

Install Qt 6 Linguist tools (on Arch: qt6-tools; on Debian/Ubuntu:
qt6-tools-dev and qt6-l10n-tools; on MSYS2 UCRT64: mingw-w64-ucrt-x86_64-qt6-tools).
Configure CMake normally, then run:

    cmake --build --preset dev --target update_remote_translations

This runs Qt's lupdate on the actual compiled application sources. The
English catalog in translations/qbittorrent-remote_en.ts is an initial
template; refresh it with the above command before translating.
Copy it to a new locale file, set its language in Qt Linguist, translate
messages, and release a compiled .qm catalog (File → Release).
Name it qbittorrent-remote_<locale>.qm.

Open View → Language… → Open translations folder, place the file there,
then reopen the language dialog. Select the entry marked External and
restart. External catalogs are local, explicit opt-in and never replace
bundled translations. To return to English, choose English and restart.
Do not install translation files from sources you do not trust.

Submit the reviewed .ts (not .qm) through GitHub. Preserve placeholders
(%1, %2, %n), rich-text markup and keyboard mnemonics. Review strings
in the actual application, including destructive actions, TLS trust,
remote path mappings and server preferences. Do not alter protocol
values, identifiers or settings keys. Missing or unsafe translations
should remain unfinished.

Bundled catalogs reuse contextually matching translations from upstream
qBittorrent, with attribution per catalog. Application-specific initial
translations are AI-assisted and not yet human-reviewed. Qt Linguist
tools are build-time dependencies; bundled catalogs are embedded in
the executable, not a new runtime package dependency.

The initial catalogs cover part of the interface, including upstream
widgets, transfer table, connection and language controls, and additional
remote workflows. They are not complete translations. The English seed
is provisional; use Qt's update target to extract the actual context and
source keys. On the localization feature branch, Arch CI publishes the
regenerated catalogs as a development artifact after the native tests.
Review the extracted keys and translate remaining entries before declaring
coverage complete.

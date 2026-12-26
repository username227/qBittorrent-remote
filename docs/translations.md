# Interface translations

English is the original interface language. Other bundled catalogs are
experimental until reviewed by fluent speakers. They are never selected
automatically. Choose **Preferences → Behavior → Interface → Language**, then restart the application.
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

Open Preferences → Behavior → Interface → Open translations folder, place the file there,
then reopen Preferences. Select the entry marked External and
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
tools and the Qt framework translation packages (qt6-translations on Arch, qt6-translations-l10n on Debian/Ubuntu, mingw-w64-ucrt-x86_64-qt6-translations on MSYS2) are build-time dependencies; bundled catalogs are embedded in
the executable, not a new runtime package dependency.

All twelve experimental catalogs have entries for all 2,269 nonempty Qt-extracted source/context keys. The original extraction contained one empty, non-text key, which is excluded. Upstream and previous translations are retained when structurally valid; remaining entries use AI-assisted translation, including the MIT-licensed Meta M2M-100 model (facebook/m2m100_418M, revision 55c2e61bbf05dfb8d7abccdc3fae6fc8512fd636). Catalog coverage, placeholders, rich-text tags, line breaks, mnemonic counts and plural forms are checked automatically. An additional AI review checked all 723 entries identical to their English source and all 122 case- or punctuation-only matches containing Latin words. In total, 143 entries were corrected, including untranslated prose and a lost negative sign. The 653 remaining exact matches are intentional shared terminology, product names, protocol identifiers, unit/format strings or symbols. The remaining near-matches are valid language-specific spelling, punctuation, or technical terms. This is not human linguistic validation; regional terminology, mnemonic conflicts, safety-critical text and the meaning of other neural outputs still require review. The English fallback remains available for future strings.

The sidebar status table uses explicit Qt extraction markers. The localization workflow checks all thirteen non-All status captions in every bundled locale, as well as standard Qt dialog controls. Native operating-system file choosers may follow the desktop language instead of the application's language.

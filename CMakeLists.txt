cmake_minimum_required(VERSION 3.21)

# Audit evidence tests do not need a compiler, Qt or application binaries.
option(QBT_REMOTE_AUDIT_ONLY "Configure only offline compatibility tooling tests" OFF)
if(QBT_REMOTE_AUDIT_ONLY)
    project(qBittorrentRemoteAudit LANGUAGES NONE)
    include(CTest)
    if(NOT BUILD_TESTING)
        message(FATAL_ERROR "Audit-only configuration requires BUILD_TESTING")
    endif()
    include(cmake/CompatibilityTests.cmake)
    return()
endif()

project(qBittorrentRemote VERSION 0.9.1 LANGUAGES CXX)

# CMake is the sole build definition; CTest is the sole test runner.
set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)
set(CMAKE_AUTOMOC ON)
set(CMAKE_AUTOUIC ON)
set(CMAKE_AUTORCC ON)

include(GNUInstallDirs)
include(CTest)

# Generate build identity at build time so an incremental rebuild after a
# checkout cannot accidentally retain the previous revision.
option(QBT_REMOTE_RELEASE_BUILD "Build an official release without a development revision" OFF)
find_package(Git QUIET)
set(QBT_REMOTE_VERSION_SUFFIX "" CACHE STRING "Optional beta release suffix, e.g. -beta.1")
if(NOT QBT_REMOTE_VERSION_SUFFIX MATCHES "^(-beta(\\.[1-9][0-9]*)?)?$")
    message(FATAL_ERROR "Unsupported qBittorrent Remote version suffix")
endif()
set(QBT_REMOTE_VERSION_HEADER "${CMAKE_CURRENT_BINARY_DIR}/generated/RemoteBuildVersion.h")
add_custom_target(qbt_remote_build_version ALL
    COMMAND "${CMAKE_COMMAND}"
        "-DREPO_DIR=${PROJECT_SOURCE_DIR}"
        "-DOUTPUT=${QBT_REMOTE_VERSION_HEADER}"
        "-DVERSION=${PROJECT_VERSION}${QBT_REMOTE_VERSION_SUFFIX}"
        "-DGIT_EXECUTABLE=${GIT_EXECUTABLE}"
        "-DRELEASE_BUILD=${QBT_REMOTE_RELEASE_BUILD}"
        -P "${PROJECT_SOURCE_DIR}/cmake/GenerateBuildVersion.cmake"
    BYPRODUCTS "${QBT_REMOTE_VERSION_HEADER}"
    VERBATIM
)

# SVG icons from the bundled qBittorrent UI require the QtSvg icon-engine
# plugin on every platform. Make the dependency explicit so missing SVG
# support fails at configure time rather than silently hiding all icons.
find_package(Qt6 6.4 REQUIRED COMPONENTS Core Widgets Network Svg Multimedia LinguistTools)
find_package(Threads REQUIRED)
if(UNIX AND NOT APPLE)
    find_package(Qt6 6.4 REQUIRED COMPONENTS DBus)
endif()

# Optional cross-platform OS credential vault: libsecret/Secret Service,
# Windows Credential Manager or macOS Keychain. Never allow plaintext fallback.
find_package(Qt6Keychain QUIET)
# QtKeychain exports 'qt6keychain' on Arch and most distributions.
# Some packages provide a namespaced target; support either without forcing
# any particular Linux keyring provider or system library.
if(Qt6Keychain_FOUND AND TARGET qt6keychain)
    set(QBT_REMOTE_KEYCHAIN_TARGET qt6keychain)
elseif(Qt6Keychain_FOUND AND TARGET Qt6Keychain::Qt6Keychain)
    set(QBT_REMOTE_KEYCHAIN_TARGET Qt6Keychain::Qt6Keychain)
endif()

option(QBT_REMOTE_REQUIRE_KEYCHAIN
    "Fail configuration if secure QtKeychain support is unavailable" OFF)
if(QBT_REMOTE_REQUIRE_KEYCHAIN AND NOT QBT_REMOTE_KEYCHAIN_TARGET)
    message(FATAL_ERROR
        "This build requires QtKeychain; install the Qt 6 QtKeychain development package.")
endif()

if(QBT_REMOTE_KEYCHAIN_TARGET)
    message(STATUS "QtKeychain found: secure Remember password available")
else()
    message(STATUS "Secure QtKeychain target unavailable: Remember password disabled")
endif()

# Compile stable identities from the pinned release lock, not a second
# hand-maintained list. No runtime JSON dependency.
set(compatibility_release_lock "${PROJECT_SOURCE_DIR}/docs/compatibility/releases.lock.json")
set_property(DIRECTORY APPEND PROPERTY CMAKE_CONFIGURE_DEPENDS "${compatibility_release_lock}")
file(READ "${compatibility_release_lock}" compatibility_release_json)
string(JSON compatibility_release_count LENGTH "${compatibility_release_json}" releases)
if(compatibility_release_count LESS 1)
    message(FATAL_ERROR "Empty compatibility release lock")
endif()
math(EXPR compatibility_release_last "${compatibility_release_count} - 1")
set(compatibility_release_rows "")
set(compatibility_release_versions "")
foreach(i RANGE 0 ${compatibility_release_last})
    string(JSON version GET "${compatibility_release_json}" releases ${i} version)
    if(NOT version MATCHES "^[0-9]+\\.[0-9]+\\.[0-9]+(\\.[0-9]+)?$"
            OR version IN_LIST compatibility_release_versions)
        message(FATAL_ERROR "Invalid or duplicate stable release in lock: ${version}")
    endif()
    list(APPEND compatibility_release_versions "${version}")
    string(APPEND compatibility_release_rows "    \"${version}\",\n")
endforeach()
file(MAKE_DIRECTORY "${CMAKE_CURRENT_BINARY_DIR}/generated")
file(CONFIGURE OUTPUT "${CMAKE_CURRENT_BINARY_DIR}/generated/KnownServerReleases.h"
    CONTENT "#pragma once\nnamespace Remote {\ninline constexpr const char *KnownServerReleases[] = {\n@compatibility_release_rows@};\n}\n"
    @ONLY)

add_library(qbittorrent_remote_core STATIC
    src/app/Diagnostics.cpp
    src/app/Diagnostics.h
    src/app/SingleInstance.cpp
    src/app/SingleInstance.h
    src/api/ServerAddress.cpp
    src/api/ServerAddress.h
    src/api/ServerProfile.cpp
    src/api/ServerProfile.h
    src/api/PathMappingStore.cpp
    src/api/PathMappingStore.h
    src/api/TorrentMetadataReader.cpp
    src/api/TorrentMetadataReader.h
    src/api/ServerCapabilities.cpp
    src/api/ServerCapabilities.h
    src/api/TorrentInfoHash.h
    src/api/RemoteSession.cpp
    src/api/RemoteSession.h
    src/api/CredentialVault.cpp
    src/api/CredentialVault.h
)
target_include_directories(qbittorrent_remote_core PUBLIC
    "${PROJECT_SOURCE_DIR}/src"
    PRIVATE "${CMAKE_CURRENT_BINARY_DIR}/generated"
)
target_link_libraries(qbittorrent_remote_core PUBLIC Qt6::Core Qt6::Network)
if(QBT_REMOTE_KEYCHAIN_TARGET)
    target_link_libraries(qbittorrent_remote_core PUBLIC ${QBT_REMOTE_KEYCHAIN_TARGET})
    target_compile_definitions(qbittorrent_remote_core PRIVATE
        QBT_REMOTE_WITH_KEYCHAIN=1)
endif()

# Shared by the real application and CTest GUI workflows.
add_library(qbittorrent_remote_gui STATIC
    src/gui/GuiDiagnostics.cpp
    src/gui/GuiDiagnostics.h
    src/gui/MainWindow.cpp
    src/gui/Localization.cpp
    src/gui/Localization.h
    src/gui/MainWindowLock.cpp
    src/gui/MainWindow.h
    src/gui/WindowsUpdateDialog.cpp
    src/gui/WindowsUpdateDialog.h
    src/gui/CompletionNotifier.cpp
    src/gui/CompletionNotifier.h
    src/gui/completion_sounds.qrc
    src/gui/ConnectionDialog.cpp
    src/gui/ConnectionDialog.h
    src/gui/RemotePreferencesDialog.cpp
    src/gui/RemotePreferencesDialog.h
    src/gui/RemoteBanListDialog.cpp
    src/gui/RemoteBanListDialog.h
    src/gui/RemoteRssDialog.cpp
    src/gui/RemoteRssDialog.h
    src/gui/banlistoptionsdialog.ui
    src/gui/RemoteCategoryDialog.cpp
    src/gui/RemoteCategoryDialog.h
    src/gui/remotetorrentcategorydialog.ui
    src/gui/RemoteSpeedLimitsDialog.cpp
    src/gui/RemoteSpeedLimitsDialog.h
    src/gui/upstream/layouts/speedlimitdialog.ui
    src/gui/RemoteAddTorrentDialog.cpp
    src/gui/RemoteAddTorrentDialog.h
    src/gui/RemoteTorrentCreatorDialog.cpp
    src/gui/RemoteTorrentCreatorDialog.h
    src/gui/remotetorrentcreatordialog.ui
    src/gui/RemoteStatisticsDialog.cpp
    src/gui/RemoteStatisticsDialog.h
    src/gui/remotestatisticsdialog.ui
    src/gui/RemoteCookiesDialog.cpp
    src/gui/RemoteCookiesDialog.h
    src/gui/remotecookiesdialog.ui
    src/gui/RemoteExecutionLogWidget.cpp
    src/gui/RemoteExecutionLogWidget.h
    src/gui/remoteexecutionlogwidget.ui
    src/gui/RemoteTrackerEntriesDialog.cpp
    src/gui/RemoteTrackerEntriesDialog.h
    src/gui/RemoteTorrentContentLayoutDialog.cpp
    src/gui/RemoteTorrentContentLayoutDialog.h
    src/gui/remotecontentlayoutdialog.ui
    src/gui/RemoteTorrentShareLimitsWidget.cpp
    src/gui/RemoteTorrentShareLimitsWidget.h
    src/gui/remotetorrentsharelimitswidget.ui
    src/gui/RemoteTorrentOptionsDialog.cpp
    src/gui/RemoteTorrentOptionsDialog.h
    src/gui/remotetorrentoptionsdialog.ui
    src/gui/trackerentriesdialog.ui
    src/gui/RemoteFileSystemPathComboEdit.cpp
    src/gui/RemoteFileSystemPathComboEdit.h
    src/gui/RemoteFileDialog.cpp
    src/gui/RemoteFileDialog.h
    src/gui/RemoteTorrentContentWidget.cpp
    src/gui/RemoteTorrentContentWidget.h
    src/gui/addnewtorrentdialog.ui
    src/gui/optionsdialog.ui
    src/gui/FilterSidebar.cpp
    src/gui/FilterSidebar.h
    src/gui/TorrentModel.cpp
    src/gui/TorrentModel.h
    src/gui/TorrentDetailsWidget.cpp
    src/gui/TorrentDetailsWidget.h
    src/gui/MappedContentTreeWidget.cpp
    src/gui/MappedContentTreeWidget.h
    src/gui/remotepropertieswidget.ui
    src/gui/ServerPane.cpp
    src/gui/ServerPane.h
    src/gui/upstream/transferlistfilterswidgetitem.cpp
    src/gui/upstream/transferlistfilterswidgetitem.h
    src/gui/upstream/proptabbar.cpp
    src/gui/upstream/proptabbar.h
    src/gui/upstream/progressbarpainter.cpp
    src/gui/upstream/progressbarpainter.h
    src/gui/upstream/transferlistdelegate.cpp
    src/gui/upstream/transferlistdelegate.h
    src/gui/upstream/hidabletabwidget.cpp
    src/gui/upstream/hidabletabwidget.h
    src/gui/upstream/mainwindow.ui
    src/gui/upstream/qbittorrent_icons.qrc
)
target_include_directories(qbittorrent_remote_gui PUBLIC
    "${PROJECT_SOURCE_DIR}/src"
)
add_dependencies(qbittorrent_remote_gui qbt_remote_build_version)
target_include_directories(qbittorrent_remote_gui PUBLIC "${CMAKE_CURRENT_BINARY_DIR}/generated")
set_target_properties(qbittorrent_remote_gui PROPERTIES
    AUTOUIC_SEARCH_PATHS "${PROJECT_SOURCE_DIR}/src/gui/upstream;${PROJECT_SOURCE_DIR}/src/gui/upstream/layouts"
)
target_link_libraries(qbittorrent_remote_gui PUBLIC qbittorrent_remote_core Qt6::Widgets Qt6::Svg Qt6::Multimedia PRIVATE Threads::Threads)
if(UNIX AND NOT APPLE)
    target_link_libraries(qbittorrent_remote_gui PRIVATE Qt6::DBus)
    target_compile_definitions(qbittorrent_remote_gui PRIVATE QBT_REMOTE_WITH_DBUS=1)
endif()

# Compile checked-in Qt catalogs and embed them in the native application.
file(GLOB remote_ts CONFIGURE_DEPENDS "${PROJECT_SOURCE_DIR}/translations/qbittorrent-remote_*.ts")
qt_add_lrelease(qbittorrent_remote_gui TS_FILES ${remote_ts}
    QM_FILES_OUTPUT_VARIABLE remote_qm OPTIONS -nounfinished)
qt_add_resources(qbittorrent_remote_gui "remote_translations"
    PREFIX "/i18n" BASE "${CMAKE_CURRENT_BINARY_DIR}" FILES ${remote_qm})
# Embed Qt's own widget translations so every supported package has the
# same standard dialog labels, without relying on the desktop locale.
get_target_property(remote_qmake Qt6::qmake IMPORTED_LOCATION)
execute_process(COMMAND "${remote_qmake}" -query QT_INSTALL_TRANSLATIONS
    OUTPUT_VARIABLE remote_qt_translation_dir OUTPUT_STRIP_TRAILING_WHITESPACE
    RESULT_VARIABLE remote_qt_translation_result)
if(NOT remote_qt_translation_result EQUAL 0)
    message(FATAL_ERROR "Cannot locate Qt framework translations")
endif()
set(remote_qt_qm)
foreach(locale de fr es pt_BR it ru pl zh_CN zh_TW ja ko tr)
    set(qm "${remote_qt_translation_dir}/qtbase_${locale}.qm")
    if(NOT EXISTS "${qm}")
        message(FATAL_ERROR "Missing ${qm}; install the Qt 6 translations package")
    endif()
    list(APPEND remote_qt_qm "${qm}")
endforeach()
qt_add_resources(qbittorrent_remote_gui "remote_qt_translations"
    PREFIX "/qt-i18n" BASE "${remote_qt_translation_dir}" FILES ${remote_qt_qm})
get_target_property(remote_gui_sources qbittorrent_remote_gui SOURCES)
get_target_property(remote_core_sources qbittorrent_remote_core SOURCES)
list(FILTER remote_gui_sources INCLUDE REGEX "^src/")
list(FILTER remote_core_sources INCLUDE REGEX "^src/")
add_custom_target(update_remote_translations
    COMMAND Qt6::lupdate ${remote_gui_sources} ${remote_core_sources} src/main.cpp
        -locations none -ts ${remote_ts}
    WORKING_DIRECTORY "${PROJECT_SOURCE_DIR}" VERBATIM)

if(WIN32)
    target_link_libraries(qbittorrent_remote_gui PRIVATE shell32)
    enable_language(RC)
    set(QBT_WINDOWS_ICON_PATH "${PROJECT_SOURCE_DIR}/src/gui/icons/qbittorrent.ico")
    set(QBT_REMOTE_WINDOWS_ICON_RESOURCE "${CMAKE_CURRENT_BINARY_DIR}/qbittorrent-remote-icon.rc")
    configure_file(packaging/windows/icon.rc.in "${QBT_REMOTE_WINDOWS_ICON_RESOURCE}" @ONLY)
endif()

qt_add_executable(qbittorrent-remote
    src/main.cpp
    ${QBT_REMOTE_WINDOWS_ICON_RESOURCE}
)
add_dependencies(qbittorrent-remote qbt_remote_build_version)
target_link_libraries(qbittorrent-remote PRIVATE
    qbittorrent_remote_core
    qbittorrent_remote_gui
)
set_target_properties(qbittorrent-remote PROPERTIES
    WIN32_EXECUTABLE TRUE
    MACOSX_BUNDLE TRUE
)

install(TARGETS qbittorrent-remote
    BUNDLE DESTINATION .
    RUNTIME DESTINATION "${CMAKE_INSTALL_BINDIR}"
)

if(CMAKE_SYSTEM_NAME STREQUAL "Linux")
    # A single application identity for launchers, MIME handlers and icon themes.
    # The existing teal artwork is also the application's in-window icon.
    install(FILES packaging/linux/qbittorrent-remote.desktop
        DESTINATION "${CMAKE_INSTALL_DATADIR}/applications")
    install(FILES src/gui/icons/qbittorrent-tray.svg
        DESTINATION "${CMAKE_INSTALL_DATADIR}/icons/hicolor/scalable/apps"
        RENAME qbittorrent-remote.svg)
endif()

if(BUILD_TESTING)
    find_package(Qt6 6.4 REQUIRED COMPONENTS Test)
    include(cmake/CompatibilityTests.cmake)
    add_executable(qbittorrent_remote_localization_test tests/test_localization_workflow.cpp)
    target_link_libraries(qbittorrent_remote_localization_test PRIVATE qbittorrent_remote_gui Qt6::Test)
    file(MAKE_DIRECTORY "${CMAKE_CURRENT_BINARY_DIR}/Testing/qt-workflows")
    add_test(NAME interface_language_workflow COMMAND qbittorrent_remote_localization_test
        -o "-,txt" -o "${CMAKE_CURRENT_BINARY_DIR}/Testing/qt-workflows/interface_language_workflow.txt,txt")
    set_tests_properties(interface_language_workflow PROPERTIES
        ENVIRONMENT "QT_QPA_PLATFORM=offscreen" TIMEOUT 45 LABELS "functional")

    # Tests exercise user-visible workflows, not implementation units
    # or hard-coded protocol inputs. All tests run through CTest.
    # One linked executable; each CTest entry starts its own process and
    # selects the original QtTest suite (and optional test methods).
    add_executable(qbittorrent_remote_tests
        tests/workflow_main.cpp
        tests/test_window_workflow.cpp
        tests/test_profile_workflow.cpp
        tests/test_preferences_workflow.cpp
        tests/test_add_torrent_workflow.cpp
        tests/test_sidebar_filter_workflow.cpp
        tests/test_details_sorting_workflow.cpp
        tests/test_torrent_context_menu_workflow.cpp
        tests/test_connection_workflow.cpp
        tests/test_tls_trust_workflow.cpp
    )
    # CI test drivers are large QtTest translation units, not production
    # code. Keep the linked application libraries at normal Release flags.
    option(QBT_REMOTE_FAST_TEST_BUILD "Reduce optimization of Windows CI test drivers" OFF)
    if(QBT_REMOTE_FAST_TEST_BUILD AND MINGW AND CMAKE_CXX_COMPILER_ID STREQUAL "GNU")
        target_compile_options(qbittorrent_remote_tests PRIVATE $<$<CONFIG:Release>:-O1>)
    endif()
    target_compile_definitions(qbittorrent_remote_tests PRIVATE
        QBT_COMPATIBILITY_RELEASE_LOCK="${compatibility_release_lock}")
    target_link_libraries(qbittorrent_remote_tests PRIVATE
        qbittorrent_remote_gui
        Qt6::Test
        Qt6::Network
    )
    file(MAKE_DIRECTORY "${CMAKE_CURRENT_BINARY_DIR}/Testing/qt-workflows")
    # Isolate the real-window lock workflow: it deliberately changes native
    # focus and quits the application, unlike independent offscreen tests.
    set(window_workflow_methods
        opensAndExitsThroughTheMenu
        bundledSvgIconsRenderOnToolbarAndSidebar
        windowsUpdateMenuMatchesPlatform
        updateDialogVerifiesReleaseBeforeLaunch
        savedTrayStyleRendersReadableArtworkAcrossThemes
        userCanHideAndRestoreFiltersSidebar
        userCanHideAndRestoreToolbar)
    if(WIN32)
        list(APPEND window_workflow_methods windowsSidebarUsesCompactIconAndFontAwareRows)
    endif()
    add_test(NAME window_open_and_quit COMMAND qbittorrent_remote_tests window
        ${window_workflow_methods}
        -o "-,txt" -o "${CMAKE_CURRENT_BINARY_DIR}/Testing/qt-workflows/window_open_and_quit.txt,txt")
    add_test(NAME window_interface_lock_workflow COMMAND qbittorrent_remote_tests window
        interfaceLockSurvivesRestartWithoutTray
        -o "-,txt" -o "${CMAKE_CURRENT_BINARY_DIR}/Testing/qt-workflows/window_interface_lock_workflow.txt,txt")
    set_tests_properties(window_interface_lock_workflow PROPERTIES
        RUN_SERIAL TRUE TIMEOUT 90 LABELS "functional")
    set_tests_properties(window_open_and_quit PROPERTIES TIMEOUT 90)
    add_test(NAME server_profile_management COMMAND qbittorrent_remote_tests profile)
    add_test(NAME native_preferences_and_remote_paths COMMAND qbittorrent_remote_tests preferences)
    add_test(NAME native_add_torrent_and_path_mapping COMMAND qbittorrent_remote_tests add_torrent)
    set_tests_properties(native_add_torrent_and_path_mapping PROPERTIES TIMEOUT 75)
    add_test(NAME combined_sidebar_filter_workflow COMMAND qbittorrent_remote_tests sidebar_filter)
    add_test(NAME detail_tables_sorting_workflow COMMAND qbittorrent_remote_tests details_sorting)
    add_test(NAME torrent_context_menu_workflow COMMAND qbittorrent_remote_tests torrent_context_menu)

    # Keep the shared authenticated HTTP fixture and its independent
    # logical groups; a stalled dialog must not block other groups.
    set(remote_workflow_methods "")
    # GUI QtTest processes on Windows do not always forward their console
    # output to CTest. Each independent group also writes a durable log.
    function(add_remote_workflow_group name timeout)
        foreach(method IN LISTS ARGN)
            if(method IN_LIST remote_workflow_methods)
                message(FATAL_ERROR "Remote workflow registered twice: ${method}")
            endif()
            list(APPEND remote_workflow_methods "${method}")
        endforeach()
        set(remote_workflow_methods "${remote_workflow_methods}" PARENT_SCOPE)
        add_test(NAME ${name} COMMAND qbittorrent_remote_tests connection ${ARGN}
            -o "-,txt" -o "${CMAKE_CURRENT_BINARY_DIR}/Testing/qt-workflows/${name}.txt,txt")
        set_tests_properties(${name} PROPERTIES
            TIMEOUT ${timeout}
            LABELS "remote;functional"
            ENVIRONMENT "QT_QPA_PLATFORM=offscreen"
        )
    endfunction()

    add_remote_workflow_group(remote_authentication_workflow 60
        connectionDialogGeometryUsesSameQSettingsFile
        userCanConnectAndDisconnect
        userCanRememberAndReusePasswordWithoutSavingPlaintext
        removingSavedServerForgetsItsProtectedCredential
        userCanConnectWithBlankPasswordWhenServerPermitsIt
        startupConnectsOnlyOptedInProfilesUsingProtectedCredentials
        userSeesAuthenticationFailure
        modernServerLoginAndPreferencesAcceptNoContent
    )

    add_remote_workflow_group(remote_tab_reconnect_workflow 90
        serverTabReconnectUsesVerifiedCredentials
    )

    add_remote_workflow_group(remote_automatic_reconnect_workflow 90
        automaticReconnectAfterTransportLoss
        automaticReconnectStops
    )

    add_remote_workflow_group(remote_historical_connection_workflow 120
        historicalCategorySynchronization
        historicalLoginFailures
        incompatibleApiAndOlderServerWarning
        categoryShareLimitsAtCreationBoundary
        historicalCategoryWhitespacePreservesIdentity
    )
    add_remote_workflow_group(remote_historical_sync_envelope_workflow 120
        historicalSyncMembershipAndRollover
        malformedMainDataIsNotApplied
        historicalPeerCountryAndRecovery
    )
    add_remote_workflow_group(remote_historical_session_and_statistics_workflow 90
        historicalStatisticsAvailability
        historicalSessionExpiryIsolation
    )

    add_remote_workflow_group(remote_compatibility_capabilities_workflow 90
        lockedReleaseCapabilityPolicy
        historicalRssPreferencesAndApiKeyDispatch
        mixedHistoricalCapabilityDispatch
        historicalTorrentShareLimitWrites
    )

    add_remote_workflow_group(remote_server_isolation_workflow 120
        mainWindowAndEachServerRestoreNativeLayout
        simultaneousServersHaveIndependentTabsAndKeepPolling
        nativeStatisticsTracksIndependentServerSnapshots
        nativeMenuActionsFollowServerSessionState
        queueControlsFollowSelectedServerCapability
        nativeCookiesEditOnlySelectedServer
        nativeExecutionLogUsesIndependentCursorsAndFilters
        historicalRssAndLogGuiCompatibility
        optionalTabCloseButtonsAndServerOrderStaySynchronized
    )

    add_remote_workflow_group(remote_interface_lock_workflow 90
        interfaceLockPreservesSessionsAndDefersExternalOpen
    )

    add_remote_workflow_group(remote_tray_workflow 60
        nativeTrayMenuControlsRemoteSessionAndSpeedLimitsWhileHidden
        nativeTrayMenuTracksTheSelectedServerWithoutCrossServerCommands
        toolbarAndStatusbarRemainEnabledAfterHiddenWindowExit
        corruptedOldToolbarSettingsRecoverOnce
    )

    add_remote_workflow_group(remote_status_bar_workflow 60
        statusBarFieldsStayFixedDuringAuthenticatedRateUpdates
        nativeStatusBarShowsSelectedServerTotalsLimitsAndExternalAddresses
        statusBarAllowsHalfScreenWindowTiling
    )

    add_remote_workflow_group(remote_completion_notification_workflow 90
        completionNotificationsFollowLiveServerTransitionsAndLocalPreferences
    )

    add_remote_workflow_group(remote_transfer_presentation_workflow 60
        globalFontSizeKeepsTorrentListAsFloorAndPersists
        liveTorrentRowsFollowFullUpdatesPatchesAndRemovals
        liveTorrentSwarmCountsHonorHideZeroAndIncrementalSync
        nativeTransferPresentationShowsUpstreamProgressAndAvailability
        transferDragSelectionIncludesRowsFromBlankSpace
        historicalTorrentStatePresentation
        historicalTorrentNumericPresentation
        historicalTorrentIdentityPresentation
        longTorrentNameUsesAvailableWidthWithoutWrapping
        nearCompleteTorrentNeverDisplaysFullProgress
        upstreamTorrentStateColorsSurviveStalledAndQueuedStates
        trackerHealthReadsAreScopedAndPreserveIndividualErrors
        singleTrackerErrorsScaleWithoutIndividualRequests
    )

    add_remote_workflow_group(remote_serial_addition_workflow 60
        queuedAddTorrentDialogsRememberAcceptedPaths
    )

    add_remote_workflow_group(remote_torrent_addition_workflow 90
        remoteBrowserNavigatesAuthenticatedServerPaths
        torrentAdditionResponseContracts
        historicalUrlAddFailureOutcome
        torrentFileUploadPreservesBinaryMetadata
        userDropsTorrentFilesAndMagnetIntoNativeTransferView
        externalFileOpenReusesExistingWindowAndWaitsForAuthentication
        userCanSelectSevenTorrentFilesAndUploadOneAuthenticatedBatch
        duplicateTorrentOffersTrackerMergeThroughNativeGui
        privateTorrentsNeverOfferOrSendTrackerMerge
        historicalAddOptionsRespectServerVersion
        nativeAddUnreadableDefaults
        nativeAddManagementDefaults
        nativeAddIncompletePathDefaults
        nativePreAddLinkMetadataPreview
        nativePreAddLocalTorrentPriorities
        nativeAddTorrentOptionsUseAuthenticatedServerApi
    )

    add_remote_workflow_group(remote_torrent_creator_workflow 75
        nativeTorrentCreatorUsesSelectedRemoteServer
        historicalCookieAndCreatorApiCompatibility
    )

    add_remote_workflow_group(remote_file_retrieval_workflow 75
        authenticatedRemoteFileRetrieval
        nativeRemoteFileRetrieval
    )

    add_remote_workflow_group(remote_content_workflow 75
        torrentCommentsUseSelectedServerAndRespectCapability
        trackerTabActionsRespectServerVersionAndPrivateMetadata
        webSeedsUseNativeActionsAndServerReadback
        historicalDetailMutationContracts
        nativeTorrentDetailsUseSelectedRemoteServerAndFilePriorityApis
        contentRefreshPreservesUserFolderExpansion
        contentDragPreferenceIsEnabledAndControlsNativeDragMode
        userDragsOnlyExistingMappedContentAsCopyUris
        incompletePreviewUsesActualMappedStorage
        userOpensMappedRemoteTorrentLocationInDesktopFileManager
        userSetsRemoteLocationUsingActualTorrentContextMenu
        nativeManageContentAndTorrentOptionsChangeServerState
        historicalRateOptionAvailability
        remoteTorrentExportReturnsActualMetadata
    )

    add_remote_workflow_group(remote_torrent_actions_workflow 75
        userQueueSubmenuSendsSelectedTorrentCommandsToAuthenticatedServer
        userForceActionsReachSelectedAuthenticatedRemoteServer
        mixedHistoricalTorrentControlWorkflows
        rejectedTorrentActionDoesNotDisconnectServer
        rejectedIncompletePathCanBeCorrected
        userRenamesSelectedTorrentThroughActualContextMenuAndDialog
        realTorrentActionsUseAuthenticatedServerApis
        automaticTorrentManagementRequiresUserConsent
        doubleClickRequiresKnownTorrentProgressAndState
    )

    add_remote_workflow_group(remote_tracker_workflow 60
        nativeTrackerListEditorReplacesAllSelectedTorrents
        nativeTrackerTierArrowsFollowServerCapability
        privateTrackerAdditionPolicyThroughEditor
    )

    add_remote_workflow_group(remote_sidebar_management_workflow 75
        nativeSidebarMenusManageSelectedServerAndVisibleTorrents
    )

    add_remote_workflow_group(remote_preferences_workflow 60
        remotePreferencesReadApplyVerifyAndCancelOnSelectedServer
        historicalPreferencesFilesystemAndSessionContracts
        rejectedAndIgnoredRemotePreferenceWritesKeepEditsStaged
    )

    add_remote_workflow_group(remote_downloads_preferences_workflow 60
        downloadsSavingManagementUsesSelectedServerAndMappedPaths
        downloadsAdditionDefaultsFollowSelectedServer
        downloadsDialogBehaviorAndDuplicateDefaults
        downloadsBackupsAndWatchedFoldersUseSelectedServer
        downloadsExclusionsFollowSelectedServerCapabilities
        downloadsNotificationsAndProgramsFollowSelectedServer
        localOriginalTorrentDeletionRequiresConfirmedAddition
        legacyBackupDestinationsUseNativeControls
    )

    add_remote_workflow_group(remote_connection_preferences_workflow 60
        connectionProtocolAndListeningPortFollowSelectedServer
        connectionLimitsFollowSelectedServer
        i2pConfigurationFollowsSelectedServerAndBuild
        proxyConfigurationFollowsSelectedServer
        ipFilteringFollowsSelectedServer
    )

    add_remote_workflow_group(remote_webui_preferences_workflow 90
        webUIPreferencesFollowSelectedServer
        directWebUIConnectionTransition)
    add_remote_workflow_group(remote_webui_security_workflow 75
        webUISecurityPolicyTransitions)
    add_remote_workflow_group(remote_webui_dyndns_api_key_workflow 75
        webUIDynamicDNSAndAPIKeyManagement)
    add_remote_workflow_group(remote_advanced_preferences_workflow 90
        advancedRemoteSettingsBulkWorkflow
        advancedServerCapabilitiesWorkflow)
    add_remote_workflow_group(remote_rss_preferences_workflow 60
        rssPreferencesFollowSelectedServer
        rssReaderAndRulesFollowSelectedServer
        rssReaderDoesNotPreventHalfScreenWindowTiling
    )

    add_remote_workflow_group(remote_speed_preferences_workflow 60
        speedPreferencesFollowSelectedServer
    )

    add_remote_workflow_group(remote_bittorrent_preferences_workflow 60
        bitTorrentPrivacyFollowsSelectedServer
    )

    add_remote_workflow_group(remote_bittorrent_queueing_workflow 60
        bitTorrentQueueingFollowsSelectedServer
    )

    add_remote_workflow_group(remote_bittorrent_seeding_limits_workflow 60
        bitTorrentSeedingLimitsFollowSelectedServer
    )

    add_remote_workflow_group(remote_bittorrent_automatic_trackers_workflow 60
        bitTorrentAutomaticTrackersFollowSelectedServer
    )

    # Check the registration against the actual QtTest-discovered functions.
    # Future additions (including remote Preferences) must be assigned to a
    # group rather than silently falling out of the CTest suite.
    add_test(NAME remote_workflow_registration
        COMMAND ${CMAKE_COMMAND}
            "-DTEST_EXECUTABLE=$<TARGET_FILE:qbittorrent_remote_tests>"
            "-DREGISTERED_METHODS=${remote_workflow_methods}"
            -P "${PROJECT_SOURCE_DIR}/tests/check_remote_workflow_registration.cmake"
    )
    set_tests_properties(remote_workflow_registration PROPERTIES
        TIMEOUT 20
        LABELS "remote;registration"
        ENVIRONMENT "QT_QPA_PLATFORM=offscreen"
    )

    # Tests start local TLS endpoints with ephemeral certificates and drive
    # real certificate-decision GUI workflows; no production server involved.
    add_test(NAME certificate_trust_workflow COMMAND qbittorrent_remote_tests tls_trust)
    # A stalled TLS handshake or modal UI must not hang the complete CTest run.
    set_tests_properties(certificate_trust_workflow PROPERTIES TIMEOUT 90)

    if(CMAKE_SYSTEM_NAME STREQUAL "Linux")
        add_test(NAME linux_desktop_installation
            COMMAND ${CMAKE_COMMAND}
                "-DBUILD_DIR=${PROJECT_BINARY_DIR}"
                "-DBUILD_CONFIG=$<CONFIG>"
                "-DINSTALL_DATADIR=${CMAKE_INSTALL_FULL_DATADIR}"
                "-DINSTALL_BINDIR=${CMAKE_INSTALL_FULL_BINDIR}"
                -P "${PROJECT_SOURCE_DIR}/tests/check_linux_desktop_installation.cmake")
        set_tests_properties(linux_desktop_installation PROPERTIES
            TIMEOUT 30 LABELS "packaging;functional")
        set_tests_properties(window_open_and_quit window_interface_lock_workflow server_profile_management native_preferences_and_remote_paths native_add_torrent_and_path_mapping combined_sidebar_filter_workflow detail_tables_sorting_workflow torrent_context_menu_workflow certificate_trust_workflow PROPERTIES
            ENVIRONMENT "QT_QPA_PLATFORM=offscreen"
        )
    endif()
endif()

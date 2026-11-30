find_package(Python3 REQUIRED COMPONENTS Interpreter)
add_test(NAME compatibility_inventory_primitives
    COMMAND "${Python3_EXECUTABLE}" -B "${PROJECT_SOURCE_DIR}/tools/compatibility/test_inventory.py")
add_test(NAME compatibility_inventory_evidence
    COMMAND "${Python3_EXECUTABLE}" -B "${PROJECT_SOURCE_DIR}/tools/compatibility/test_evidence.py")
set_tests_properties(compatibility_inventory_primitives compatibility_inventory_evidence
    PROPERTIES LABELS "compatibility;tooling" TIMEOUT 30)
add_test(NAME compatibility_ci_scope
    COMMAND "${Python3_EXECUTABLE}" -B "${PROJECT_SOURCE_DIR}/.github/scripts/test_ci_scope.py")
set_tests_properties(compatibility_ci_scope PROPERTIES LABELS "compatibility;tooling" TIMEOUT 30)

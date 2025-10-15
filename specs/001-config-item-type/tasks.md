---
description: "Task list for DynamicForm component implementation"
---

# Tasks: 配置驅動的通用表單組件

**Input**: Design documents from `/specs/001-config-item-type/`
**Prerequisites**: plan.md (required), spec.md (required), data-model.md, contracts/, research.md

**Tests**: Test tasks are included as requested in the feature specification (TR-001 to TR-007)

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`
- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Include exact file paths in descriptions

## Path Conventions
- **Single project**: `src/`, `__tests__/` at repository root
- Paths shown below are absolute for this project

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 [P] Install Vitest dependencies: `npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom`
- [X] T002 [P] Create Vitest configuration file at `vitest.config.ts` with jsdom environment, coverage settings, and path alias for `@/`
- [X] T003 [P] Create test setup file at `src/test/setup.ts` importing `@testing-library/jest-dom`
- [X] T004 [P] Add test scripts to `package.json`: `test`, `test:ui`, `test:coverage`
- [X] T005 Create directory structure: `src/components/dynamic-form/` and `__tests__/components/dynamic-form/`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T006 [P] Create TypeScript types file at `src/components/dynamic-form/types.ts` with SelectOption, BaseFieldConfig, InputFieldConfig, SelectFieldConfig, FormConfig (discriminated union), DynamicFormProps, and FormValues types (all with繁體中文 JSDoc)
- [X] T007 [P] Create utility functions file at `src/components/dynamic-form/utils.ts` with `getDefaultValues(config: FormConfig[]): FormValues` and `buildSchema(config: FormConfig[])` functions (繁體中文 JSDoc)
- [X] T008 [P] Create validation helper at `src/components/dynamic-form/validateConfig.ts` for checking duplicate names, empty options, and unsupported types (with development/production environment detection using `import.meta.env.DEV`)

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - 基本表單渲染與提交 (Priority: P0 - MVP) 🎯

**Goal**: 開發者能透過配置物件快速建立可提交的表單，支援 input 和 select 欄位類型

**Independent Test**: 可透過傳入配置物件、填寫表單、點擊提交，驗證表單是否正確渲染並呼叫 onSubmit 回調函數

### Tests for User Story 1 ⚠️

**NOTE**: Write these tests FIRST, ensure they FAIL before implementation (TDD approach as required by Testing Requirements)

- [X] T009 [P] [US1] Create test file at `__tests__/components/dynamic-form/DynamicForm.test.tsx` with test setup (imports, describe block)
- [X] T010 [P] [US1] Write test: "渲染包含兩個 input 欄位的表單" - verify two input fields with correct labels are rendered
- [X] T011 [P] [US1] Write test: "渲染包含一個 select 欄位及選項的表單" - verify select field with all options is rendered
- [X] T012 [P] [US1] Write test: "渲染混合 input 和 select 欄位" - verify fields are rendered in configuration order
- [X] T013 [P] [US1] Write test: "表單提交時呼叫 onSubmit 回調" - fill form, click submit, verify onSubmit receives correct data object
- [X] T014 [P] [US1] Write test: "欄位顯示初始值" - verify fields display defaultValue from configuration
- [X] T015 [P] [US1] Write test: "欄位顯示 placeholder" - verify input/select shows placeholder text

### Implementation for User Story 1

- [X] T016 [US1] Create main component file at `src/components/dynamic-form/DynamicForm.tsx` - implement component skeleton with imports (React, react-hook-form, zod, shadcn/ui components)
- [X] T017 [US1] Implement DynamicForm props interface and component function signature with TypeScript types
- [X] T018 [US1] Implement config validation logic using `validateConfig()` utility (runs on component mount, throws in dev, warns in prod)
- [X] T019 [US1] Implement schema building and form initialization using `useForm` hook with `zodResolver(buildSchema(config))` and `defaultValues: getDefaultValues(config)`
- [X] T020 [US1] Implement Form wrapper component using shadcn/ui `<Form>` (FormProvider)
- [X] T021 [US1] Implement field rendering logic - map over config array, render FormField for each item
- [X] T022 [US1] Implement Input field rendering using shadcn/ui FormField + FormItem + FormLabel + FormControl + Input + FormMessage (for type='input')
- [X] T023 [US1] Implement Select field rendering using shadcn/ui FormField + FormItem + FormLabel + FormControl + Select + SelectTrigger + SelectValue + SelectContent + SelectItem + FormMessage (for type='select'), with empty options handling ("無可選項目" + disabled)
- [X] T024 [US1] Implement submit button with formState.isSubmitting handling (disabled + "提交中..." text when submitting, "提交" by default, or use submitButtonText prop)
- [X] T025 [US1] Implement form onSubmit handler - connect to react-hook-form handleSubmit and call props.onSubmit with form values
- [X] T026 [US1] Create index file at `src/components/dynamic-form/index.ts` - export DynamicForm, FormConfig, DynamicFormProps, FormValues types
- [X] T027 [US1] Add comprehensive JSDoc documentation in 繁體中文 to DynamicForm component with usage examples

**Checkpoint**: User Story 1 should be fully functional - can render form with input/select fields and handle submission

---

## Phase 4: User Story 2 - 欄位驗證 (Priority: P1)

**Goal**: 開發者可在配置中提供 Zod schema，表單自動顯示驗證錯誤訊息並阻止提交

**Independent Test**: 可透過配置 Zod schema（如 z.string().min(3)），嘗試提交不符合規則的資料，驗證錯誤訊息顯示

### Tests for User Story 2 ⚠️

- [X] T028 [P] [US2] Write test: "必填欄位驗證" - submit form with empty required field, verify error message "此欄位為必填" displays and form doesn't submit
- [X] T029 [P] [US2] Write test: "最小長度驗證" - input text shorter than minLength, blur field, verify length error message displays
- [X] T030 [P] [US2] Write test: "無驗證欄位不執行檢查" - submit form with field without validation, verify no error for empty value
- [X] T031 [P] [US2] Write test: "所有驗證通過時成功提交" - fill all fields correctly, submit, verify onSubmit is called with no errors
- [X] T032 [P] [US2] Write test: "自訂繁體中文錯誤訊息" - use Zod schema with custom message, trigger validation, verify custom message displays

### Implementation for User Story 2

**NOTE**: Most validation logic is already handled by react-hook-form + zodResolver from US1. This phase focuses on edge cases and error message customization.

- [X] T033 [US2] Update `buildSchema()` utility in `src/components/dynamic-form/utils.ts` - ensure fields without validation use `z.string().optional()` (not required)
- [X] T034 [US2] Verify FormMessage component in DynamicForm.tsx correctly displays validation errors from react-hook-form fieldState
- [X] T035 [US2] Add error message styling validation - ensure errors display in繁體中文 and use Tailwind `text-destructive` class (already provided by shadcn/ui FormMessage)
- [X] T036 [US2] Test integration: Verify zodResolver correctly prevents form submission when validation fails (formState.isValid should be false)

**Checkpoint**: Validation should work for all field types, displaying繁體中文 error messages

---

## Phase 5: Edge Cases & Error Handling

**Purpose**: Handle boundary conditions and improve robustness

- [ ] T037 [P] [US1] Write test: "配置為空陣列時渲染僅含提交按鈕的表單" - verify form renders with only submit button
- [ ] T038 [P] [US1] Write test: "重複 name 在開發環境拋出錯誤" - mock development environment, provide duplicate names, verify Error is thrown
- [ ] T039 [P] [US1] Write test: "重複 name 在生產環境輸出警告" - mock production environment, spy on console.error, verify warning is logged
- [ ] T040 [P] [US1] Write test: "空 options 陣列時 select 被禁用" - provide select with empty options, verify select is disabled with「無可選項目」text
- [ ] T041 [P] [US1] Write test: "不支援的欄位類型被跳過" - provide invalid type, verify field is not rendered and console.warn is called in dev
- [ ] T042 [P] [US1] Write test: "非同步提交時按鈕顯示 loading 狀態" - mock async onSubmit, click submit, verify button is disabled with "提交中..." text

- [ ] T043 [US1] Implement empty config handling in DynamicForm.tsx - render empty form with submit button when config.length === 0
- [ ] T044 [US1] Verify duplicate name detection in validateConfig.ts - ensure development throws Error, production logs console.error
- [ ] T045 [US1] Verify empty options handling in Select rendering - check `field.options.length === 0`, render disabled select with「無可選項目」placeholder
- [ ] T046 [US1] Implement unsupported type handling in field rendering - check `field.type !== 'input' && field.type !== 'select'`, skip rendering, log console.warn in development

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Documentation, accessibility, performance verification, and final testing

- [ ] T047 [P] Create usage example file at `src/examples/DynamicFormExample.tsx` with basic, select, validation, and defaultValue examples (based on quickstart.md)
- [ ] T048 [P] Write accessibility tests in `__tests__/components/dynamic-form/DynamicForm.a11y.test.tsx` - verify ARIA labels (aria-invalid, aria-describedby), keyboard navigation (Tab, Enter), and screen reader support
- [ ] T049 [P] Write performance test - render form with 100 mixed fields, measure render time using `performance.now()`, verify < 200ms
- [ ] T050 [P] Add JSDoc examples to types.ts file with code snippets showing FormConfig usage patterns
- [ ] T051 Run full test suite with coverage: `npm run test:coverage` - verify coverage ≥ 80%
- [ ] T052 Run TypeScript compiler check: `tsc --noEmit` - verify no type errors in strict mode
- [ ] T053 Run ESLint check: `npm run lint` - verify no linting errors
- [ ] T054 [P] Update project README or create COMPONENT_README.md in `src/components/dynamic-form/` with API documentation, usage examples, and troubleshooting guide (繁體中文)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion (Vitest installed) - BLOCKS all user stories
- **User Story 1 (Phase 3)**: Depends on Foundational phase completion - No dependencies on other stories
- **User Story 2 (Phase 4)**: Depends on Foundational phase completion - Can start independently OR integrate with US1 after US1 complete
- **Edge Cases (Phase 5)**: Depends on US1 implementation being complete
- **Polish (Phase 6)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P0 - MVP)**: Can start immediately after Foundational phase - No dependencies on other stories
- **User Story 2 (P1)**: Can start immediately after Foundational phase - Validation builds on top of US1 but most logic is in buildSchema() which is foundational

### Within Each User Story

- Tests (T009-T015 for US1, T028-T032 for US2) MUST be written and FAIL before implementation
- Types and utilities (Foundational phase) before component implementation
- Component skeleton before field rendering
- Field rendering before form submission handling
- Core implementation before edge case handling

### Parallel Opportunities

- **Phase 1 (Setup)**: All tasks (T001-T004) marked [P] can run in parallel
- **Phase 2 (Foundational)**: Tasks T006, T007, T008 marked [P] can run in parallel
- **Phase 3 (US1 Tests)**: Tasks T009-T015 marked [P] can run in parallel (all test writing)
- **Phase 4 (US2 Tests)**: Tasks T028-T032 marked [P] can run in parallel (all test writing)
- **Phase 5 (Edge Case Tests)**: Tasks T037-T042 marked [P] can run in parallel (all test writing)
- **Phase 6 (Polish)**: Tasks T047, T048, T049, T050, T054 marked [P] can run in parallel (different files)
- **Cross-Phase**: Once Foundational phase completes, US1 and US2 can be worked on in parallel by different team members (US2 implementation is mostly in buildSchema() which is already done in Foundational phase)

---

## Parallel Example: User Story 1

```bash
# Launch all tests for User Story 1 together (T009-T015):
Task: "Write test: 渲染包含兩個 input 欄位的表單"
Task: "Write test: 渲染包含一個 select 欄位及選項的表單"
Task: "Write test: 渲染混合 input 和 select 欄位"
Task: "Write test: 表單提交時呼叫 onSubmit 回調"
Task: "Write test: 欄位顯示初始值"
Task: "Write test: 欄位顯示 placeholder"

# After tests written and failing, implement in sequence (T016-T027):
# These must be sequential as they build on each other in the same file
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (T001-T005)
2. Complete Phase 2: Foundational (T006-T008) - CRITICAL blocking phase
3. Complete Phase 3: User Story 1 (T009-T027)
4. **STOP and VALIDATE**: Run tests for User Story 1, verify all pass
5. **CHECKPOINT**: DynamicForm component is now usable for basic forms (input + select + submit)

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 (T009-T027) → Test independently → Basic form component ready (MVP!)
3. Add User Story 2 (T028-T036) → Test independently → Validation support added
4. Add Edge Cases (T037-T046) → Test independently → Robust error handling
5. Add Polish (T047-T054) → Final QA → Production ready
6. Each phase adds value without breaking previous functionality

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together (critical path)
2. Once Foundational is done:
   - Developer A: User Story 1 implementation (T016-T027) - main component
   - Developer B: User Story 1 tests (T009-T015) - can write tests while A works
   - Developer C: User Story 2 tests (T028-T032) + verify buildSchema() handles validation correctly
3. After US1 complete:
   - Developer A: Edge case implementation (T043-T046)
   - Developer B: Edge case tests (T037-T042)
   - Developer C: Polish tasks (T047, T048, T049, T054)

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability (US1, US2)
- Each user story should be independently completable and testable
- **Verify tests fail before implementing** (TDD approach)
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- All tests must include繁體中文 descriptions (TR-006)
- All JSDoc must be in繁體中文 (CR-006)
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence

---

## Task Summary

**Total Tasks**: 54
**By Phase**:
- Phase 1 (Setup): 5 tasks
- Phase 2 (Foundational): 3 tasks (BLOCKING - must complete first)
- Phase 3 (User Story 1): 19 tasks (7 tests + 12 implementation)
- Phase 4 (User Story 2): 9 tasks (5 tests + 4 implementation)
- Phase 5 (Edge Cases): 10 tasks (6 tests + 4 implementation)
- Phase 6 (Polish): 8 tasks

**By User Story**:
- US1 (P0 - MVP): 29 tasks (includes foundational + US1 specific)
- US2 (P1 - Validation): 9 tasks
- Cross-cutting (Edge Cases + Polish): 18 tasks

**Parallel Opportunities**: 20 tasks marked [P] can be executed in parallel
**Test Tasks**: 18 test tasks (33% of total) ensuring 80%+ coverage

**Suggested MVP Scope**: Phase 1 + Phase 2 + Phase 3 (T001-T027) = First 27 tasks → Delivers basic configurable form with input/select fields and submission handling
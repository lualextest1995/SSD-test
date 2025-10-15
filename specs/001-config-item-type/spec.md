# Feature Specification: 配置驅動的通用表單組件

**Feature Branch**: `001-config-item-type`
**Created**: 2025-10-14
**Status**: Draft (Revised after Linus Review)
**Input**: User description: "建立一個共用的表單組件，只要傳入一個config 並根據每個 item type 產生不同的表單元件，目前只需要 input 跟 select 就好，可選擇是否要驗證，這樣只需要一個config 就可以生一個表單"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - 基本表單渲染與提交 (Priority: P0 - MVP)

開發者需要在應用程式中快速建立可提交的表單，只需提供一個配置物件，系統自動渲染對應的表單欄位（文字輸入框和下拉選單）並處理表單提交，無需手動編寫每個表單元件。

**Why this priority**: 這是最小可用產品（MVP），結合渲染與提交功能。沒有提交功能的表單毫無實際用途，因此兩者必須同時實作。

**Independent Test**: 可透過傳入配置物件、填寫表單、點擊提交，驗證表單是否正確渲染、收集資料並呼叫 onSubmit 回調函數。

**Acceptance Scenarios**:

1. **Given** 開發者提供包含兩個 input 類型欄位的配置，**When** 組件渲染，**Then** 表單顯示兩個文字輸入框、一個提交按鈕，且每個輸入框顯示正確的 label
2. **Given** 開發者提供包含一個 select 類型欄位及選項清單的配置，**When** 組件渲染，**Then** 表單顯示下拉選單與提交按鈕，且選單包含所有配置的選項
3. **Given** 開發者提供混合 input 和 select 類型欄位的配置，**When** 組件渲染，**Then** 表單按配置順序顯示所有欄位
4. **Given** 表單已渲染並填寫完成，**When** 使用者點擊提交按鈕，**Then** 開發者提供的 onSubmit 回調函數被呼叫，並接收包含所有欄位值的資料物件
5. **Given** 開發者在配置中設定初始值，**When** 表單渲染，**Then** 對應欄位顯示預設的初始值
6. **Given** 配置中欄位設定了 placeholder，**When** 欄位渲染，**Then** 輸入框或選單顯示對應的 placeholder 文字

---

### User Story 2 - 欄位驗證 (Priority: P1)

開發者可在配置中為特定欄位提供 Zod schema，當使用者輸入不符合驗證規則時，表單顯示錯誤訊息並阻止提交。

**Why this priority**: 專案已安裝 react-hook-form 和 zod，驗證功能應直接整合現有工具，而非重新發明輪子。驗證是表單健壯性的關鍵。

**Independent Test**: 可透過在配置中為欄位設定 Zod schema（如 z.string().min(3)），嘗試提交不符合規則的資料，驗證是否顯示錯誤訊息並阻止提交。

**Acceptance Scenarios**:

1. **Given** 配置中某欄位提供 Zod schema 要求必填，**When** 使用者未填寫該欄位並嘗試提交，**Then** 該欄位下方顯示驗證錯誤訊息，表單不提交
2. **Given** 配置中某欄位提供 Zod schema 設定最小長度，**When** 使用者輸入長度不足並失去焦點，**Then** 該欄位下方顯示長度不足錯誤訊息
3. **Given** 配置中某欄位未提供 Zod schema，**When** 使用者提交表單，**Then** 該欄位不執行任何驗證檢查
4. **Given** 所有欄位的驗證都通過，**When** 使用者點擊提交，**Then** 表單成功提交，不顯示任何錯誤訊息
5. **Given** 配置中某欄位提供自訂錯誤訊息的 Zod schema，**When** 驗證失敗，**Then** 顯示自訂的繁體中文錯誤訊息

---

### Edge Cases

**資料結構錯誤（開發時錯誤，非執行時邊界）**:
- 當配置中存在重複的 `name` 時，組件在開發環境拋出錯誤，在生產環境輸出 console.error
- 當 select 類型欄位的 `options` 為空陣列時，下拉選單顯示「無可選項目」並禁用該欄位
- 當配置中某欄位的 `type` 不在支援範圍（非 'input' 或 'select'）時，組件跳過該欄位並在開發環境輸出警告

**執行時邊界情況**:
- 當配置為空陣列時，組件渲染僅包含提交按鈕的空表單
- 當表單提交中（onSubmit 為 async 且尚未完成）時，提交按鈕顯示 loading 狀態並禁用，防止重複提交
- 當 select 的 options 在渲染後動態改變時，下拉選單自動更新選項清單

## Requirements *(mandatory)*

### Functional Requirements

**基本渲染與資料收集**:
- **FR-001**: 組件 MUST 接受一個配置陣列作為 props，每個配置項目定義一個表單欄位
- **FR-002**: 配置項目 MUST 包含 `type` 屬性，支援 `'input'` 和 `'select'` 兩種字面值類型
- **FR-003**: 配置項目 MUST 包含 `name` 屬性作為欄位的唯一識別符
- **FR-004**: 配置項目 MUST 包含 `label` 屬性，用於顯示欄位標籤
- **FR-005**: 配置項目 MAY 包含 `placeholder` 屬性，用於顯示提示文字
- **FR-006**: 配置項目 MAY 包含 `defaultValue` 屬性，用於設定欄位的初始值
- **FR-007**: 當 `type` 為 `'select'` 時，配置項目 MUST 包含 `options` 屬性，提供下拉選單的選項清單
- **FR-008**: `options` 陣列中的每個選項 MUST 包含 `value` 和 `label` 屬性
- **FR-009**: 組件 MUST 根據配置陣列的順序渲染表單欄位

**表單提交**:
- **FR-010**: 組件 MUST 接受 `onSubmit` 回調函數作為 props，用於處理表單提交
- **FR-011**: 當表單提交時，組件 MUST 將所有欄位的值以物件形式傳遞給 `onSubmit` 回調函數，物件的鍵為欄位的 `name`
- **FR-012**: 當 `onSubmit` 為非同步函數且執行中時，組件 MUST 禁用提交按鈕並顯示 loading 狀態

**驗證**:
- **FR-013**: 配置項目 MAY 包含 `validation` 屬性，型別為 Zod schema
- **FR-014**: 當 `validation` 提供且欄位值不符合 schema 時，組件 MUST 顯示對應的錯誤訊息
- **FR-015**: 當存在驗證錯誤時，組件 MUST 阻止表單提交
- **FR-016**: 驗證錯誤訊息 MUST 使用繁體中文顯示

**錯誤處理**:
- **FR-017**: 當配置中存在重複的 `name` 時，組件 MUST 在開發環境（`process.env.NODE_ENV === 'development'`）拋出 Error
- **FR-018**: 當配置中存在重複的 `name` 時，組件 MUST 在生產環境輸出 console.error 並使用最後一個同名欄位
- **FR-019**: 當 select 的 `options` 為空陣列時，組件 MUST 渲染禁用的下拉選單並顯示「無可選項目」
- **FR-020**: 當配置中某欄位的 `type` 不是 `'input'` 或 `'select'` 時，組件 MUST 跳過該欄位並在開發環境輸出 console.warn

### React Component Requirements

- **CR-001**: 組件 MUST 實作為函數式組件，使用 TypeScript strict mode
- **CR-002**: 所有 props MUST 具備完整的 TypeScript 介面定義，包含 `FormConfig[]` 和 `onSubmit` 回調函數型別
- **CR-003**: 表單狀態管理 MUST 使用 react-hook-form v7.x
- **CR-004**: 驗證 MUST 使用 zod v4.x 配合 @hookform/resolvers 的 zodResolver
- **CR-005**: 樣式 MUST 使用 Tailwind CSS classes，不得使用內聯樣式
- **CR-006**: 所有 export 的組件與型別 MUST 包含 JSDoc 文件（繁體中文），內容包括功能說明、參數說明、返回值說明、使用範例
- **CR-007**: Input 和 Select 欄位 MUST 使用專案現有的 shadcn/ui 組件（`<Input>` 和 `<Select>`）

### Testing Requirements

- **TR-001**: 所有 User Story 的 Acceptance Scenarios MUST 有對應的測試案例
- **TR-002**: 所有 Edge Cases MUST 有對應的測試案例
- **TR-003**: 測試 MUST 使用 Vitest 配合 @testing-library/react
- **TR-004**: 測試覆蓋率 MUST ≥ 80%
- **TR-005**: 測試檔案命名規範：`DynamicForm.test.tsx`（或對應的組件名稱）
- **TR-006**: 每個測試案例 MUST 有清晰的繁體中文描述
- **TR-007**: 測試 MUST 驗證表單的可訪問性（ARIA 標籤、鍵盤導航等）

### Key Entities

- **FormConfig**: 表單配置物件，定義單一欄位的所有屬性
  - `type`: 欄位類型（`'input' | 'select'`）
  - `name`: 欄位名稱（唯一識別符，string）
  - `label`: 欄位標籤文字（string）
  - `placeholder`: 提示文字（string，可選）
  - `defaultValue`: 預設值（string，可選）
  - `options`: 下拉選單選項陣列（當 type 為 'select' 時必填，SelectOption[]）
  - `validation`: Zod schema（ZodSchema<any>，可選）

- **SelectOption**: 下拉選單選項物件
  - `value`: 選項值（string）
  - `label`: 選項顯示文字（string）

- **FormData**: 表單提交的資料物件
  - 型別為 `Record<string, string>`
  - 鍵為欄位的 `name`，值為使用者輸入或選擇的值

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 所有功能需求（FR-001 至 FR-020）的測試案例 MUST 全部通過
- **SC-002**: Vitest 測試覆蓋率 MUST ≥ 80%
- **SC-003**: TypeScript strict mode 編譯無任何型別錯誤
- **SC-004**: 表單渲染 100 個混合類型欄位的時間 MUST < 200 毫秒（在 Apple M1 或同等效能機器上測試）
- **SC-005**: 驗證錯誤訊息在使用者輸入後 100 毫秒內顯示（react-hook-form 預設行為）
- **SC-006**: 組件 API 設計直覺，開發者能在 IDE 中獲得完整的型別提示與自動完成
- **SC-007**: 所有可互動元素（輸入框、下拉選單、按鈕）通過 WCAG 2.1 AA 級可訪問性標準

### Assumptions

- 專案已安裝 React 19 和 TypeScript（已驗證 package.json）
- 專案已配置 Tailwind CSS（已驗證 package.json）
- 專案已安裝 react-hook-form v7.65.0、zod v4.1.12、@hookform/resolvers v5.2.2（已驗證 package.json）
- 專案已安裝 shadcn/ui 的 Input 和 Select 組件（src/components/ui/ 目錄已存在）
- 表單提交的 onSubmit 回調可為同步或非同步函數，非同步處理由開發者自行實作
- 驗證錯誤訊息預設使用繁體中文，開發者可透過 Zod 的 message 選項自訂
- 表單佈局採用垂直排列，每個欄位佔一行
- 組件不處理複雜的巢狀表單資料結構（如 `user.address.city`），僅支援扁平的鍵值對

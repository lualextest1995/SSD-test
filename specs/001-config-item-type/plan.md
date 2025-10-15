# Implementation Plan: 配置驅動的通用表單組件

**Branch**: `001-config-item-type` | **Date**: 2025-10-14 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-config-item-type/spec.md`

## Summary

建立一個配置驅動的通用表單組件（DynamicForm），開發者只需傳入配置陣列即可自動渲染對應的表單欄位（input 和 select）。組件整合 react-hook-form 進行狀態管理，使用 zod 配合 @hookform/resolvers 提供可選的驗證功能。所有 UI 元件使用專案現有的 shadcn/ui 組件（Input、Select、Label、Button、Form）。

**技術方案**：
- 使用 react-hook-form 的 `useForm` hook 管理表單狀態
- 使用 zod 的 `z.object()` 動態生成 schema（基於配置中的 validation 屬性）
- 使用 `zodResolver` 連接 react-hook-form 與 zod
- 使用 `Controller` 元件包裝 shadcn/ui 的 Input 和 Select
- 使用 TypeScript discriminated union 確保型別安全

## Technical Context

**Language/Version**: TypeScript 5.9.3 (已安裝，專案使用 strict mode)
**Primary Dependencies**:
- react v19.1.1
- react-hook-form v7.65.0
- zod v4.1.12
- @hookform/resolvers v5.2.2
- @radix-ui/react-select v2.2.6 (shadcn/ui Select 底層)
- @radix-ui/react-label v2.1.7 (shadcn/ui Label 底層)

**Storage**: N/A (純前端表單組件，無後端儲存)
**Testing**: Vitest 配合 @testing-library/react
**Target Platform**: Web (React 19 SPA)
**Project Type**: Single (frontend-only React application)
**Performance Goals**:
- 表單渲染 100 個混合欄位 < 200ms
- 驗證錯誤訊息顯示 < 100ms (react-hook-form 預設行為)
- 啟動時間 < 3 秒 (Vite 建置環境已達標)

**Constraints**:
- 必須使用 shadcn/ui 現有組件（Input、Select、Label、Button、Form）
- 禁止使用 `any`、`Function`、`object` 型別
- 禁止內聯樣式，僅使用 Tailwind CSS
- 所有註解與 JSDoc 必須使用繁體中文

**Scale/Scope**:
- 單一可重用組件（DynamicForm）
- 支援 2 種欄位類型（input、select）
- 預期使用場景：每個表單 5-20 個欄位
- 測試覆蓋率 ≥ 80%

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

**React 19 & TypeScript Requirements**:
- [x] React 19 最新穩定版本已配置 (v19.1.1)
- [x] 僅使用函數式元件 (Function Component)
- [x] 所有 props 具備完整 TypeScript 型別定義
- [x] 無 `any`、`Function`、`object` 型別使用
- [x] 無 class 元件與 UNSAFE_ 前綴生命週期函數

**Vite 建置環境**:
- [x] Vite 最新版本已配置 (rolldown-vite@7.1.14)
- [x] 啟動時間目標 < 3 秒
- [x] Tree Shaking、ES Modules、Code Splitting 已啟用

**TypeScript 標準**:
- [x] TypeScript 最新穩定版 (v5.9.3)
- [x] 無 var、require 使用
- [x] 優先使用 const、箭頭函數、解構

**測試規範** (STRONGLY RECOMMENDED):
- [ ] Vitest 已配置 (需確認並配置)
- [ ] 測試覆蓋率目標 ≥ 80%
- [ ] 測試檔案命名：`DynamicForm.test.tsx`

**樣式標準**:
- [x] Tailwind CSS 已配置 (v4.1.14)
- [x] 無內聯樣式 (`style={{...}}`)
- [x] 客製樣式於 `tailwind.config.ts` 擴充

**文件與註解**:
- [ ] 所有函數與元件具備繁體中文 JSDoc
- [ ] 複雜邏輯具備行內註解
- [ ] 程式碼命名使用英文 (camelCase/PascalCase/UPPER_SNAKE_CASE)

**⚠️ 待確認項目**:
- Vitest 配置狀態（需在 Phase 0 研究）
- @testing-library/react 是否已安裝（需在 Phase 0 研究）

## Project Structure

### Documentation (this feature)

```
specs/001-config-item-type/
├── spec.md              # Feature specification (已完成)
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (待生成)
├── data-model.md        # Phase 1 output (待生成)
├── quickstart.md        # Phase 1 output (待生成)
├── contracts/           # Phase 1 output (待生成 - 組件 TypeScript 介面)
└── checklists/
    └── requirements.md  # Spec quality checklist (已完成)
```

### Source Code (repository root)

```
src/
├── components/
│   ├── ui/                    # shadcn/ui components (已存在)
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── select.tsx
│   │   ├── label.tsx
│   │   └── form.tsx
│   └── dynamic-form/          # 新增：DynamicForm 組件
│       ├── DynamicForm.tsx    # 主組件
│       ├── types.ts           # TypeScript 型別定義
│       └── index.ts           # 匯出檔案
│
├── lib/                       # Utility functions (已存在)
│   └── utils.ts               # cn() helper for Tailwind
│
└── __tests__/                 # 新增：測試目錄
    └── components/
        └── dynamic-form/
            └── DynamicForm.test.tsx
```

**Structure Decision**: 選擇 Option 1 (Single project)，因為這是純前端 React 應用。DynamicForm 組件將放置於 `src/components/dynamic-form/` 目錄，遵循專案現有的 shadcn/ui 組件組織方式。

## Complexity Tracking

*無憲法違規項目，此處留空*

## Phase 0: Research Tasks

以下項目需要研究以解決 Technical Context 中的 NEEDS CLARIFICATION：

1. **Vitest 配置狀態**
   - 研究專案是否已配置 Vitest
   - 若未配置，研究 Vitest + @testing-library/react 設定步驟
   - 確認測試腳本與覆蓋率工具配置

2. **react-hook-form 動態 schema 生成最佳實踐**
   - 研究如何根據 FormConfig[] 動態生成 Zod schema
   - 研究 useForm + zodResolver 的正確使用方式
   - 研究如何處理可選驗證（部分欄位有 validation，部分無）

3. **shadcn/ui Form 組件整合**
   - 研究 shadcn/ui 的 Form、FormField、FormItem、FormLabel、FormControl、FormMessage 組件
   - 研究如何與 react-hook-form 的 Controller 整合
   - 研究 Select 組件的正確使用方式（Radix UI 底層）

4. **TypeScript discriminated union 設計**
   - 研究如何設計 FormConfig 型別確保 type safety
   - 研究如何確保 type='select' 時 options 必填
   - 研究 ZodSchema<any> 的替代方案（避免 any）

5. **錯誤處理與開發環境檢測**
   - 研究如何檢測 process.env.NODE_ENV === 'development'
   - 研究如何在開發環境拋出錯誤，生產環境輸出警告
   - 研究 console.warn 與 console.error 的最佳實踐

**輸出**: research.md 包含所有研究結果與決策

## Phase 1: Design Artifacts

**Prerequisites**: research.md 完成

### 1. Data Model (data-model.md)

定義以下 TypeScript 型別與介面：

- **FormConfig**: 表單配置物件（使用 discriminated union）
- **SelectOption**: 下拉選單選項
- **DynamicFormProps**: 組件 props 介面
- **FormValues**: react-hook-form 的表單值型別

### 2. Contracts (contracts/)

TypeScript 介面定義檔，包含：

- **FormConfig.ts**: FormConfig 型別的完整定義與 JSDoc
- **DynamicFormProps.ts**: 組件 props 介面
- **ValidationSchema.ts**: Zod schema 相關型別

### 3. Quickstart (quickstart.md)

提供使用範例：

- 基本使用（僅 input 欄位）
- Select 欄位使用
- 驗證功能使用
- 預設值與 placeholder 使用
- 錯誤處理範例

**輸出**: data-model.md, contracts/, quickstart.md

### 4. Agent Context Update

執行 `.specify/scripts/bash/update-agent-context.sh` 更新 AI agent 上下文，添加：

- react-hook-form v7.x 使用方式
- zod v4.x schema 定義
- shadcn/ui Form 組件整合
- TypeScript discriminated union 模式

## Re-check Constitution Post-Design

設計完成後重新檢查：

- [ ] 所有型別定義無 `any` 使用
- [ ] JSDoc 文件完整且使用繁體中文
- [ ] 測試計畫涵蓋所有 User Stories
- [ ] 無違反憲法的設計決策

## Notes

- 組件將命名為 `DynamicForm` 而非 `ConfigDrivenForm`，因為前者更簡潔
- 使用 shadcn/ui 的 Form 組件可獲得 ARIA 標籤與可訪問性支援
- Zod schema 動態生成需特別注意可選欄位的處理
- Select 組件因使用 Radix UI，需研究其 API 與 react-hook-form 整合方式

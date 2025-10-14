<!--
SYNC IMPACT REPORT
==================
Version Change: Initial → 1.0.0 (MINOR - new constitution establishment)
Modified Principles: N/A (initial creation)

Added Sections:
  - I. 文件與語言規範 (NON-NEGOTIABLE)
  - II. React 開發標準 (NON-NEGOTIABLE)
  - III. 建置與開發環境 (NON-NEGOTIABLE)
  - IV. JavaScript / TypeScript 標準 (NON-NEGOTIABLE)
  - V. 測試規範 (STRONGLY RECOMMENDED)
  - VI. 樣式標準 (NON-NEGOTIABLE)
  - VII. 程式碼品質與註解
  - VIII. Git 分支與工作流程 (NON-NEGOTIABLE)
  - IX. Git Commit 訊息規範 (MANDATORY)
  - X. 自動化合規檢查 (MANDATORY)

Removed Sections: N/A

Templates Updated:
  ✅ constitution.md - Completed with all principles from frontend-constitution.md
  ✅ plan-template.md - Updated Constitution Check section with React 19/TypeScript/Vite gates
  ✅ spec-template.md - Added React Component Requirements section with TypeScript/Hooks requirements
  ✅ tasks-template.md - Added Frontend-specific foundational tasks (TypeScript, Tailwind, Vitest, etc.)

Rationale for Version 1.0.0:
  - Initial establishment of project constitution
  - Based on existing frontend-constitution.md document
  - Comprehensive coverage of React 19 + TypeScript + Vite stack
  - Includes mandatory testing, styling, and automation requirements

Follow-up TODOs:
  - Consider adding pre-commit hook configuration to repository (.husky/ or similar)
  - Implement constitution-check.js script for automated compliance checking
  - Add Vitest configuration if not already present
  - Verify all dependencies are at latest stable versions as per constitution requirements
-->

# shadcn-react-ts Constitution

## Core Principles

### I. 文件與語言規範 (NON-NEGOTIABLE)

所有文件、註解與錯誤訊息必須使用繁體中文撰寫；程式碼命名使用英文 (camelCase / PascalCase / UPPER_SNAKE_CASE)；禁止混用中文拼音或簡體字。

**Rationale**: 確保團隊溝通一致性，避免語言混用造成的理解障礙。若專案需開源或國際協作，可允許英文註解，但仍須保留繁體中文版本文件。

### II. React 開發標準 (NON-NEGOTIABLE)

- 使用 React 19 最新穩定版本
- 僅允許函數式元件 (Function Component)
- 狀態與副作用使用 React Hooks 管理
- 禁止 class 元件與 UNSAFE_ 前綴生命週期函數
- props 必須完整定義 TypeScript 型別與預設值

**Rationale**: React 19 代表最新最佳實踐，函數式元件配合 Hooks 提供更好的程式碼組織與重用性。

**⚠️ 特別警示**:
- 禁止使用 `any`、`Function`、`object`
- 若需動態型別，請使用泛型或明確介面
- 禁止使用 `as any` 強制轉型

### III. 建置與開發環境 (NON-NEGOTIABLE)

- 使用 Vite 最新版本
- 啟動時間 < 3 秒
- 支援 Tree Shaking、ES Modules、Code Splitting
- 禁止使用 Webpack、Parcel、CRA

**Rationale**: Vite 提供極速的開發體驗與現代化的建置工具鏈，符合 ES Modules 標準。

**⚠️ 警示**: 過度排除依賴 (`optimizeDeps.exclude`) 代表架構錯誤，須檢討。

### IV. JavaScript / TypeScript 標準 (NON-NEGOTIABLE)

- 僅允許 ES6+ 語法
- TypeScript 最新穩定版
- 禁止使用 var、require、隱式 any
- 優先使用 const、箭頭函數、解構與展開運算子

**Rationale**: 現代 JavaScript/TypeScript 語法提供更好的可讀性、安全性與效能。

**⚠️ 警示**:
- `any` 型別即技術債
- 禁止空介面與空型別

### V. 測試規範 (STRONGLY RECOMMENDED)

- 使用 Vitest
- 覆蓋率 ≥ 80%
- 檔名：`ComponentName.test.tsx` 或 `utils.spec.ts`
- 所有元件與工具函數須對應測試

**Rationale**: Vitest 與 Vite 深度整合，提供快速的測試體驗。高測試覆蓋率確保程式碼品質。

**⚠️ 警示**: 禁止跳過測試 (`test.skip`) 或依賴全域狀態。

### VI. 樣式標準 (NON-NEGOTIABLE)

- 使用 Tailwind CSS
- 禁止內聯樣式 (`style={{...}}`) 與 `!important`
- 客製樣式須於 `tailwind.config.ts` 擴充

**Rationale**: Tailwind CSS 提供一致的設計系統與優秀的開發者體驗，避免樣式衝突。

### VII. 程式碼品質與註解

所有函數、元件與工具函數必須具備繁體中文 JSDoc。複雜邏輯需行內註解，並提供範例。

**Rationale**: 清晰的註解降低維護成本，提升團隊協作效率。

## Git 與版本管理規範

### VIII. Git 分支與工作流程 (NON-NEGOTIABLE)

**分支命名規範**:
- `feature/功能名稱` - 新功能開發
- `fix/錯誤說明` - 錯誤修復
- `refactor/重構內容` - 程式碼重構

**Pull Request 要求**:
- 必須通過 `vitest` 測試
- 必須通過 ESLint + TypeScript 檢查
- 必須通過憲法自動化檢查 (constitution-check)

**依賴管理**:
- 使用最新穩定版依賴套件
- 保留 lockfile 確保可重現性

**Rationale**: 清晰的分支命名與嚴格的品質門檻確保程式碼品質與專案穩定性。

### IX. Git Commit 訊息規範 (MANDATORY)

#### 七項最佳實踐

1. **主旨行使用祈使語氣（imperative mood）**
   例如：`Add feature` ✅ 而非 `Added feature` ❌

2. **主旨行首字大寫，長度 ≤ 50 字元**
   且不以句號（.）結尾

3. **主旨行與內文間需留一個空白行**
   否則工具可能誤判結構

4. **內文應說明「做了什麼」與「為什麼」**
   不描述「怎麼做」

5. **內文每行長度 ≤ 72 字元**
   方便於 CLI 與工具中閱讀

6. **若無內文，主旨行須能獨立表達變更意圖**
   單行 commit 仍須符合主旨規則

7. **整體語氣簡潔明確、符合語法結構**
   避免含糊、口語化或不符實際的描述

**Rationale**: 一致的 commit 訊息格式提升可讀性，便於追蹤變更歷史與自動化工具整合。

## 自動化與品質保證

### X. 自動化合規檢查 (MANDATORY)

**Git pre-commit hook 自動執行以下檢查**:
- `eslint --fix` - 自動修正程式碼風格問題
- `tsc --noEmit` - TypeScript 型別檢查
- `vitest --run` - 執行測試套件
- `constitution-check.js` - 憲法合規檢查

**constitution-check.js 檢查項目**:
- 禁止 `any`、`var`、`inline-style`
- 檔案中至少一條繁體中文註解
- 若違反條款，提交中止

**Rationale**: 自動化檢查確保所有提交符合憲法規範，避免人為疏失。

## Governance

本憲法優先於所有風格指南與慣例。修改需全體共識。違反 NON-NEGOTIABLE 條款之程式碼不得合併。憲法審查官具有 veto 權。

**Amendment Process**:
- 憲法修改需要團隊全體共識
- 修改提案需說明變更理由與影響範圍
- 修改需更新版本號並記錄於 SYNC IMPACT REPORT

**Compliance Review**:
- 所有 Pull Request 必須通過自動化檢查
- Code review 必須驗證憲法合規性
- 複雜度必須有充分理由，否則應簡化

**Runtime Guidance**:
- 開發時遵循本憲法所有條款
- 遇到例外情況需在 PR 中明確說明理由
- 技術債需記錄於 TODO 並排入修復計畫

## Linus 式總結

這份憲法不只是規範，而是「代碼的法律」。寫程式時你不需要問「能不能這樣寫」，只需要問：「這樣寫能過憲法嗎？」

**Version**: 1.0.0 | **Ratified**: 2025-10-14 | **Last Amended**: 2025-10-14

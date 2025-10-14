# 🏛️ 前端專案憲法(Constitution)

> 作者：Linus 風格代碼審查官  
> 版本日期：2025-10  
> 適用範圍：所有 React 19 + TypeScript + Vite 專案

---

## I. 文件與語言規範 (NON-NEGOTIABLE)

所有文件、註解與錯誤訊息必須使用繁體中文撰寫；程式碼命名使用英文 (camelCase / PascalCase / UPPER_SNAKE_CASE)；禁止混用中文拼音或簡體字。  
若專案需開源或國際協作，可允許英文註解，但仍須保留繁體中文版本文件。

---

## II. React 開發標準 (NON-NEGOTIABLE)

- 使用 React 19 最新穩定版本。
- 僅允許函數式元件 (Function Component)。
- 狀態與副作用使用 React Hooks 管理。
- 禁止 class 元件與 UNSAFE\_ 前綴生命週期函數。
- props 必須完整定義 TypeScript 型別與預設值。

⚠️ **特別警示：**

- 禁止使用 `any`、`Function`、`object`。
- 若需動態型別，請使用泛型或明確介面。
- 禁止使用 `as any` 強制轉型。

---

## III. 建置與開發環境 (NON-NEGOTIABLE)

- 使用 Vite 最新版本。
- 啟動時間 < 3 秒。
- 支援 Tree Shaking、ES Modules、Code Splitting。
- 禁止使用 Webpack、Parcel、CRA。

⚠️ **警示：**

- 過度排除依賴 (`optimizeDeps.exclude`) 代表架構錯誤，須檢討。

---

## IV. JavaScript / TypeScript 標準 (NON-NEGOTIABLE)

- 僅允許 ES6+ 語法。
- TypeScript 最新穩定版。
- 禁止使用 var、require、隱式 any。
- 優先使用 const、箭頭函數、解構與展開運算子。

⚠️ **警示：**

- `any` 型別即技術債。
- 禁止空介面與空型別。

---

## V. 測試規範 (STRONGLY RECOMMENDED)

- 使用 Vitest。
- 覆蓋率 ≥ 80%。
- 檔名：`ComponentName.test.tsx` 或 `utils.spec.ts`。
- 所有元件與工具函數須對應測試。

⚠️ 禁止跳過測試 (`test.skip`) 或依賴全域狀態。

---

## VI. 樣式標準 (NON-NEGOTIABLE)

- 使用 Tailwind CSS。
- 禁止內聯樣式 (`style={{...}}`) 與 `!important`。
- 客製樣式須於 `tailwind.config.ts` 擴充。

---

## VII. 程式碼品質與註解

所有函數、元件與工具函數必須具備繁體中文 JSDoc。  
複雜邏輯需行內註解，並提供範例。

---

## VIII. Git 與版本管理 (NON-NEGOTIABLE)

- 分支命名：
  - `feature/功能名稱`
  - `fix/錯誤說明`
  - `refactor/重構內容`
- 提交訊息使用繁體中文。
- Pull Request 必須通過：
  - `vitest` 測試
  - ESLint + TypeScript 檢查
  - 憲法自動化檢查 (constitution-check)
- 依賴套件使用最新穩定版；保留 lockfile 確保可重現性。

---

## IX. Git Commit 訊息規範 (MANDATORY)

### 🧾 七項最佳實踐

1. **主旨行使用祈使語氣（imperative mood）**  
   例如：`Add feature` ✅ 而非 `Added feature` ❌。

2. **主旨行首字大寫，長度 ≤ 50 字元**  
   且不以句號（.）結尾。

3. **主旨行與內文間需留一個空白行**  
   否則工具可能誤判結構。

4. **內文應說明「做了什麼」與「為什麼」**  
   不描述「怎麼做」。

5. **內文每行長度 ≤ 72 字元**  
   方便於 CLI 與工具中閱讀。

6. **若無內文，主旨行須能獨立表達變更意圖**  
   單行 commit 仍須符合主旨規則。

7. **整體語氣簡潔明確、符合語法結構**  
   避免含糊、口語化或不符實際的描述。

---

## X. 自動化合規檢查 (MANDATORY)

Git pre-commit hook 自動執行以下檢查：

- `eslint --fix`
- `tsc --noEmit`
- `vitest --run`
- `constitution-check.js`

`constitution-check.js` 應檢查：

- 禁止 `any`、`var`、`inline-style`
- 檔案中至少一條繁體中文註解  
  若違反條款，提交中止。

---

## XI. Governance

- 本憲法優先於所有風格指南與慣例。
- 修改需全體共識。
- 違反 NON-NEGOTIABLE 條款之程式碼不得合併。
- 憲法審查官具有 veto 權。

---

## ✅ Linus 式總結

這份憲法不只是規範，而是「代碼的法律」。  
寫程式時你不需要問「能不能這樣寫」，只需要問：「這樣寫能過憲法嗎？」

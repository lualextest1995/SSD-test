# Research: 配置驅動的通用表單組件

**Date**: 2025-10-14
**Researcher**: Implementation Planning Phase
**Purpose**: 解決 Technical Context 中的待確認項目，確保技術方案可行

## 研究項目概覽

本研究解決以下 5 個關鍵技術問題：

1. Vitest 配置狀態
2. react-hook-form 動態 schema 生成最佳實踐
3. shadcn/ui Form 組件整合
4. TypeScript discriminated union 設計
5. 錯誤處理與開發環境檢測

---

## 1. Vitest 配置狀態

### 研究發現

**Current State**:
- ✅ package.json **未**包含 vitest 或 @testing-library/react
- ❌ 專案目錄無 vitest.config.ts 或 vitest.config.js
- ✅ package.json 有 `"type": "module"`，符合 Vitest ESM 要求

**Decision**: 需要安裝並配置 Vitest

### 實作計畫

```bash
# 安裝依賴
npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
```

**vitest.config.ts** 配置：

```typescript
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react-swc'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: ['node_modules/', 'src/test/'],
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
```

**src/test/setup.ts**:

```typescript
import '@testing-library/jest-dom'
```

**package.json scripts 新增**:

```json
{
  "scripts": {
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest --coverage"
  }
}
```

### Rationale

- Vitest 與 Vite 深度整合，符合專案憲法
- @testing-library/react 提供使用者導向的測試方式
- jsdom 提供瀏覽器環境模擬
- 覆蓋率目標 80% 可透過 `--coverage` 達成

---

## 2. react-hook-form 動態 Schema 生成最佳實踐

### 研究發現

**Challenge**: 如何根據 `FormConfig[]` 動態生成 Zod schema，且部分欄位可能無驗證

**Solution 1: 動態生成完整 Schema**

```typescript
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

const buildSchema = (config: FormConfig[]) => {
  const shape: Record<string, z.ZodTypeAny> = {}

  config.forEach((field) => {
    if (field.validation) {
      shape[field.name] = field.validation
    } else {
      // 無驗證時使用 z.string().optional()
      shape[field.name] = z.string().optional()
    }
  })

  return z.object(shape)
}

// 使用方式
const schema = buildSchema(formConfig)
const form = useForm({
  resolver: zodResolver(schema),
  defaultValues: getDefaultValues(formConfig),
})
```

**Solution 2: 僅驗證有 validation 的欄位**

```typescript
const buildPartialSchema = (config: FormConfig[]) => {
  const fieldsWithValidation = config.filter(f => f.validation)

  if (fieldsWithValidation.length === 0) {
    return undefined // 無驗證時不使用 resolver
  }

  const shape: Record<string, z.ZodTypeAny> = {}
  fieldsWithValidation.forEach((field) => {
    shape[field.name] = field.validation!
  })

  return z.object(shape).partial() // 使用 partial() 讓所有欄位可選
}
```

### Decision

**選擇 Solution 1**，因為：

1. 所有欄位都有明確的 schema（即使是 optional）
2. TypeScript 型別推斷更準確
3. react-hook-form 的 `register` 與 `control` 行為一致
4. 符合「明確優於隱式」原則

### Rationale

- z.string().optional() 對無驗證欄位仍提供型別安全
- zodResolver 統一處理所有欄位
- 避免部分欄位有 resolver、部分無的不一致性

---

## 3. shadcn/ui Form 組件整合

### 研究發現

**shadcn/ui Form 架構** (已存在於 src/components/ui/form.tsx):

```typescript
// Form 組件層級結構
<Form {...form}>           {/* FormProvider wrapper */}
  <form onSubmit={form.handleSubmit(onSubmit)}>
    <FormField
      control={form.control}
      name="fieldName"
      render={({ field }) => (
        <FormItem>
          <FormLabel>標籤</FormLabel>
          <FormControl>
            <Input {...field} />  {/* 或 Select */}
          </FormControl>
          <FormMessage />  {/* 自動顯示錯誤訊息 */}
        </FormItem>
      )}
    />
  </form>
</Form>
```

**關鍵發現**:

1. `FormField` 使用 `Controller` (react-hook-form) 內部實作
2. `FormMessage` 自動顯示 `error.message`
3. `FormControl` 提供 ARIA 屬性（aria-invalid、aria-describedby）
4. `FormItem` 使用 `useId()` 生成唯一 ID

### 實作方案

```typescript
const DynamicForm = ({ config, onSubmit }: DynamicFormProps) => {
  const schema = buildSchema(config)
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: getDefaultValues(config),
  })

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        {config.map((fieldConfig) => (
          <FormField
            key={fieldConfig.name}
            control={form.control}
            name={fieldConfig.name}
            render={({ field }) => (
              <FormItem>
                <FormLabel>{fieldConfig.label}</FormLabel>
                <FormControl>
                  {fieldConfig.type === 'input' ? (
                    <Input
                      placeholder={fieldConfig.placeholder}
                      {...field}
                    />
                  ) : (
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      {/* Select 實作 */}
                    </Select>
                  )}
                </FormControl>
                <FormMessage />  {/* 自動顯示驗證錯誤 */}
              </FormItem>
            )}
          />
        ))}
        <Button type="submit" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? '提交中...' : '提交'}
        </Button>
      </form>
    </Form>
  )
}
```

### Decision

使用 shadcn/ui 的完整 Form 架構，因為：

1. 自動處理 ARIA 屬性，符合 WCAG 2.1 AA
2. FormMessage 自動顯示繁體中文錯誤訊息（來自 Zod schema）
3. FormControl 提供 Slot 模式，可無縫整合 Input 和 Select
4. 無需手動管理 ID、aria-describedby 等屬性

### Rationale

- 減少手動 ARIA 屬性管理
- 錯誤訊息顯示邏輯已由 shadcn/ui 處理
- 符合專案現有組件風格

---

## 4. TypeScript Discriminated Union 設計

### 研究發現

**Problem**: 如何確保 `type='select'` 時 `options` 必填，`type='input'` 時 options 不存在

**Solution: Discriminated Union**

```typescript
type SelectOption = {
  value: string
  label: string
}

type BaseFieldConfig = {
  name: string
  label: string
  placeholder?: string
  defaultValue?: string
  validation?: z.ZodTypeAny
}

type InputFieldConfig = BaseFieldConfig & {
  type: 'input'
  options?: never  // 禁止 options 屬性
}

type SelectFieldConfig = BaseFieldConfig & {
  type: 'select'
  options: SelectOption[]  // 必填
}

// Discriminated Union
type FormConfig = InputFieldConfig | SelectFieldConfig
```

**型別安全示範**:

```typescript
const processField = (field: FormConfig) => {
  if (field.type === 'select') {
    // TypeScript 知道此處 field.options 必定存在
    field.options.forEach(opt => console.log(opt.label))
  } else {
    // TypeScript 知道此處 field.options 不存在
    // field.options  // ❌ 型別錯誤
  }
}
```

### Decision

使用 Discriminated Union，因為：

1. 編譯時型別安全
2. IDE 自動完成更準確
3. 無需執行時型別檢查（TypeScript 自動推斷）
4. 符合 Linus 審查的「資料結構清晰」原則

### Alternatives Considered

**Alternative 1**: 單一介面 + 可選屬性

```typescript
type FormConfig = {
  type: 'input' | 'select'
  options?: SelectOption[]  // 問題：type='select' 時可能忘記提供
}
```

❌ **Rejected**: 無法在型別層級確保 options 必填

**Alternative 2**: 泛型

```typescript
type FormConfig<T extends 'input' | 'select'> = {
  type: T
  options: T extends 'select' ? SelectOption[] : never
}
```

❌ **Rejected**: 使用時需要明確型別參數，過於複雜

### Rationale

Discriminated Union 是 TypeScript 處理「不同狀態有不同屬性」的標準模式，符合 Linus 的實用主義原則。

---

## 5. 錯誤處理與開發環境檢測

### 研究發現

**開發環境檢測**:

```typescript
const isDevelopment = process.env.NODE_ENV === 'development'
```

**Vite 環境變數**:
- `import.meta.env.MODE` - 'development' | 'production'
- `import.meta.env.DEV` - boolean (開發模式)
- `import.meta.env.PROD` - boolean (生產模式)

### 實作方案

```typescript
const validateConfig = (config: FormConfig[]) => {
  // 檢查重複 name
  const names = config.map(f => f.name)
  const duplicates = names.filter((name, index) => names.indexOf(name) !== index)

  if (duplicates.length > 0) {
    const message = `Duplicate field names detected: ${duplicates.join(', ')}`

    if (import.meta.env.DEV) {
      // 開發環境：拋出錯誤，中止渲染
      throw new Error(message)
    } else {
      // 生產環境：輸出警告，使用最後一個同名欄位
      console.error(`[DynamicForm Error] ${message}. Using last occurrence.`)
    }
  }

  // 檢查不支援的 type
  config.forEach((field) => {
    if (field.type !== 'input' && field.type !== 'select') {
      const message = `Unsupported field type: ${(field as any).type} for field "${field.name}"`

      if (import.meta.env.DEV) {
        console.warn(`[DynamicForm Warning] ${message}. Field will be skipped.`)
      }
    }
  })

  // 檢查 select 的空 options
  config.forEach((field) => {
    if (field.type === 'select' && field.options.length === 0) {
      if (import.meta.env.DEV) {
        console.warn(`[DynamicForm Warning] Field "${field.name}" has empty options array. Select will be disabled.`)
      }
    }
  })
}
```

### Decision

**使用 `import.meta.env.DEV`**，因為：

1. Vite 原生支援
2. 編譯時替換為 boolean，無執行時成本
3. 比 `process.env.NODE_ENV` 更簡潔

**錯誤處理策略**:
- 開發環境：拋出錯誤（幫助開發者快速發現問題）
- 生產環境：輸出 console.error + 使用 fallback 行為（避免整個應用崩潰）

### Rationale

- 開發環境的 throw Error 符合「快速失敗」原則
- 生產環境的 console.error + fallback 符合「健壯性」原則
- 使用 Vite 環境變數符合專案建置工具選擇

---

## 避免 `any` 的型別設計

### ZodSchema<any> 替代方案

**Problem**: `validation?: ZodSchema<any>` 使用了 `any`

**Solution**: 使用 `z.ZodTypeAny`

```typescript
import { z } from 'zod'

type FormConfig = {
  // ...
  validation?: z.ZodTypeAny  // ✅ 避免 any
}
```

**Rationale**:
- `z.ZodTypeAny` 是 Zod 提供的型別，代表任何 Zod schema
- 仍保持型別安全（必須是 Zod schema）
- 符合憲法「禁止 any」原則

---

## 總結與技術決策

| 項目 | 決策 | 理由 |
|------|------|------|
| 測試框架 | Vitest + @testing-library/react | 與 Vite 整合、符合憲法 |
| Schema 生成 | 動態生成完整 schema（含 optional） | 型別安全、行為一致 |
| Form 整合 | 使用 shadcn/ui 完整架構 | ARIA 自動化、符合現有風格 |
| 型別設計 | Discriminated Union | 編譯時型別安全 |
| 環境檢測 | `import.meta.env.DEV` | Vite 原生、編譯時替換 |
| 錯誤處理 | 開發拋錯、生產警告 | 快速失敗 vs 健壯性 |
| 避免 any | 使用 `z.ZodTypeAny` | 符合憲法要求 |

---

## 下一步

所有技術不確定性已解決，可進入 **Phase 1: Design Artifacts**：

1. data-model.md - 完整型別定義
2. contracts/ - TypeScript 介面檔案
3. quickstart.md - 使用範例

---

**Completed**: 2025-10-14
**Status**: ✅ All research items resolved, ready for Phase 1

# Data Model: 配置驅動的通用表單組件

**Feature**: 001-config-item-type
**Date**: 2025-10-14
**Purpose**: 定義 DynamicForm 組件的所有 TypeScript 型別與介面

---

## 核心型別定義

### SelectOption

下拉選單的單一選項。

```typescript
/**
 * 下拉選單選項
 *
 * @property value - 選項的值（提交時使用）
 * @property label - 選項的顯示文字
 *
 * @example
 * const option: SelectOption = {
 *   value: 'tw',
 *   label: '台灣'
 * }
 */
export type SelectOption = {
  value: string
  label: string
}
```

---

### FormConfig (Discriminated Union)

表單欄位配置，使用 discriminated union 確保型別安全。

```typescript
import { z } from 'zod'

/**
 * 基礎欄位配置（所有欄位類型共用的屬性）
 */
type BaseFieldConfig = {
  /** 欄位名稱（唯一識別符，用於表單資料的鍵） */
  name: string

  /** 欄位標籤文字（顯示在輸入框上方） */
  label: string

  /** 提示文字（可選，顯示在輸入框內） */
  placeholder?: string

  /** 預設值（可選，表單初始化時使用） */
  defaultValue?: string

  /**
   * Zod 驗證 schema（可選）
   *
   * @example
   * validation: z.string().min(3, '至少需要 3 個字元')
   * validation: z.string().email('請輸入有效的電子郵件')
   */
  validation?: z.ZodTypeAny
}

/**
 * 文字輸入框欄位配置
 *
 * @property type - 欄位類型（固定為 'input'）
 * @property options - 禁止使用（透過 never 型別確保）
 *
 * @example
 * const inputField: InputFieldConfig = {
 *   type: 'input',
 *   name: 'username',
 *   label: '使用者名稱',
 *   placeholder: '請輸入使用者名稱',
 *   validation: z.string().min(3)
 * }
 */
export type InputFieldConfig = BaseFieldConfig & {
  type: 'input'
  options?: never  // 確保 input 類型不能有 options
}

/**
 * 下拉選單欄位配置
 *
 * @property type - 欄位類型（固定為 'select'）
 * @property options - 下拉選單選項清單（必填）
 *
 * @example
 * const selectField: SelectFieldConfig = {
 *   type: 'select',
 *   name: 'country',
 *   label: '國家',
 *   options: [
 *     { value: 'tw', label: '台灣' },
 *     { value: 'jp', label: '日本' }
 *   ],
 *   validation: z.string()
 * }
 */
export type SelectFieldConfig = BaseFieldConfig & {
  type: 'select'
  options: SelectOption[]  // 必填
}

/**
 * 表單欄位配置（Discriminated Union）
 *
 * 根據 `type` 屬性自動推斷其他屬性：
 * - type='input' → options 不存在
 * - type='select' → options 必須提供
 *
 * @example
 * // TypeScript 自動推斷
 * const processField = (field: FormConfig) => {
 *   if (field.type === 'select') {
 *     // TypeScript 知道 field.options 必定存在
 *     console.log(field.options.length)
 *   }
 * }
 */
export type FormConfig = InputFieldConfig | SelectFieldConfig
```

---

### DynamicFormProps

DynamicForm 組件的 props 介面。

```typescript
/**
 * DynamicForm 組件的 props
 *
 * @property config - 表單欄位配置陣列
 * @property onSubmit - 表單提交回調函數（接收表單資料物件）
 * @property submitButtonText - 提交按鈕文字（可選，預設為「提交」）
 *
 * @example
 * <DynamicForm
 *   config={formConfig}
 *   onSubmit={(data) => console.log(data)}
 *   submitButtonText="送出表單"
 * />
 */
export type DynamicFormProps = {
  config: FormConfig[]
  onSubmit: (data: FormValues) => void | Promise<void>
  submitButtonText?: string
}
```

---

### FormValues

表單提交的資料物件型別。

```typescript
/**
 * 表單提交的資料物件
 *
 * - 鍵：欄位的 name
 * - 值：使用者輸入或選擇的值（string）
 *
 * @example
 * const formData: FormValues = {
 *   username: 'john_doe',
 *   country: 'tw',
 *   email: 'john@example.com'
 * }
 */
export type FormValues = Record<string, string>
```

---

## 輔助型別

### DynamicFormState

組件內部狀態管理（僅供內部使用）。

```typescript
/**
 * 組件內部狀態（非 export）
 *
 * 用於 react-hook-form 的 useForm 返回值
 */
type DynamicFormState = UseFormReturn<FormValues>
```

---

## 型別關係圖

```
FormConfig (Discriminated Union)
    ├─ InputFieldConfig
    │    ├─ BaseFieldConfig (共用屬性)
    │    ├─ type: 'input'
    │    └─ options?: never
    │
    └─ SelectFieldConfig
         ├─ BaseFieldConfig (共用屬性)
         ├─ type: 'select'
         └─ options: SelectOption[]

DynamicFormProps
    ├─ config: FormConfig[]
    ├─ onSubmit: (data: FormValues) => void | Promise<void>
    └─ submitButtonText?: string

FormValues
    └─ Record<string, string>

SelectOption
    ├─ value: string
    └─ label: string
```

---

## 驗證規則範例

使用 Zod 定義驗證規則：

```typescript
import { z } from 'zod'

// 必填欄位
const requiredField = z.string().min(1, '此欄位為必填')

// 最小長度
const usernameValidation = z.string().min(3, '使用者名稱至少需要 3 個字元')

// 電子郵件
const emailValidation = z.string().email('請輸入有效的電子郵件地址')

// 自訂錯誤訊息
const passwordValidation = z
  .string()
  .min(8, '密碼至少需要 8 個字元')
  .regex(/[A-Z]/, '密碼必須包含至少一個大寫字母')

// 組合驗證
const ageValidation = z
  .string()
  .refine((val) => !isNaN(Number(val)), '請輸入有效的數字')
  .refine((val) => Number(val) >= 18, '年齡必須大於 18 歲')
```

---

## 預設值生成

根據配置生成表單預設值：

```typescript
/**
 * 根據配置陣列生成預設值物件
 *
 * @param config - 表單欄位配置陣列
 * @returns 預設值物件
 *
 * @example
 * const config = [
 *   { type: 'input', name: 'username', label: '使用者名稱', defaultValue: 'admin' },
 *   { type: 'input', name: 'email', label: '電子郵件' }
 * ]
 *
 * getDefaultValues(config)
 * // { username: 'admin', email: '' }
 */
export const getDefaultValues = (config: FormConfig[]): FormValues => {
  return config.reduce((acc, field) => {
    acc[field.name] = field.defaultValue ?? ''
    return acc
  }, {} as FormValues)
}
```

---

## Schema 生成

根據配置動態生成 Zod schema：

```typescript
import { z } from 'zod'

/**
 * 根據配置陣列動態生成 Zod schema
 *
 * @param config - 表單欄位配置陣列
 * @returns Zod object schema
 *
 * @example
 * const config = [
 *   { type: 'input', name: 'username', label: '使用者名稱', validation: z.string().min(3) },
 *   { type: 'input', name: 'email', label: '電子郵件' }
 * ]
 *
 * const schema = buildSchema(config)
 * // z.object({ username: z.string().min(3), email: z.string().optional() })
 */
export const buildSchema = (config: FormConfig[]) => {
  const shape: Record<string, z.ZodTypeAny> = {}

  config.forEach((field) => {
    if (field.validation) {
      shape[field.name] = field.validation
    } else {
      // 無驗證時使用 optional string
      shape[field.name] = z.string().optional()
    }
  })

  return z.object(shape)
}
```

---

## 型別安全示範

### 編譯時型別檢查

```typescript
// ✅ 正確：type='select' 時提供 options
const selectField: FormConfig = {
  type: 'select',
  name: 'country',
  label: '國家',
  options: [{ value: 'tw', label: '台灣' }]
}

// ❌ 錯誤：type='select' 時缺少 options
const invalidSelect: FormConfig = {
  type: 'select',
  name: 'country',
  label: '國家'
  // TypeScript 錯誤：Property 'options' is missing
}

// ✅ 正確：type='input' 時不提供 options
const inputField: FormConfig = {
  type: 'input',
  name: 'username',
  label: '使用者名稱'
}

// ❌ 錯誤：type='input' 時提供 options
const invalidInput: FormConfig = {
  type: 'input',
  name: 'username',
  label: '使用者名稱',
  options: []  // TypeScript 錯誤：Type 'never' is not assignable to type 'undefined'
}
```

### 執行時型別窄化

```typescript
const renderField = (field: FormConfig) => {
  if (field.type === 'select') {
    // TypeScript 自動推斷 field 為 SelectFieldConfig
    // field.options 的型別為 SelectOption[]（必定存在）
    return <Select options={field.options} />
  } else {
    // TypeScript 自動推斷 field 為 InputFieldConfig
    // field.options 的型別為 never（不存在）
    return <Input />
  }
}
```

---

## 總結

本資料模型定義了 DynamicForm 組件的所有型別，關鍵特點：

1. **Discriminated Union**: 確保 type='select' 時 options 必填
2. **無 any 使用**: 使用 `z.ZodTypeAny` 避免 any 型別
3. **完整 JSDoc**: 所有型別具備繁體中文文件
4. **型別安全**: 編譯時檢查 + 執行時型別窄化
5. **符合憲法**: ES6+、TypeScript strict mode、無空介面

**Next**: contracts/ 目錄將包含這些型別的獨立檔案

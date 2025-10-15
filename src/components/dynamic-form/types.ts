import { z } from 'zod'

/**
 * 下拉選單選項
 *
 * @property value - 選項的值（提交時使用）
 * @property label - 選項的顯示文字
 *
 * @example
 * ```typescript
 * const option: SelectOption = {
 *   value: 'tw',
 *   label: '台灣'
 * }
 * ```
 */
export type SelectOption = {
  value: string
  label: string
}

/**
 * 基礎欄位配置（所有欄位類型共用的屬性）
 */
type BaseFieldConfig = {
  /** 欄位名稱（唯一識別符） */
  name: string
  /** 欄位標籤文字 */
  label: string
  /** 提示文字（可選） */
  placeholder?: string
  /** 預設值（可選） */
  defaultValue?: string
  /** Zod 驗證 schema（可選） */
  validation?: z.ZodTypeAny
}

/**
 * 文字輸入框欄位配置
 *
 * @example
 * ```typescript
 * const inputField: InputFieldConfig = {
 *   type: 'input',
 *   name: 'username',
 *   label: '使用者名稱',
 *   placeholder: '請輸入使用者名稱',
 *   validation: z.string().min(3, '至少需要 3 個字元')
 * }
 * ```
 */
export type InputFieldConfig = BaseFieldConfig & {
  type: 'input'
  options?: never
}

/**
 * 下拉選單欄位配置
 *
 * @example
 * ```typescript
 * const selectField: SelectFieldConfig = {
 *   type: 'select',
 *   name: 'country',
 *   label: '國家',
 *   options: [
 *     { value: 'tw', label: '台灣' },
 *     { value: 'jp', label: '日本' }
 *   ]
 * }
 * ```
 */
export type SelectFieldConfig = BaseFieldConfig & {
  type: 'select'
  options: SelectOption[]
}

/**
 * 表單欄位配置（Discriminated Union）
 *
 * 使用 TypeScript discriminated union 確保型別安全：
 * - 當 type='input' 時，options 屬性不可用
 * - 當 type='select' 時，options 屬性必填
 *
 * @example
 * ```typescript
 * const config: FormConfig[] = [
 *   {
 *     type: 'input',
 *     name: 'username',
 *     label: '使用者名稱'
 *   },
 *   {
 *     type: 'select',
 *     name: 'role',
 *     label: '角色',
 *     options: [
 *       { value: 'admin', label: '管理員' },
 *       { value: 'user', label: '一般使用者' }
 *     ]
 *   }
 * ]
 * ```
 */
export type FormConfig = InputFieldConfig | SelectFieldConfig

/**
 * 表單提交的資料物件
 *
 * - 鍵：欄位的 name
 * - 值：使用者輸入或選擇的值（string）
 *
 * @example
 * ```typescript
 * const formValues: FormValues = {
 *   username: 'john_doe',
 *   email: 'john@example.com',
 *   country: 'tw'
 * }
 * ```
 */
export type FormValues = Record<string, string>

/**
 * DynamicForm 組件的 props
 *
 * @property config - 表單欄位配置陣列
 * @property onSubmit - 表單提交回調函數（可以是同步或非同步）
 * @property submitButtonText - 提交按鈕文字（可選，預設為「提交」）
 *
 * @example
 * ```typescript
 * const MyForm = () => {
 *   const config: FormConfig[] = [
 *     {
 *       type: 'input',
 *       name: 'email',
 *       label: '電子郵件',
 *       validation: z.string().email('請輸入有效的電子郵件')
 *     }
 *   ]
 *
 *   const handleSubmit = (data: FormValues) => {
 *     console.log('表單資料：', data)
 *   }
 *
 *   return (
 *     <DynamicForm
 *       config={config}
 *       onSubmit={handleSubmit}
 *       submitButtonText="送出"
 *     />
 *   )
 * }
 * ```
 */
export type DynamicFormProps = {
  config: FormConfig[]
  onSubmit: (data: FormValues) => void | Promise<void>
  submitButtonText?: string
}

import type { FormConfig } from './FormConfig'
import type { FormValues } from './FormValues'

/**
 * DynamicForm 組件的 props
 *
 * @property config - 表單欄位配置陣列
 * @property onSubmit - 表單提交回調函數
 * @property submitButtonText - 提交按鈕文字（可選，預設為「提交」）
 */
export type DynamicFormProps = {
  config: FormConfig[]
  onSubmit: (data: FormValues) => void | Promise<void>
  submitButtonText?: string
}

import { z } from 'zod'

/**
 * 下拉選單選項
 *
 * @property value - 選項的值（提交時使用）
 * @property label - 選項的顯示文字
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
 */
export type InputFieldConfig = BaseFieldConfig & {
  type: 'input'
  options?: never
}

/**
 * 下拉選單欄位配置
 */
export type SelectFieldConfig = BaseFieldConfig & {
  type: 'select'
  options: SelectOption[]
}

/**
 * 表單欄位配置（Discriminated Union）
 */
export type FormConfig = InputFieldConfig | SelectFieldConfig

import { z } from 'zod'
import type { FormConfig, FormValues } from './types'

/**
 * 根據表單配置生成預設值物件
 *
 * 遍歷所有欄位配置，提取每個欄位的 defaultValue（如果存在），
 * 生成符合 react-hook-form 的初始值物件。
 *
 * @param config - 表單欄位配置陣列
 * @returns 預設值物件，鍵為欄位 name，值為 defaultValue（若無則為空字串）
 *
 * @example
 * ```typescript
 * const config: FormConfig[] = [
 *   { type: 'input', name: 'username', label: '使用者名稱', defaultValue: 'guest' },
 *   { type: 'input', name: 'email', label: '電子郵件' }
 * ]
 *
 * const defaultValues = getDefaultValues(config)
 * // { username: 'guest', email: '' }
 * ```
 */
export function getDefaultValues(config: FormConfig[]): FormValues {
  const defaultValues: FormValues = {}

  config.forEach((field) => {
    defaultValues[field.name] = field.defaultValue || ''
  })

  return defaultValues
}

/**
 * 根據表單配置動態生成 Zod 驗證 schema
 *
 * 遍歷所有欄位配置，根據每個欄位的 validation 屬性動態建立 Zod object schema。
 * - 如果欄位有 validation 屬性，使用該 schema
 * - 如果欄位沒有 validation 屬性，使用 z.string().optional()（可選欄位）
 *
 * 生成的 schema 將用於 react-hook-form 的 zodResolver。
 *
 * @param config - 表單欄位配置陣列
 * @returns Zod object schema，用於 react-hook-form 驗證
 *
 * @example
 * ```typescript
 * const config: FormConfig[] = [
 *   {
 *     type: 'input',
 *     name: 'username',
 *     label: '使用者名稱',
 *     validation: z.string().min(3, '至少需要 3 個字元')
 *   },
 *   {
 *     type: 'input',
 *     name: 'bio',
 *     label: '個人簡介'
 *     // 無 validation 屬性，將使用 z.string().optional()
 *   }
 * ]
 *
 * const schema = buildSchema(config)
 * // z.object({
 * //   username: z.string().min(3, '至少需要 3 個字元'),
 * //   bio: z.string().optional()
 * // })
 * ```
 */
export function buildSchema(config: FormConfig[]) {
  const shape: Record<string, z.ZodTypeAny> = {}

  config.forEach((field) => {
    if (field.validation) {
      // 使用配置中提供的 Zod schema
      shape[field.name] = field.validation
    } else {
      // 無驗證要求，使用 optional string
      shape[field.name] = z.string().optional()
    }
  })

  return z.object(shape)
}

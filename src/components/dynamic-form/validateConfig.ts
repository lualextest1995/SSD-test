import type { FormConfig } from './types'

/**
 * 驗證表單配置的正確性
 *
 * 檢查以下潛在錯誤：
 * 1. **重複的欄位 name**：確保每個欄位的 name 唯一
 * 2. **空的 options 陣列**：檢查 select 欄位是否有可用選項
 * 3. **不支援的欄位類型**：檢查是否有無效的 type 值
 *
 * **錯誤處理策略**：
 * - **開發環境** (`import.meta.env.DEV === true`)：拋出 Error，立即終止執行
 * - **生產環境** (`import.meta.env.DEV === false`)：輸出 console.error，不中斷執行
 *
 * @param config - 表單欄位配置陣列
 * @throws {Error} 在開發環境下，當發現配置錯誤時拋出
 *
 * @example
 * ```typescript
 * // 正確的配置
 * const validConfig: FormConfig[] = [
 *   { type: 'input', name: 'username', label: '使用者名稱' },
 *   { type: 'select', name: 'country', label: '國家', options: [{ value: 'tw', label: '台灣' }] }
 * ]
 * validateConfig(validConfig) // 通過
 *
 * // 錯誤的配置：重複 name
 * const invalidConfig: FormConfig[] = [
 *   { type: 'input', name: 'username', label: '使用者名稱' },
 *   { type: 'input', name: 'username', label: '別名' } // ❌ 重複
 * ]
 * validateConfig(invalidConfig) // 開發環境：拋出 Error / 生產環境：console.error
 * ```
 */
export function validateConfig(config: FormConfig[]): void {
  // 檢查重複的欄位 name（使用 Set 優化，O(n) 而非 O(n²)）
  const names = new Set<string>()
  const duplicates = new Set<string>()

  config.forEach((field) => {
    if (names.has(field.name)) {
      duplicates.add(field.name)
    }
    names.add(field.name)
  })

  if (duplicates.size > 0) {
    const message = `表單配置錯誤：發現重複的欄位 name: ${[...duplicates].join(', ')}`

    if (import.meta.env.DEV) {
      throw new Error(message)
    } else {
      console.error(`[DynamicForm Error] ${message}`)
    }
  }

  // 檢查 select 欄位的 options 是否為空
  config.forEach((field) => {
    if (field.type === 'select' && field.options.length === 0) {
      const message = `表單配置錯誤：欄位 "${field.name}" 的 options 陣列為空`

      if (import.meta.env.DEV) {
        console.warn(`[DynamicForm Warning] ${message}`)
      }
    }
  })

  // 檢查不支援的欄位類型
  // 使用 unknown 來處理可能的無效型別（TypeScript 無法在編譯時捕捉到的執行時錯誤）
  config.forEach((field) => {
    const fieldType = field.type
    if (fieldType !== 'input' && fieldType !== 'select') {
      // 在執行時，使用者可能傳入不符合 FormConfig 型別的物件
      const unknownField = field as unknown as { type: string; name: string }
      const message = `表單配置錯誤：欄位 "${unknownField.name}" 的 type "${unknownField.type}" 不支援（僅支援 'input' 和 'select'）`

      if (import.meta.env.DEV) {
        console.warn(`[DynamicForm Warning] ${message}`)
      }
    }
  })
}

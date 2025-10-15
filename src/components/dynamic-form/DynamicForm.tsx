import { useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import type { DynamicFormProps, FormValues } from './types'
import { validateConfig } from './validateConfig'
import { getDefaultValues, buildSchema } from './utils'

/**
 * 配置驅動的通用表單組件
 *
 * 根據傳入的配置陣列自動渲染表單欄位（input 和 select），
 * 整合 react-hook-form 進行狀態管理，使用 zod 提供可選的驗證功能。
 *
 * **功能特色**：
 * - 配置驅動：只需傳入配置陣列，無需手動編寫表單元件
 * - 型別安全：使用 TypeScript discriminated union 確保型別正確
 * - 驗證支援：可選的 Zod schema 驗證
 * - 錯誤處理：自動顯示驗證錯誤訊息
 * - 可訪問性：使用 shadcn/ui 組件，內建 ARIA 標籤支援
 *
 * **支援的欄位類型**：
 * - `input`: 文字輸入框
 * - `select`: 下拉選單
 *
 * @param config - 表單欄位配置陣列
 * @param onSubmit - 表單提交回調函數（可同步或非同步）
 * @param submitButtonText - 提交按鈕文字（可選，預設為「提交」）
 *
 * @example
 * ```typescript
 * import { DynamicForm } from '@/components/dynamic-form'
 * import { z } from 'zod'
 *
 * const MyForm = () => {
 *   const config: FormConfig[] = [
 *     {
 *       type: 'input',
 *       name: 'username',
 *       label: '使用者名稱',
 *       placeholder: '請輸入使用者名稱',
 *       validation: z.string().min(3, '至少需要 3 個字元')
 *     },
 *     {
 *       type: 'select',
 *       name: 'role',
 *       label: '角色',
 *       options: [
 *         { value: 'admin', label: '管理員' },
 *         { value: 'user', label: '一般使用者' }
 *       ]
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
export function DynamicForm({
  config,
  onSubmit,
  submitButtonText = '提交',
}: DynamicFormProps) {
  // 在開發環境立即驗證配置（避免不必要的 useEffect）
  if (import.meta.env.DEV) {
    validateConfig(config)
  }

  // 使用 useMemo 避免每次渲染都重新建立 schema（效能優化）
  const schema = useMemo(() => buildSchema(config), [config])

  // 使用 useMemo 避免每次渲染都重新建立 defaultValues（效能優化）
  const defaultValues = useMemo(() => getDefaultValues(config), [config])

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues,
  })

  // 包裝 onSubmit，確保只傳遞表單資料（不含事件物件）
  const handleFormSubmit = (data: FormValues): void | Promise<void> => {
    return onSubmit(data)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-6">
        {/* 渲染所有欄位 */}
        {config.map((fieldConfig) => {
          // TypeScript discriminated union 確保這裡只有 'input' | 'select'
          // validateConfig 已經在開發環境檢查過不支援的類型

          return (
            <FormField
              key={fieldConfig.name}
              control={form.control}
              name={fieldConfig.name}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{fieldConfig.label}</FormLabel>
                  <FormControl>
                    {/* 根據欄位類型渲染對應的組件 */}
                    {fieldConfig.type === 'input' ? (
                      <Input
                        placeholder={fieldConfig.placeholder}
                        {...field}
                      />
                    ) : (
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        disabled={fieldConfig.options.length === 0}
                      >
                        <SelectTrigger>
                          <SelectValue
                            placeholder={
                              fieldConfig.options.length === 0
                                ? '無可選項目'
                                : fieldConfig.placeholder
                            }
                          />
                        </SelectTrigger>
                        <SelectContent>
                          {fieldConfig.options.map((option) => (
                            <SelectItem key={option.value} value={option.value}>
                              {option.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          )
        })}

        {/* 提交按鈕 */}
        <Button type="submit" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? '提交中...' : submitButtonText}
        </Button>
      </form>
    </Form>
  )
}

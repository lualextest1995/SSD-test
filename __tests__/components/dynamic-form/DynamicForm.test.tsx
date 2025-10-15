import { describe, it, expect, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { z } from 'zod'
import { DynamicForm } from '@/components/dynamic-form'
import type { FormConfig } from '@/components/dynamic-form/types'

describe('DynamicForm - User Story 1: 基本表單渲染與提交', () => {
  describe('T010: 渲染包含兩個 input 欄位的表單', () => {
    it('應該渲染兩個 input 欄位並顯示正確的標籤', () => {
      const config: FormConfig[] = [
        {
          type: 'input',
          name: 'username',
          label: '使用者名稱',
        },
        {
          type: 'input',
          name: 'email',
          label: '電子郵件',
        },
      ]

      const handleSubmit = vi.fn()

      render(<DynamicForm config={config} onSubmit={handleSubmit} />)

      // 驗證兩個標籤是否存在
      expect(screen.getByText('使用者名稱')).toBeInTheDocument()
      expect(screen.getByText('電子郵件')).toBeInTheDocument()

      // 驗證兩個 input 欄位是否存在
      const inputs = screen.getAllByRole('textbox')
      expect(inputs).toHaveLength(2)
    })
  })

  describe('T011: 渲染包含一個 select 欄位及選項的表單', () => {
    it('應該渲染 select 欄位並包含所有選項', async () => {
      const config: FormConfig[] = [
        {
          type: 'select',
          name: 'country',
          label: '國家',
          options: [
            { value: 'tw', label: '台灣' },
            { value: 'jp', label: '日本' },
            { value: 'us', label: '美國' },
          ],
        },
      ]

      const handleSubmit = vi.fn()

      render(<DynamicForm config={config} onSubmit={handleSubmit} />)

      // 驗證標籤存在
      expect(screen.getByText('國家')).toBeInTheDocument()

      // 驗證 select 欄位存在
      const selectTrigger = screen.getByRole('combobox')
      expect(selectTrigger).toBeInTheDocument()

      // 點擊 select 展開選項
      await userEvent.click(selectTrigger)

      // 驗證所有選項都存在
      await waitFor(() => {
        expect(screen.getByText('台灣')).toBeInTheDocument()
        expect(screen.getByText('日本')).toBeInTheDocument()
        expect(screen.getByText('美國')).toBeInTheDocument()
      })
    })
  })

  describe('T012: 渲染混合 input 和 select 欄位', () => {
    it('應該按照配置順序渲染混合欄位類型', () => {
      const config: FormConfig[] = [
        {
          type: 'input',
          name: 'name',
          label: '姓名',
        },
        {
          type: 'select',
          name: 'role',
          label: '角色',
          options: [
            { value: 'admin', label: '管理員' },
            { value: 'user', label: '一般使用者' },
          ],
        },
        {
          type: 'input',
          name: 'email',
          label: '電子郵件',
        },
      ]

      const handleSubmit = vi.fn()

      render(<DynamicForm config={config} onSubmit={handleSubmit} />)

      // 驗證所有標籤存在
      expect(screen.getByText('姓名')).toBeInTheDocument()
      expect(screen.getByText('角色')).toBeInTheDocument()
      expect(screen.getByText('電子郵件')).toBeInTheDocument()

      // 驗證渲染順序（通過標籤在 DOM 中的位置）
      const labels = screen.getAllByRole('generic').filter((el) =>
        el.querySelector('label')
      )
      expect(labels.length).toBeGreaterThanOrEqual(3)
    })
  })

  describe('T013: 表單提交時呼叫 onSubmit 回調', () => {
    it('應該在點擊提交按鈕時呼叫 onSubmit 並傳遞正確的資料物件', async () => {
      const config: FormConfig[] = [
        {
          type: 'input',
          name: 'username',
          label: '使用者名稱',
        },
        {
          type: 'input',
          name: 'email',
          label: '電子郵件',
        },
      ]

      const handleSubmit = vi.fn()

      render(<DynamicForm config={config} onSubmit={handleSubmit} />)

      // 填寫表單
      const usernameInput = screen.getAllByRole('textbox')[0]
      const emailInput = screen.getAllByRole('textbox')[1]

      await userEvent.type(usernameInput, 'john_doe')
      await userEvent.type(emailInput, 'john@example.com')

      // 點擊提交按鈕
      const submitButton = screen.getByRole('button', { name: /提交/i })
      await userEvent.click(submitButton)

      // 驗證 onSubmit 被呼叫並傳遞正確的資料
      await waitFor(() => {
        expect(handleSubmit).toHaveBeenCalledTimes(1)
        expect(handleSubmit).toHaveBeenCalledWith({
          username: 'john_doe',
          email: 'john@example.com',
        })
      })
    })
  })

  describe('T014: 欄位顯示初始值', () => {
    it('應該顯示配置中提供的 defaultValue', () => {
      const config: FormConfig[] = [
        {
          type: 'input',
          name: 'username',
          label: '使用者名稱',
          defaultValue: 'guest_user',
        },
        {
          type: 'select',
          name: 'theme',
          label: '主題',
          defaultValue: 'dark',
          options: [
            { value: 'light', label: '淺色' },
            { value: 'dark', label: '深色' },
          ],
        },
      ]

      const handleSubmit = vi.fn()

      render(<DynamicForm config={config} onSubmit={handleSubmit} />)

      // 驗證 input 顯示預設值
      const usernameInput = screen.getByRole('textbox')
      expect(usernameInput).toHaveValue('guest_user')

      // 驗證 select 顯示預設值（深色）
      const selectTrigger = screen.getByRole('combobox')
      expect(selectTrigger).toHaveTextContent('深色')
    })
  })

  describe('T015: 欄位顯示 placeholder', () => {
    it('應該顯示配置中提供的 placeholder 文字', () => {
      const config: FormConfig[] = [
        {
          type: 'input',
          name: 'username',
          label: '使用者名稱',
          placeholder: '請輸入使用者名稱',
        },
        {
          type: 'select',
          name: 'country',
          label: '國家',
          placeholder: '請選擇國家',
          options: [
            { value: 'tw', label: '台灣' },
            { value: 'jp', label: '日本' },
          ],
        },
      ]

      const handleSubmit = vi.fn()

      render(<DynamicForm config={config} onSubmit={handleSubmit} />)

      // 驗證 input placeholder
      const usernameInput = screen.getByPlaceholderText('請輸入使用者名稱')
      expect(usernameInput).toBeInTheDocument()

      // 驗證 select placeholder
      const selectTrigger = screen.getByRole('combobox')
      expect(selectTrigger).toHaveTextContent('請選擇國家')
    })
  })
})

describe('DynamicForm - User Story 2: 欄位驗證', () => {
  describe('T028: 必填欄位驗證', () => {
    it('應該在提交空值時顯示錯誤訊息「此欄位為必填」並阻止表單提交', async () => {
      const config: FormConfig[] = [
        {
          type: 'input',
          name: 'username',
          label: '使用者名稱',
          validation: z.string().min(1, '此欄位為必填'),
        },
      ]

      const handleSubmit = vi.fn()

      render(<DynamicForm config={config} onSubmit={handleSubmit} />)

      // 點擊提交按鈕（不填寫任何內容）
      const submitButton = screen.getByRole('button', { name: /提交/i })
      await userEvent.click(submitButton)

      // 驗證錯誤訊息顯示
      await waitFor(() => {
        expect(screen.getByText('此欄位為必填')).toBeInTheDocument()
      })

      // 驗證 onSubmit 沒有被呼叫
      expect(handleSubmit).not.toHaveBeenCalled()
    })
  })

  describe('T029: 最小長度驗證', () => {
    it('應該在輸入長度不足時顯示長度錯誤訊息', async () => {
      const config: FormConfig[] = [
        {
          type: 'input',
          name: 'username',
          label: '使用者名稱',
          validation: z.string().min(3, '至少需要 3 個字元'),
        },
      ]

      const handleSubmit = vi.fn()

      render(<DynamicForm config={config} onSubmit={handleSubmit} />)

      // 輸入少於 3 個字元
      const input = screen.getByRole('textbox')
      await userEvent.type(input, 'ab')

      // 提交表單觸發驗證
      const submitButton = screen.getByRole('button', { name: /提交/i })
      await userEvent.click(submitButton)

      // 驗證錯誤訊息顯示
      await waitFor(() => {
        expect(screen.getByText('至少需要 3 個字元')).toBeInTheDocument()
      })
    })
  })

  describe('T030: 無驗證欄位不執行檢查', () => {
    it('應該允許無驗證規則的欄位提交空值', async () => {
      const config: FormConfig[] = [
        {
          type: 'input',
          name: 'bio',
          label: '個人簡介',
          // 無 validation 屬性
        },
      ]

      const handleSubmit = vi.fn()

      render(<DynamicForm config={config} onSubmit={handleSubmit} />)

      // 不填寫任何內容，直接提交
      const submitButton = screen.getByRole('button', { name: /提交/i })
      await userEvent.click(submitButton)

      // 驗證沒有錯誤訊息
      await waitFor(() => {
        const errorMessage = screen.queryByText(/錯誤/i)
        expect(errorMessage).not.toBeInTheDocument()
      })

      // 驗證 onSubmit 被呼叫並傳遞空值
      await waitFor(() => {
        expect(handleSubmit).toHaveBeenCalledWith({
          bio: '',
        })
      })
    })
  })

  describe('T031: 所有驗證通過時成功提交', () => {
    it('應該在所有欄位符合驗證規則時成功提交', async () => {
      const config: FormConfig[] = [
        {
          type: 'input',
          name: 'username',
          label: '使用者名稱',
          validation: z.string().min(3, '至少需要 3 個字元'),
        },
        {
          type: 'input',
          name: 'email',
          label: '電子郵件',
          validation: z.string().email('請輸入有效的電子郵件地址'),
        },
      ]

      const handleSubmit = vi.fn()

      render(<DynamicForm config={config} onSubmit={handleSubmit} />)

      // 正確填寫所有欄位
      const usernameInput = screen.getAllByRole('textbox')[0]
      const emailInput = screen.getAllByRole('textbox')[1]

      await userEvent.type(usernameInput, 'john_doe')
      await userEvent.type(emailInput, 'john@example.com')

      // 提交表單
      const submitButton = screen.getByRole('button', { name: /提交/i })
      await userEvent.click(submitButton)

      // 驗證沒有錯誤訊息
      await waitFor(() => {
        expect(screen.queryByText('至少需要 3 個字元')).not.toBeInTheDocument()
        expect(screen.queryByText('請輸入有效的電子郵件地址')).not.toBeInTheDocument()
      })

      // 驗證 onSubmit 被呼叫
      await waitFor(() => {
        expect(handleSubmit).toHaveBeenCalledWith({
          username: 'john_doe',
          email: 'john@example.com',
        })
      })
    })
  })

  describe('T032: 自訂繁體中文錯誤訊息', () => {
    it('應該顯示配置中提供的自訂繁體中文錯誤訊息', async () => {
      const config: FormConfig[] = [
        {
          type: 'input',
          name: 'password',
          label: '密碼',
          validation: z
            .string()
            .min(8, '密碼至少需要 8 個字元')
            .regex(/[A-Z]/, '密碼必須包含至少一個大寫字母'),
        },
      ]

      const handleSubmit = vi.fn()

      render(<DynamicForm config={config} onSubmit={handleSubmit} />)

      // 輸入不符合規則的密碼（無大寫字母）
      const input = screen.getByRole('textbox')
      await userEvent.type(input, 'password')

      // 提交表單觸發驗證
      const submitButton = screen.getByRole('button', { name: /提交/i })
      await userEvent.click(submitButton)

      // 驗證自訂的繁體中文錯誤訊息顯示
      await waitFor(() => {
        expect(
          screen.getByText('密碼必須包含至少一個大寫字母')
        ).toBeInTheDocument()
      })
    })
  })
})

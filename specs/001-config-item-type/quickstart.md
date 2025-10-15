# Quickstart: 配置驅動的通用表單組件

**Feature**: 001-config-item-type
**Component**: `<DynamicForm />`
**Date**: 2025-10-14

本指南提供 DynamicForm 組件的快速使用範例。

---

## 安裝與匯入

```typescript
import { DynamicForm } from '@/components/dynamic-form'
import { z } from 'zod'
```

---

## 範例 1: 基本使用（僅 Input 欄位）

```typescript
import { DynamicForm } from '@/components/dynamic-form'

const BasicForm = () => {
  const config = [
    {
      type: 'input' as const,
      name: 'username',
      label: '使用者名稱',
      placeholder: '請輸入使用者名稱'
    },
    {
      type: 'input' as const,
      name: 'email',
      label: '電子郵件',
      placeholder: 'example@email.com'
    }
  ]

  const handleSubmit = (data) => {
    console.log('表單資料：', data)
    // { username: '...', email: '...' }
  }

  return <DynamicForm config={config} onSubmit={handleSubmit} />
}
```

---

## 範例 2: 使用 Select 欄位

```typescript
const FormWithSelect = () => {
  const config = [
    {
      type: 'input' as const,
      name: 'name',
      label: '姓名'
    },
    {
      type: 'select' as const,
      name: 'country',
      label: '國家',
      options: [
        { value: 'tw', label: '台灣' },
        { value: 'jp', label: '日本' },
        { value: 'us', label: '美國' }
      ]
    }
  ]

  return <DynamicForm config={config} onSubmit={console.log} />
}
```

---

## 範例 3: 啟用驗證（使用 Zod）

```typescript
import { z } from 'zod'

const ValidatedForm = () => {
  const config = [
    {
      type: 'input' as const,
      name: 'username',
      label: '使用者名稱',
      validation: z.string().min(3, '使用者名稱至少需要 3 個字元')
    },
    {
      type: 'input' as const,
      name: 'email',
      label: '電子郵件',
      validation: z.string().email('請輸入有效的電子郵件地址')
    },
    {
      type: 'input' as const,
      name: 'age',
      label: '年齡',
      validation: z
        .string()
        .refine((val) => !isNaN(Number(val)), '請輸入有效的數字')
        .refine((val) => Number(val) >= 18, '年齡必須大於 18 歲')
    }
  ]

  return <DynamicForm config={config} onSubmit={console.log} />
}
```

---

## 範例 4: 預設值與自訂提交按鈕文字

```typescript
const FormWithDefaults = () => {
  const config = [
    {
      type: 'input' as const,
      name: 'username',
      label: '使用者名稱',
      defaultValue: 'guest_user'
    },
    {
      type: 'select' as const,
      name: 'theme',
      label: '主題',
      defaultValue: 'dark',
      options: [
        { value: 'light', label: '淺色' },
        { value: 'dark', label: '深色' }
      ]
    }
  ]

  return (
    <DynamicForm
      config={config}
      onSubmit={console.log}
      submitButtonText="儲存設定"
    />
  )
}
```

---

## 範例 5: 非同步提交（API 請求）

```typescript
const AsyncForm = () => {
  const config = [
    {
      type: 'input' as const,
      name: 'title',
      label: '標題',
      validation: z.string().min(1, '標題為必填')
    },
    {
      type: 'input' as const,
      name: 'content',
      label: '內容'
    }
  ]

  const handleSubmit = async (data) => {
    try {
      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })

      if (response.ok) {
        alert('提交成功！')
      }
    } catch (error) {
      console.error('提交失敗：', error)
    }
  }

  return <DynamicForm config={config} onSubmit={handleSubmit} />
}
```

---

## 範例 6: 複雜驗證規則

```typescript
const ComplexValidation = () => {
  const config = [
    {
      type: 'input' as const,
      name: 'password',
      label: '密碼',
      validation: z
        .string()
        .min(8, '密碼至少需要 8 個字元')
        .regex(/[A-Z]/, '密碼必須包含至少一個大寫字母')
        .regex(/[a-z]/, '密碼必須包含至少一個小寫字母')
        .regex(/[0-9]/, '密碼必須包含至少一個數字')
    },
    {
      type: 'select' as const,
      name: 'role',
      label: '角色',
      options: [
        { value: 'admin', label: '管理員' },
        { value: 'user', label: '一般使用者' }
      ],
      validation: z.string()
    }
  ]

  return <DynamicForm config={config} onSubmit={console.log} />
}
```

---

## TypeScript 完整範例

```typescript
import { DynamicForm, type FormConfig } from '@/components/dynamic-form'
import { z } from 'zod'

const FullTypeScriptExample = () => {
  // 使用明確的型別定義
  const formConfig: FormConfig[] = [
    {
      type: 'input',
      name: 'fullName',
      label: '全名',
      placeholder: '請輸入您的全名',
      defaultValue: '',
      validation: z.string().min(2, '全名至少需要 2 個字元')
    },
    {
      type: 'select',
      name: 'department',
      label: '部門',
      options: [
        { value: 'engineering', label: '工程部' },
        { value: 'marketing', label: '行銷部' },
        { value: 'sales', label: '業務部' }
      ],
      validation: z.string().min(1, '請選擇部門')
    }
  ]

  const handleSubmit = (data: Record<string, string>) => {
    console.log('提交的資料：', data)
  }

  return (
    <DynamicForm
      config={formConfig}
      onSubmit={handleSubmit}
      submitButtonText="提交表單"
    />
  )
}

export default FullTypeScriptExample
```

---

## 錯誤處理範例

DynamicForm 會自動處理以下錯誤情況：

```typescript
// 1. 重複的欄位名稱（開發環境會拋出錯誤）
const configWithDuplicates = [
  { type: 'input' as const, name: 'username', label: '使用者名稱' },
  { type: 'input' as const, name: 'username', label: '別名' }  // ❌ 重複
]
// 開發環境：throw Error
// 生產環境：console.error + 使用最後一個

// 2. 空的 options 陣列
const configWithEmptyOptions = [
  {
    type: 'select' as const,
    name: 'empty',
    label: '空選單',
    options: []  // ⚠️ 下拉選單會被禁用並顯示「無可選項目」
  }
]

// 3. 驗證失敗
// 自動顯示錯誤訊息於欄位下方
// 阻止表單提交直到所有驗證通過
```

---

## 總結

DynamicForm 組件提供：

- ✅ 配置驅動，減少重複程式碼
- ✅ 完整的 TypeScript 型別支援
- ✅ 整合 react-hook-form 和 zod 驗證
- ✅ 使用 shadcn/ui 組件，符合專案風格
- ✅ 自動錯誤處理與可訪問性支援

**下一步**: 執行 `/speckit.tasks` 生成實作任務清單

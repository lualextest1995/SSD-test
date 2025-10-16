// ============================================
// FormExampleExternalTrigger.tsx - 展示外部觸發提交的範例
// ============================================

"use client";

import { useState, useRef } from "react";
import { z } from "zod";
import {
  Form,
  FIELD_TYPES,
  LABEL_POSITIONS,
  type FormConfig,
  type FormRef,
} from "@/components/AppForm";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

// 定義表單資料類型
type UserInfoValues = {
  name: string;
  email: string;
  role: string;
};

// Zod 驗證 Schema
const userInfoSchema = z.object({
  name: z.string().min(2, "姓名至少需要 2 個字符"),
  email: z.string().email("請輸入有效的電子郵件地址"),
  role: z.string().min(1, "請選擇角色"),
});

export default function FormExampleExternalTrigger() {
  const [formData, setFormData] = useState<UserInfoValues>({
    name: "",
    email: "",
    role: "",
  });

  const formRef = useRef<FormRef>(null);

  // 表單配置
  const formConfig: FormConfig = {
    fields: [
      {
        name: "name",
        type: FIELD_TYPES.TEXT,
        labelPosition: LABEL_POSITIONS.TOP,
        label: "姓名",
        placeholder: "請輸入您的姓名",
      },
      {
        name: "email",
        type: FIELD_TYPES.TEXT,
        labelPosition: LABEL_POSITIONS.TOP,
        label: "電子郵件",
        placeholder: "example@email.com",
      },
      {
        name: "role",
        type: FIELD_TYPES.SELECT,
        labelPosition: LABEL_POSITIONS.TOP,
        label: "角色",
        placeholder: "請選擇您的角色",
        options: [
          { value: "admin", label: "管理員" },
          { value: "editor", label: "編輯者" },
          { value: "viewer", label: "瀏覽者" },
        ],
      },
    ],
  };

  const handleSubmit = (data: UserInfoValues) => {
    console.log("表單提交:", data);
    alert(
      `提交成功！\n姓名: ${data.name}\n電子郵件: ${data.email}\n角色: ${data.role}`
    );
  };

  const handleExternalSubmitWithRef = () => {
    // 使用 ref 直接調用 submit 方法
    if (formRef.current) {
      formRef.current.submit();
    }
  };

  const handleReset = () => {
    if (formRef.current) {
      formRef.current.reset();
    }
  };

  const handleSetValue = () => {
    if (formRef.current) {
      formRef.current.setValue("name", "測試用戶");
      formRef.current.setValue("email", "test@example.com");
      formRef.current.setValue("role", "editor");
    }
  };

  return (
    <div className="container mx-auto py-8 space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>外部觸發提交範例</CardTitle>
          <CardDescription>
            展示如何從表單外部觸發提交，而不需要在表單內部放置 submit 按鈕
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* 表單區域 */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">表單</h3>
              <Form
                ref={formRef}
                config={formConfig}
                schema={userInfoSchema}
                values={formData}
                onChange={setFormData}
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                {/* 表單內部可以放置其他內容，但不一定要有 submit 按鈕 */}
                <div className="text-sm text-muted-foreground">
                  注意：這個表單內部沒有提交按鈕
                </div>
              </Form>
            </div>

            {/* 外部控制區域 */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">外部控制按鈕</h3>
              <div className="space-y-3">
                <Button
                  onClick={handleExternalSubmitWithRef}
                  className="w-full"
                  variant="default"
                >
                  提交表單
                </Button>

                <Button
                  onClick={handleReset}
                  className="w-full"
                  variant="outline"
                >
                  重置表單
                </Button>

                <Button
                  onClick={handleSetValue}
                  className="w-full"
                  variant="outline"
                >
                  填入測試數據
                </Button>
              </div>

              <div className="mt-6 p-4 bg-muted rounded-lg">
                <h4 className="font-semibold mb-2">當前表單數據：</h4>
                <pre className="text-sm overflow-auto">
                  {JSON.stringify(formData, null, 2)}
                </pre>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 使用說明 */}
      <Card>
        <CardHeader>
          <CardTitle>使用說明</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-semibold mb-2">使用 ref 控制表單</h4>
            <p className="text-sm text-muted-foreground">
              通過 ref 直接調用表單的控制方法，實現外部觸發提交。
            </p>
            <pre className="mt-2 p-2 bg-muted rounded text-sm">
              {`const formRef = useRef<FormRef>(null);

// 提交表單
formRef.current?.submit();

// 重置表單
formRef.current?.reset();

// 設置值
formRef.current?.setValue("fieldName", "value");

// 獲取所有值
const values = formRef.current?.getValues();

<Form ref={formRef} ... />`}
            </pre>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

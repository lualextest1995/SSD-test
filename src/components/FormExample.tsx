// ============================================
// app/example/page.tsx - 完整範例頁面
// ============================================

"use client";

import { useState, useMemo } from "react";
import { z } from "zod";
import {
  Form,
  FIELD_TYPES,
  LABEL_POSITIONS,
  when,
  type FormConfig,
} from "@/components/AppForm";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

// 定義表單資料類型
type RegistrationFormValues = {
  // 基本資訊
  username: string;
  email: string;
  phone: string;

  // 帳戶類型
  accountType: "personal" | "business";

  // 企業帳號專屬
  companyName?: string;
  companySize?: string;
  industry?: string;

  // 個人帳號專屬
  occupation?: string;

  // 通知設定
  region: string;
  notifications?: string;
};

export default function FormExample() {
  // 表單狀態
  const [values, setValues] = useState<RegistrationFormValues>({
    username: "",
    email: "",
    phone: "",
    accountType: "personal",
    companyName: "",
    companySize: "",
    industry: "",
    occupation: "",
    region: "",
    notifications: "",
  });

  // 提交狀態
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<string | null>(null);

  // 動態表單配置
  const config: FormConfig = useMemo(
    () => ({
      fields: [
        // ========== 基本資訊區塊 ==========
        {
          type: FIELD_TYPES.TEXT,
          name: "username",
          label: "使用者名稱",
          placeholder: "請輸入使用者名稱",
          helperText: "3-20 個字元，只能包含字母、數字和底線",
        },
        {
          type: FIELD_TYPES.TEXT,
          name: "email",
          label: "Email",
          labelPosition: LABEL_POSITIONS.INLINE,
          placeholder: "user@example.com",
          helperText: "我們會發送驗證信到這個信箱",
        },
        {
          type: FIELD_TYPES.TEXT,
          name: "phone",
          label: "手機號碼",
          labelPosition: LABEL_POSITIONS.NONE,
          placeholder: "0912345678",
          helperText: "格式：09xxxxxxxx",
        },

        // ========== 帳戶類型 ==========
        {
          type: FIELD_TYPES.SELECT,
          name: "accountType",
          label: "帳戶類型",
          placeholder: "請選擇帳戶類型",
          options: [
            { value: "personal", label: "個人帳戶" },
            { value: "business", label: "企業帳戶" },
          ],
        },

        // ========== 企業帳戶專屬欄位 ==========
        ...when(values.accountType === "business", [
          {
            type: FIELD_TYPES.TEXT,
            name: "companyName",
            label: "公司名稱",
            placeholder: "請輸入公司名稱",
          },
          {
            type: FIELD_TYPES.SELECT,
            name: "companySize",
            label: "公司規模",
            labelPosition: LABEL_POSITIONS.INLINE,
            placeholder: "請選擇公司規模",
            options: [
              { value: "1-10", label: "1-10 人" },
              { value: "11-50", label: "11-50 人" },
              { value: "51-200", label: "51-200 人" },
              { value: "201-500", label: "201-500 人" },
              { value: "500+", label: "500 人以上" },
            ],
          },
          {
            type: FIELD_TYPES.SELECT,
            name: "industry",
            label: "產業類別",
            labelPosition: LABEL_POSITIONS.NONE,
            placeholder: "請選擇產業類別",
            options: [
              {
                isGroup: true,
                label: "科技業",
                value: "",
                children: [
                  { value: "software", label: "軟體開發" },
                  { value: "hardware", label: "硬體製造" },
                  { value: "internet", label: "網路服務" },
                ],
              },
              {
                isGroup: true,
                label: "服務業",
                value: "",
                children: [
                  { value: "consulting", label: "顧問諮詢" },
                  { value: "finance", label: "金融服務" },
                  { value: "education", label: "教育培訓" },
                ],
              },
              {
                isGroup: true,
                label: "製造業",
                value: "",
                children: [
                  { value: "manufacturing", label: "一般製造" },
                  { value: "food", label: "食品加工" },
                  { value: "textile", label: "紡織業" },
                ],
              },
            ],
          },
        ]),

        // ========== 個人帳戶專屬欄位 ==========
        ...when(values.accountType === "personal", [
          {
            type: FIELD_TYPES.SELECT,
            name: "occupation",
            label: "職業",
            labelPosition: LABEL_POSITIONS.NONE,
            placeholder: "請選擇職業",
            options: [
              { value: "student", label: "學生" },
              { value: "employee", label: "上班族" },
              { value: "freelancer", label: "自由工作者" },
              { value: "entrepreneur", label: "創業者" },
              { value: "other", label: "其他" },
            ],
          },
        ]),

        // ========== 通用設定 ==========
        {
          type: FIELD_TYPES.SELECT,
          name: "region",
          label: "地區",
          placeholder: "請選擇地區",
          options: [
            { value: "tw", label: "台灣" },
            { value: "hk", label: "香港" },
            { value: "cn", label: "中國" },
            { value: "sg", label: "新加坡" },
            { value: "other", label: "其他" },
          ],
        },
        {
          type: FIELD_TYPES.SELECT,
          name: "notifications",
          label: "通知設定",
          labelPosition: LABEL_POSITIONS.INLINE,
          placeholder: "請選擇通知方式",
          options: [
            { value: "all", label: "接收所有通知" },
            { value: "important", label: "只接收重要通知" },
            { value: "none", label: "不接收通知" },
          ],
          helperText: "您隨時可以在設定中修改",
        },
      ],
    }),
    [values.accountType]
  );

  // 動態驗證規則
  const schema = useMemo(() => {
    const baseSchema = {
      username: z
        .string()
        .min(3, "使用者名稱至少 3 個字元")
        .max(20, "使用者名稱最多 20 個字元")
        .regex(/^[a-zA-Z0-9_]+$/, "只能包含字母、數字和底線"),
      email: z.string().email("請輸入有效的 Email"),
      phone: z.string().regex(/^09\d{8}$/, "手機號碼格式錯誤"),
      accountType: z.enum(["personal", "business"]),
      region: z.string().min(1, "請選擇地區"),
      notifications: z.string().optional(),
    };

    // 企業帳戶需要額外驗證
    if (values.accountType === "business") {
      return z.object({
        ...baseSchema,
        companyName: z.string().min(2, "公司名稱至少 2 個字元"),
        companySize: z.string().min(1, "請選擇公司規模"),
        industry: z.string().min(1, "請選擇產業類別"),
      });
    }

    // 個人帳戶需要職業驗證
    if (values.accountType === "personal") {
      return z.object({
        ...baseSchema,
        occupation: z.string().min(1, "請選擇職業"),
      });
    }

    return z.object(baseSchema);
  }, [values.accountType]);

  // 提交處理
  const handleSubmit = async (data: RegistrationFormValues) => {
    setIsSubmitting(true);
    setSubmitResult(null);

    try {
      // 模擬 API 請求
      await new Promise((resolve) => setTimeout(resolve, 1500));

      console.log("提交資料:", data);
      setSubmitResult("success");

      // 顯示成功訊息
      alert("註冊成功！\n\n" + JSON.stringify(data, null, 2));
    } catch (error) {
      console.error("提交失敗:", error);
      setSubmitResult("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  // 重設表單
  const handleReset = () => {
    setValues({
      username: "",
      email: "",
      phone: "",
      accountType: "personal",
      companyName: "",
      companySize: "",
      industry: "",
      occupation: "",
      region: "",
      notifications: "",
    });
    setSubmitResult(null);
  };

  // 快速填入測試資料
  const fillTestData = (type: "personal" | "business") => {
    if (type === "personal") {
      setValues({
        username: "john_doe",
        email: "john@example.com",
        phone: "0912345678",
        accountType: "personal",
        occupation: "employee",
        region: "tw",
        notifications: "important",
        companyName: "",
        companySize: "",
        industry: "",
      });
    } else {
      setValues({
        username: "acme_corp",
        email: "contact@acme.com",
        phone: "0987654321",
        accountType: "business",
        companyName: "Acme Corporation",
        companySize: "51-200",
        industry: "software",
        region: "tw",
        notifications: "all",
        occupation: "",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 py-12">
      <div className="container max-w-2xl mx-auto px-4">
        {/* 頁面標題 */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">使用者註冊</h1>
          <p className="text-muted-foreground">
            完整的動態表單範例 - React Hook Form + Zod
          </p>
        </div>

        <div className="space-y-6">
          {/* 快速測試按鈕 */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">快速測試</CardTitle>
              <CardDescription>點擊按鈕快速填入測試資料</CardDescription>
            </CardHeader>
            <CardContent className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => fillTestData("personal")}
              >
                填入個人帳戶資料
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => fillTestData("business")}
              >
                填入企業帳戶資料
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleReset}
              >
                清空
              </Button>
            </CardContent>
          </Card>

          {/* 說明卡片 */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">💡 功能展示</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              <p>• 選擇「企業帳戶」會顯示公司相關欄位</p>
              <p>• 選擇「個人帳戶」會顯示職業欄位</p>
              <p>• 企業帳戶的產業類別支援分組選項</p>
              <p>• 完整的 Zod 驗證，包含正則表達式</p>
              <p>• 動態的 Schema 根據帳戶類型調整</p>
            </CardContent>
          </Card>

          {/* 主要表單 */}
          <Card>
            <CardHeader>
              <CardTitle>註冊資訊</CardTitle>
              <CardDescription>請填寫以下資訊完成註冊</CardDescription>
            </CardHeader>
            <CardContent>
              <Form
                config={config}
                schema={schema}
                values={values}
                onChange={setValues}
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                {/* 自訂按鈕區 */}
                <Separator className="my-6" />

                <div className="space-y-3">
                  {submitResult === "success" && (
                    <div className="p-3 rounded-lg bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800">
                      <p className="text-sm text-green-800 dark:text-green-200 font-medium">
                        ✓ 註冊成功！
                      </p>
                    </div>
                  )}

                  {submitResult === "error" && (
                    <div className="p-3 rounded-lg bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800">
                      <p className="text-sm text-red-800 dark:text-red-200 font-medium">
                        ✗ 提交失敗，請稍後再試
                      </p>
                    </div>
                  )}

                  <div className="flex gap-3">
                    <Button
                      type="submit"
                      className="flex-1"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "送出中..." : "送出註冊"}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleReset}
                      disabled={isSubmitting}
                    >
                      重設
                    </Button>
                  </div>

                  <p className="text-xs text-muted-foreground text-center">
                    送出即表示您同意我們的服務條款和隱私政策
                  </p>
                </div>
              </Form>
            </CardContent>
          </Card>

          {/* 當前狀態顯示 */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">📊 當前狀態</CardTitle>
              <CardDescription>即時顯示表單資料和配置</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm font-medium mb-2">表單值：</p>
                <pre className="text-xs bg-muted p-3 rounded-lg overflow-x-auto">
                  {JSON.stringify(values, null, 2)}
                </pre>
              </div>

              <Separator />

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">帳戶類型</p>
                  <p className="font-medium">
                    {values.accountType === "personal"
                      ? "個人帳戶"
                      : values.accountType === "business"
                      ? "企業帳戶"
                      : "未選擇"}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">欄位數量</p>
                  <p className="font-medium">{config.fields.length} 個</p>
                </div>
                <div>
                  <p className="text-muted-foreground">已填寫</p>
                  <p className="font-medium">
                    {Object.values(values).filter((v) => v).length} 個
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">提交狀態</p>
                  <p className="font-medium">
                    {isSubmitting ? "送出中..." : "就緒"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 技術說明 */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">🛠️ 技術細節</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="grid gap-2">
                <div className="flex justify-between items-center p-2 rounded bg-muted">
                  <span className="text-muted-foreground">表單管理</span>
                  <span className="font-mono text-xs">React Hook Form</span>
                </div>
                <div className="flex justify-between items-center p-2 rounded bg-muted">
                  <span className="text-muted-foreground">驗證</span>
                  <span className="font-mono text-xs">Zod v4</span>
                </div>
                <div className="flex justify-between items-center p-2 rounded bg-muted">
                  <span className="text-muted-foreground">UI 元件</span>
                  <span className="font-mono text-xs">
                    AppInput + AppSelect
                  </span>
                </div>
                <div className="flex justify-between items-center p-2 rounded bg-muted">
                  <span className="text-muted-foreground">設計風格</span>
                  <span className="font-mono text-xs">shadcn/ui</span>
                </div>
                <div className="flex justify-between items-center p-2 rounded bg-muted">
                  <span className="text-muted-foreground">類型安全</span>
                  <span className="font-mono text-xs">TypeScript (零 any)</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

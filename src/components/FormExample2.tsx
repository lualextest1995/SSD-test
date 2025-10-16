// ============================================
// app/example/horizontal-form/page.tsx
// ============================================

"use client";

import { useState, useMemo } from "react";
import { z } from "zod";
import {
  Form,
  FIELD_TYPES,
  LABEL_POSITIONS,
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

type SearchFormValues = {
  keyword: string;
  category: string;
  status: string;
  dateRange?: string;
  sortBy?: string;
};

export default function FormExample2() {
  const [values, setValues] = useState<SearchFormValues>({
    keyword: "",
    category: "",
    status: "",
    dateRange: undefined,
    sortBy: undefined,
  });

  // 水平表單配置 - 使用 className 控制佈局
  const horizontalConfig: FormConfig = {
    fields: [
      {
        type: FIELD_TYPES.TEXT,
        name: "keyword",
        label: "關鍵字",
        labelPosition: LABEL_POSITIONS.INLINE,
        placeholder: "搜尋商品名稱或編號",
        className: "flex-1",
      },
      {
        type: FIELD_TYPES.SELECT,
        name: "category",
        label: "類別",
        labelPosition: LABEL_POSITIONS.INLINE,
        placeholder: "全部類別",
        options: [
          { value: "all", label: "全部類別" },
          { value: "electronics", label: "電子產品" },
          { value: "clothing", label: "服飾" },
          { value: "food", label: "食品" },
          { value: "books", label: "書籍" },
        ],
        className: "w-48",
      },
      {
        type: FIELD_TYPES.SELECT,
        name: "status",
        label: "狀態",
        labelPosition: LABEL_POSITIONS.INLINE,
        placeholder: "全部狀態",
        options: [
          { value: "all", label: "全部狀態" },
          { value: "active", label: "上架中" },
          { value: "inactive", label: "已下架" },
          { value: "draft", label: "草稿" },
        ],
        className: "w-40",
      },
    ],
  };

  // 進階搜尋配置
  const advancedConfig: FormConfig = useMemo(
    () => ({
      fields: [
        ...horizontalConfig.fields,
        {
          type: FIELD_TYPES.SELECT,
          name: "dateRange",
          label: "日期範圍",
          labelPosition: LABEL_POSITIONS.INLINE,
          placeholder: "選擇日期",
          options: [
            { value: "today", label: "今天" },
            { value: "week", label: "最近一週" },
            { value: "month", label: "最近一個月" },
            { value: "custom", label: "自訂範圍" },
          ],
          className: "w-48",
        },
        {
          type: FIELD_TYPES.SELECT,
          name: "sortBy",
          label: "排序",
          labelPosition: LABEL_POSITIONS.INLINE,
          placeholder: "排序方式",
          options: [
            { value: "newest", label: "最新優先" },
            { value: "oldest", label: "最舊優先" },
            { value: "price-high", label: "價格高→低" },
            { value: "price-low", label: "價格低→高" },
          ],
          className: "w-48",
        },
      ],
    }),
    [horizontalConfig.fields]
  );

  // 篩選器風格 - 不顯示 label
  const filterConfig: FormConfig = {
    fields: [
      {
        type: FIELD_TYPES.TEXT,
        name: "keyword",
        labelPosition: LABEL_POSITIONS.NONE,
        placeholder: "搜尋...",
        className: "flex-1",
      },
      {
        type: FIELD_TYPES.SELECT,
        name: "category",
        labelPosition: LABEL_POSITIONS.NONE,
        placeholder: "類別",
        options: [
          { value: "all", label: "全部" },
          { value: "electronics", label: "電子產品" },
          { value: "clothing", label: "服飾" },
        ],
        className: "w-40",
      },
      {
        type: FIELD_TYPES.SELECT,
        name: "status",
        labelPosition: LABEL_POSITIONS.NONE,
        placeholder: "狀態",
        options: [
          { value: "all", label: "全部" },
          { value: "active", label: "上架" },
          { value: "inactive", label: "下架" },
        ],
        className: "w-32",
      },
    ],
  };
  const schema = z.object({
    keyword: z.string(),
    category: z.string(),
    status: z.string(),
    dateRange: z.string().optional(),
    sortBy: z.string().optional(),
  });

  const handleSubmit = (data: SearchFormValues) => {
    console.log("搜尋條件:", data);
    alert("搜尋！\n\n" + JSON.stringify(data, null, 2));
  };

  const handleReset = () => {
    setValues({
      keyword: "",
      category: "",
      status: "",
      dateRange: undefined,
      sortBy: undefined,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 py-12">
      <div className="container max-w-6xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">水平表單範例</h1>
          <p className="text-muted-foreground">展示各種水平佈局的表單設計</p>
        </div>

        <div className="space-y-6">
          {/* 範例 1: 基本水平表單 */}
          <Card>
            <CardHeader>
              <CardTitle>範例 1：基本水平表單</CardTitle>
              <CardDescription>使用 Inline Label + flex 佈局</CardDescription>
            </CardHeader>
            <CardContent>
              <Form
                config={horizontalConfig}
                schema={schema}
                values={values}
                onChange={setValues}
                onSubmit={handleSubmit}
                className="flex gap-3 items-start flex-wrap"
              >
                <div className="flex gap-2">
                  <Button type="submit">搜尋</Button>
                  <Button type="button" variant="outline" onClick={handleReset}>
                    重設
                  </Button>
                </div>
              </Form>

              <div className="mt-4 p-3 bg-muted rounded-lg">
                <p className="text-sm font-medium mb-2">💡 實現方式</p>
                <pre className="text-xs overflow-x-auto">
                  {`// 每個 field 設定 className
{
  name: 'keyword',
  className: 'flex-1',  // 彈性寬度
}
{
  name: 'category',
  className: 'w-48',    // 固定寬度
}`}
                </pre>
              </div>
            </CardContent>
          </Card>

          {/* 範例 2: 進階水平表單（多行） */}
          <Card>
            <CardHeader>
              <CardTitle>範例 2：多行水平表單</CardTitle>
              <CardDescription>複雜的搜尋條件，分成兩行顯示</CardDescription>
            </CardHeader>
            <CardContent>
              <Form
                config={advancedConfig}
                schema={schema}
                values={values}
                onChange={setValues}
                onSubmit={handleSubmit}
                className="flex flex-wrap gap-3 items-start"
              >
                <div className="flex gap-2">
                  <Button type="submit" size="sm">
                    搜尋
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={handleReset}
                  >
                    清除
                  </Button>
                </div>
              </Form>
            </CardContent>
          </Card>

          {/* 範例 3: 篩選器風格 */}
          <Card>
            <CardHeader>
              <CardTitle>範例 3：篩選器風格</CardTitle>
              <CardDescription>
                不顯示 label，適合工具列或側邊欄
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form
                config={filterConfig}
                schema={schema}
                values={values}
                onChange={setValues}
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-3"
              >
                <Button type="submit" size="sm" className="w-full sm:w-auto">
                  套用篩選
                </Button>
              </Form>
            </CardContent>
          </Card>

          {/* 範例 4: 自定義 Grid 佈局 */}
          <Card>
            <CardHeader>
              <CardTitle>範例 4：Grid 佈局</CardTitle>
              <CardDescription>使用 CSS Grid 實現響應式佈局</CardDescription>
            </CardHeader>
            <CardContent>
              <Form
                config={{
                  fields: [
                    {
                      type: FIELD_TYPES.TEXT,
                      name: "keyword",
                      label: "關鍵字",
                      placeholder: "搜尋...",
                      className: "col-span-2",
                    },
                    {
                      type: FIELD_TYPES.SELECT,
                      name: "category",
                      label: "類別",
                      placeholder: "選擇類別",
                      options: [
                        { value: "all", label: "全部" },
                        { value: "electronics", label: "電子產品" },
                      ],
                      className: "col-span-1",
                    },
                    {
                      type: FIELD_TYPES.SELECT,
                      name: "status",
                      label: "狀態",
                      placeholder: "選擇狀態",
                      options: [
                        { value: "all", label: "全部" },
                        { value: "active", label: "上架" },
                      ],
                      className: "col-span-1",
                    },
                  ],
                }}
                schema={schema}
                values={values}
                onChange={setValues}
                onSubmit={handleSubmit}
                className="grid grid-cols-4 gap-4"
              >
                <div className="col-span-2 md:col-span-4">
                  <Button type="submit" className="w-full">
                    搜尋
                  </Button>
                </div>
              </Form>

              <div className="mt-4 p-3 bg-muted rounded-lg">
                <p className="text-sm font-medium mb-2">💡 實現方式</p>
                <pre className="text-xs overflow-x-auto">
                  {`// Form 設定 grid 佈局
<Form
  className="grid grid-cols-4 gap-4"
  ...
>
  {/* fields 自動渲染成 grid items */}
</Form>

// 每個 field 設定 grid 位置
{
  name: 'keyword',
  className: 'col-span-2',  // 佔 2 格
}`}
                </pre>
              </div>
            </CardContent>
          </Card>

          {/* 範例 5: 緊湊型 */}
          <Card>
            <CardHeader>
              <CardTitle>範例 5：緊湊型表單</CardTitle>
              <CardDescription>適合空間有限的場景</CardDescription>
            </CardHeader>
            <CardContent>
              <Form
                config={{
                  fields: [
                    {
                      type: FIELD_TYPES.TEXT,
                      name: "keyword",
                      labelPosition: LABEL_POSITIONS.NONE,
                      placeholder: "搜尋...",
                      className: "flex-1 min-w-0",
                    },
                    {
                      type: FIELD_TYPES.SELECT,
                      name: "category",
                      labelPosition: LABEL_POSITIONS.NONE,
                      placeholder: "類別",
                      options: [
                        { value: "all", label: "全部" },
                        { value: "electronics", label: "電子" },
                        { value: "clothing", label: "服飾" },
                      ],
                      className: "w-24 shrink-0",
                    },
                  ],
                }}
                schema={schema}
                values={values}
                onChange={setValues}
                onSubmit={handleSubmit}
                className="flex gap-1 items-center"
              >
                <Button type="submit" size="sm" className="shrink-0">
                  搜尋
                </Button>
              </Form>
            </CardContent>
          </Card>

          {/* 設計指南 */}
          <Card>
            <CardHeader>
              <CardTitle>🎨 水平表單設計指南</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Label Position 選擇</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex gap-2">
                    <span className="font-mono bg-muted px-2 py-1 rounded">
                      inline
                    </span>
                    <span className="text-muted-foreground">
                      適合水平表單，節省空間
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <span className="font-mono bg-muted px-2 py-1 rounded">
                      none
                    </span>
                    <span className="text-muted-foreground">
                      適合篩選器、工具列
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <span className="font-mono bg-muted px-2 py-1 rounded">
                      top
                    </span>
                    <span className="text-muted-foreground">
                      不適合水平表單（除非用 Grid）
                    </span>
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="font-semibold mb-2">佈局方式</h3>
                <div className="grid md:grid-cols-2 gap-3">
                  <div className="p-3 border rounded">
                    <p className="font-medium text-sm mb-1">Flexbox</p>
                    <p className="text-xs text-muted-foreground">
                      適合單行、簡單的水平排列
                    </p>
                    <code className="text-xs bg-muted px-2 py-1 rounded block mt-2">
                      className="flex gap-3"
                    </code>
                  </div>
                  <div className="p-3 border rounded">
                    <p className="font-medium text-sm mb-1">Grid</p>
                    <p className="text-xs text-muted-foreground">
                      適合多行、響應式佈局
                    </p>
                    <code className="text-xs bg-muted px-2 py-1 rounded block mt-2">
                      className="grid grid-cols-4"
                    </code>
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="font-semibold mb-2">寬度控制技巧</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <code className="bg-muted px-2 py-1 rounded text-xs">
                      flex-1
                    </code>
                    <span className="text-muted-foreground">
                      彈性寬度，填滿剩餘空間
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <code className="bg-muted px-2 py-1 rounded text-xs">
                      w-48, w-40
                    </code>
                    <span className="text-muted-foreground">
                      固定寬度，適合 Select
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <code className="bg-muted px-2 py-1 rounded text-xs">
                      min-w-[200px]
                    </code>
                    <span className="text-muted-foreground">
                      最小寬度，防止太窄
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 當前狀態 */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">📊 當前表單值</CardTitle>
            </CardHeader>
            <CardContent>
              <pre className="text-xs bg-muted p-3 rounded overflow-x-auto">
                {JSON.stringify(values, null, 2)}
              </pre>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

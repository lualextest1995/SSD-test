import { DynamicForm } from "@/components/dynamic-form";
import { z } from "zod";
import type { FormValues, FormConfig } from "@/components/dynamic-form/types";

const config: FormConfig[] = [
  {
    type: "input",
    name: "username",
    label: "使用者名稱",
    validation: z.string().min(3, "至少需要 3 個字元"),
  },
  {
    type: "select",
    name: "role",
    label: "角色",
    options: [
      { value: "admin", label: "管理員" },
      { value: "user", label: "一般使用者" },
    ],
  },
];

function App() {
  const handleSubmit = (data: FormValues) => {
    console.log("表單資料：", data);
  };
  return (
    <div className="flex min-h-svh flex-col items-center justify-center">
      <DynamicForm config={config} onSubmit={handleSubmit} />
    </div>
  );
}

export default App;

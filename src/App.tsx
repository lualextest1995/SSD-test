import { Button } from "@/components/ui/button";
import AppDialog from "./components/AppDialog";
import { useState } from "react";

function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex min-h-svh flex-col items-center justify-center">
      <Button onClick={() => setIsOpen(true)}>Click me</Button>
      <AppDialog
        open={isOpen}
        onOpenChange={setIsOpen}
        title="編輯設定"
        size="lg"
        maxHeight="70vh"
        dismissible={false}
        footer={
          <div className="flex w-full justify-between">
            <Button variant="ghost" onClick={() => alert("重設成功")}>
              重設
            </Button>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setIsOpen(false)}>
                取消
              </Button>
              <Button onClick={() => alert("儲存成功")}>儲存</Button>
            </div>
          </div>
        }
      >
        <div className="p-6 space-y-4">
          {Array.from({ length: 200 }).map((_, i) => (
            <p key={i}>
              Line {i} asdasdasd. asdsad asdas Dasdasd asdas dsad sada sdasd
              asdasda sdas
            </p>
          ))}
        </div>
      </AppDialog>
    </div>
  );
}

export default App;

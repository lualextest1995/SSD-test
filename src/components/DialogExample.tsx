import ConfirmDialog, {
  type ConfirmDialogRef,
} from "@/components/ConfirmDialog";
import AppDialog from "@/components/AppDialog";
import { Button } from "@/components/ui/button";
import { useRef, useState } from "react";

export default function DialogExample() {
  const confirmDialogRef = useRef<ConfirmDialogRef>(null);

  // 直接使用 useState 的範例
  const [simpleDialogOpen, setSimpleDialogOpen] = useState(false);
  const [smallDialogOpen, setSmallDialogOpen] = useState(false);
  const [largeDialogOpen, setLargeDialogOpen] = useState(false);
  const [fullDialogOpen, setFullDialogOpen] = useState(false);
  const [noFooterDialogOpen, setNoFooterDialogOpen] = useState(false);
  const [customContentDialogOpen, setCustomContentDialogOpen] = useState(false);

  // 新增 props 範例
  const [loadingDialogOpen, setLoadingDialogOpen] = useState(false);
  const [maxHeightDialogOpen, setMaxHeightDialogOpen] = useState(false);
  const [nonDismissibleDialogOpen, setNonDismissibleDialogOpen] =
    useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleDelete = () => {
    confirmDialogRef.current?.open({
      title: "確認刪除",
      description: "確定要刪除此項目嗎？此操作無法復原。",
      confirmText: "刪除",
      cancelText: "取消",
      onConfirm: () => {
        console.log("執行刪除操作");
        // 這裡執行實際的刪除邏輯
      },
    });
  };

  const handleSave = () => {
    confirmDialogRef.current?.open({
      title: "確認儲存",
      description: "確定要儲存變更嗎？",
      confirmText: "儲存",
      cancelText: "取消",
      onConfirm: () => {
        console.log("執行儲存操作");
        // 這裡執行實際的儲存邏輯
      },
    });
  };

  const handleWarning = () => {
    confirmDialogRef.current?.open({
      title: "⚠️ 警告",
      description: "此操作可能會影響系統效能，建議在離峰時間執行。",
      confirmText: "繼續執行",
      cancelText: "稍後再試",
      onConfirm: () => {
        console.log("執行警告操作");
      },
    });
  };

  const handleCustomConfirm = () => {
    confirmDialogRef.current?.open({
      title: "自訂確認對話框",
      description: "這個對話框可以傳遞自訂的按鈕文字和行為。",
      confirmText: "同意並繼續",
      cancelText: "我再想想",
      children: (
        <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded">
          <p className="text-sm text-yellow-800">
            💡 提示：這個操作會建立一個新的專案，請確保有足夠的儲存空間。
          </p>
        </div>
      ),
      onConfirm: () => {
        console.log("執行自訂確認操作");
      },
    });
  };

  // 模擬載入操作
  const handleLoadingDemo = () => {
    setLoadingDialogOpen(true);
    setIsLoading(true);

    // 模擬 3 秒的載入時間
    setTimeout(() => {
      setIsLoading(false);
    }, 3000);
  };

  const handleNonDismissibleDemo = () => {
    setNonDismissibleDialogOpen(true);

    // 5 秒後自動關閉，因為不能透過其他方式關閉
    setTimeout(() => {
      setNonDismissibleDialogOpen(false);
    }, 5000);
  };

  return (
    <div className="p-6">
      <div className="space-y-8">
        {/* 使用封裝組件的範例 (useDialogControl) */}
        <div>
          <h2 className="text-lg font-semibold mb-4">
            範例1：使用封裝組件 (useDialogControl)
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <Button onClick={handleDelete} variant="destructive">
              刪除項目
            </Button>
            <Button onClick={handleSave}>儲存變更</Button>
            <Button onClick={handleWarning} variant="outline">
              警告對話框
            </Button>
            <Button onClick={handleCustomConfirm} variant="secondary">
              自訂確認
            </Button>
          </div>
        </div>

        {/* 直接使用 useState 的範例 */}
        <div>
          <h2 className="text-lg font-semibold mb-4">
            範例2：直接使用 useState - 不同大小
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button onClick={() => setSmallDialogOpen(true)} size="sm">
              小型對話框
            </Button>
            <Button onClick={() => setSimpleDialogOpen(true)}>
              中型對話框
            </Button>
            <Button onClick={() => setLargeDialogOpen(true)}>大型對話框</Button>
            <Button onClick={() => setFullDialogOpen(true)} variant="outline">
              全屏對話框
            </Button>
          </div>
        </div>

        {/* 特殊 Props 範例 */}
        <div>
          <h2 className="text-lg font-semibold mb-4">
            範例4：特殊 Props (loading, maxHeight, dismissible)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button onClick={handleLoadingDemo} variant="secondary">
              載入中對話框
            </Button>
            <Button
              onClick={() => setMaxHeightDialogOpen(true)}
              variant="outline"
            >
              限制高度對話框
            </Button>
            <Button onClick={handleNonDismissibleDemo} variant="destructive">
              不可關閉對話框
            </Button>
          </div>
        </div>
      </div>

      {/* 封裝的確認對話框 */}
      <ConfirmDialog ref={confirmDialogRef} />

      {/* 小型對話框 */}
      <AppDialog
        open={smallDialogOpen}
        onOpenChange={setSmallDialogOpen}
        title="小型對話框"
        size="sm"
        description="這是一個小型的對話框範例"
        footer={
          <Button onClick={() => setSmallDialogOpen(false)} size="sm">
            關閉
          </Button>
        }
      >
        <p className="text-sm">小型對話框適合簡單的提示訊息。</p>
      </AppDialog>

      {/* 中型對話框 */}
      <AppDialog
        open={simpleDialogOpen}
        onOpenChange={setSimpleDialogOpen}
        title="中型對話框 (預設)"
        size="md"
        description="這是一個中型的對話框範例，也是預設大小"
        footer={
          <>
            <Button
              variant="outline"
              onClick={() => setSimpleDialogOpen(false)}
            >
              取消
            </Button>
            <Button onClick={() => setSimpleDialogOpen(false)}>確定</Button>
          </>
        }
      >
        <p>
          中型對話框是最常用的大小，適合大多數情況。當邏輯簡單且不需要復用時，直接使用
          useState 更加直接。
        </p>
      </AppDialog>

      {/* 大型對話框 */}
      <AppDialog
        open={largeDialogOpen}
        onOpenChange={setLargeDialogOpen}
        title="大型對話框"
        size="lg"
        description="這是一個大型的對話框範例，適合放置更多內容"
        footer={
          <>
            <Button variant="outline" onClick={() => setLargeDialogOpen(false)}>
              取消
            </Button>
            <Button onClick={() => setLargeDialogOpen(false)}>確定</Button>
          </>
        }
      >
        <div className="space-y-4">
          <p>大型對話框提供更多空間來展示內容，適合表單或詳細資訊。</p>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-blue-50 rounded">
              <h4 className="font-medium text-blue-900">功能 A</h4>
              <p className="text-sm text-blue-700">這是功能 A 的說明</p>
            </div>
            <div className="p-3 bg-green-50 rounded">
              <h4 className="font-medium text-green-900">功能 B</h4>
              <p className="text-sm text-green-700">這是功能 B 的說明</p>
            </div>
          </div>
        </div>
      </AppDialog>

      {/* 全屏對話框 */}
      <AppDialog
        open={fullDialogOpen}
        onOpenChange={setFullDialogOpen}
        title="全屏對話框"
        size="full"
        description="這是一個全屏的對話框範例，適合複雜的內容或移動端"
        footer={
          <>
            <Button variant="outline" onClick={() => setFullDialogOpen(false)}>
              取消
            </Button>
            <Button onClick={() => setFullDialogOpen(false)}>完成</Button>
          </>
        }
      >
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 border rounded-lg">
              <h3 className="font-semibold mb-2">區塊 1</h3>
              <p className="text-sm text-gray-600">
                全屏對話框適合需要大量空間的內容，如複雜表單、數據表格或圖表等。
              </p>
            </div>
            <div className="p-4 border rounded-lg">
              <h3 className="font-semibold mb-2">區塊 2</h3>
              <p className="text-sm text-gray-600">
                在移動端，全屏對話框提供更好的用戶體驗，避免內容過小難以操作。
              </p>
            </div>
            <div className="p-4 border rounded-lg">
              <h3 className="font-semibold mb-2">區塊 3</h3>
              <p className="text-sm text-gray-600">
                適合展示詳細資訊、設定頁面或多步驟流程。
              </p>
            </div>
          </div>
        </div>
      </AppDialog>

      {/* 無底部按鈕的對話框 */}
      <AppDialog
        open={noFooterDialogOpen}
        onOpenChange={setNoFooterDialogOpen}
        title="純資訊展示"
        size="md"
        description="這個對話框沒有底部按鈕，只能透過 X 或點擊背景關閉"
      >
        <div className="space-y-4">
          <p>有時候我們只需要展示資訊，不需要任何操作按鈕。</p>
          <div className="p-4 bg-gray-50 rounded">
            <h4 className="font-medium mb-2">📊 統計資訊</h4>
            <ul className="text-sm space-y-1">
              <li>• 今日訪問量：1,234</li>
              <li>• 活躍用戶：567</li>
              <li>• 轉換率：3.2%</li>
            </ul>
          </div>
          <p className="text-xs text-gray-500">
            點擊右上角 X 或對話框外部區域即可關閉
          </p>
        </div>
      </AppDialog>

      {/* 自訂內容對話框 */}
      <AppDialog
        open={customContentDialogOpen}
        onOpenChange={setCustomContentDialogOpen}
        title="🎨 自訂內容展示"
        size="lg"
        description="展示如何在對話框中放置各種自訂內容"
        footer={
          <>
            <Button
              variant="outline"
              onClick={() => setCustomContentDialogOpen(false)}
            >
              關閉
            </Button>
            <Button onClick={() => setCustomContentDialogOpen(false)}>
              應用設定
            </Button>
          </>
        }
      >
        <div className="space-y-6">
          {/* 表單區域 */}
          <div className="border rounded-lg p-4">
            <h3 className="font-semibold mb-3">用戶設定</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium mb-1">
                  用戶名稱
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="請輸入用戶名稱"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  電子郵件
                </label>
                <input
                  type="email"
                  className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="請輸入電子郵件"
                />
              </div>
            </div>
          </div>

          {/* 通知設定 */}
          <div className="border rounded-lg p-4">
            <h3 className="font-semibold mb-3">通知設定</h3>
            <div className="space-y-2">
              {["電子郵件通知", "簡訊通知", "推播通知", "系統更新通知"].map(
                (item, index) => (
                  <label key={index} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      className="rounded"
                      defaultChecked={index < 2}
                    />
                    <span className="text-sm">{item}</span>
                  </label>
                )
              )}
            </div>
          </div>

          {/* 進度條範例 */}
          <div className="border rounded-lg p-4">
            <h3 className="font-semibold mb-3">設定完成度</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>基本資料</span>
                <span>80%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full"
                  style={{ width: "80%" }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </AppDialog>

      {/* 載入中對話框 */}
      <AppDialog
        open={loadingDialogOpen}
        onOpenChange={setLoadingDialogOpen}
        title="處理中..."
        size="md"
        description="請稍候，系統正在處理您的請求"
        loading={isLoading}
        footer={
          <>
            <Button
              variant="outline"
              onClick={() => {
                setLoadingDialogOpen(false);
                setIsLoading(false);
              }}
              disabled={isLoading}
            >
              取消
            </Button>
            <Button
              onClick={() => {
                setLoadingDialogOpen(false);
                setIsLoading(false);
              }}
              disabled={isLoading}
            >
              確定
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <p>這個對話框展示了 loading 屬性的效果。</p>
          <div className="p-4 bg-blue-50 border border-blue-200 rounded">
            <h4 className="font-medium text-blue-900 mb-2">載入狀態說明</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>
                • 當 loading={isLoading ? "true" : "false"}{" "}
                時，會顯示遮罩和載入動畫
              </li>
              <li>• 載入期間按鈕會被禁用</li>
              <li>• 使用者無法與對話框內容互動</li>
              <li>• 載入將在 3 秒後自動結束</li>
            </ul>
          </div>
        </div>
      </AppDialog>

      {/* 限制高度對話框 */}
      <AppDialog
        open={maxHeightDialogOpen}
        onOpenChange={setMaxHeightDialogOpen}
        title="限制高度對話框"
        size="md"
        description="這個對話框設定了 maxHeight='300px'，內容會自動滾動"
        maxHeight="300px"
        footer={
          <Button onClick={() => setMaxHeightDialogOpen(false)}>關閉</Button>
        }
      >
        <div className="space-y-4 p-6">
          <p>
            這個對話框的高度被限制在 300px，當內容超過這個高度時會出現滾動條。
          </p>

          {/* 故意添加很多內容來展示滾動效果 */}
          {Array.from({ length: 20 }, (_, i) => (
            <div key={i} className="p-3 border rounded bg-gray-50">
              <h4 className="font-medium">項目 {i + 1}</h4>
              <p className="text-sm text-gray-600">
                這是第 {i + 1} 個項目的內容。我們添加了很多項目來展示當內容超過
                maxHeight 時的滾動效果。 你可以嘗試滾動來查看所有內容。
              </p>
            </div>
          ))}

          <div className="p-4 bg-green-50 border border-green-200 rounded">
            <p className="text-green-800 font-medium">
              ✅ 如果你能看到這個綠色區塊，表示滾動功能正常運作！
            </p>
          </div>
        </div>
      </AppDialog>

      {/* 不可關閉對話框 */}
      <AppDialog
        open={nonDismissibleDialogOpen}
        onOpenChange={setNonDismissibleDialogOpen}
        title="⚠️ 重要通知"
        size="md"
        description="這個對話框設定了 dismissible={false}，無法透過點擊外部或 ESC 關閉"
        dismissible={false}
        footer={
          <Button
            onClick={() => setNonDismissibleDialogOpen(false)}
            variant="destructive"
          >
            我已了解 (5秒後自動關閉)
          </Button>
        }
      >
        <div className="space-y-4">
          <div className="p-4 bg-red-50 border border-red-200 rounded">
            <h4 className="font-medium text-red-900 mb-2">⚠️ 重要提醒</h4>
            <p className="text-red-800">
              這個對話框設定了 dismissible={false}，這意味著：
            </p>
            <ul className="text-sm text-red-700 mt-2 space-y-1">
              <li>• 無法透過點擊對話框外部關閉</li>
              <li>• 無法透過按 ESC 鍵關閉</li>
              <li>• 右上角的 X 按鈕也不會出現</li>
              <li>• 只能透過程式碼或按鈕關閉</li>
            </ul>
          </div>

          <p>這種設計適用於：</p>
          <ul className="text-sm space-y-1 ml-4">
            <li>• 重要的系統通知</li>
            <li>• 必須要用戶確認的操作</li>
            <li>• 防止意外關閉的重要流程</li>
          </ul>

          <div className="p-3 bg-yellow-50 border border-yellow-200 rounded">
            <p className="text-yellow-800 text-sm">
              💡 此對話框將在 5 秒後自動關閉，或點擊下方按鈕立即關閉。
            </p>
          </div>
        </div>
      </AppDialog>
    </div>
  );
}

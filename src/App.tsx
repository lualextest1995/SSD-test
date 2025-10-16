import DialogExample from "@/components/DialogExample";
import FormExample from "@/components/FormExample";
import FormExample2 from "./components/FormExample2";
import FormExampleExternalTrigger from "./components/FormExampleExternalTrigger";

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-8">
        <h1 className="text-2xl font-bold mb-6">表單和對話框使用範例</h1>
        <DialogExample />
        <FormExample />
        <FormExample2 />
        <FormExampleExternalTrigger />
      </div>
    </div>
  );
}

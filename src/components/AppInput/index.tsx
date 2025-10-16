// ============================================
// components/AppInput.tsx - 最終版
// ============================================

import type { ComponentProps } from "react";
import { useId } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type LabelPosition = "inline" | "top" | "none";

type AppInputProps = ComponentProps<typeof Input> & {
  label?: string;
  labelPosition?: LabelPosition;
};

export default function AppInput({
  label,
  labelPosition = "top",
  placeholder,
  ...props
}: AppInputProps) {
  const id = useId();
  const inputElement = <Input id={id} placeholder={placeholder} {...props} />;

  if (!label || labelPosition === "none") {
    return <div className="w-full">{inputElement}</div>;
  }

  if (labelPosition === "inline") {
    return (
      <div className="w-full">
        <div className="group relative">
          <label
            htmlFor={id}
            className="bg-background text-foreground absolute start-2 top-0 z-10 block -translate-y-1/2 px-1 text-xs font-medium group-has-[:disabled]:opacity-50"
          >
            {label}
          </label>
          {inputElement}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {inputElement}
    </div>
  );
}

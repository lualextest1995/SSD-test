// ============================================
// components/AppSelect.tsx - 最終版
// ============================================

import { useId } from "react";
import type { ComponentProps } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";

type Option = {
  isGroup?: boolean;
  value: string;
  label: string;
  children?: Option[];
  disabled?: boolean;
};

type LabelPosition = "inline" | "top" | "none";

type AppSelectProps = Omit<ComponentProps<typeof Select>, "onValueChange"> & {
  options: Option[];
  label?: string;
  labelPosition?: LabelPosition;
  placeholder?: string;
  onChange?: (value: string) => void;
};

export default function AppSelect({
  options,
  label,
  labelPosition = "top",
  placeholder,
  onChange,
  ...props
}: AppSelectProps) {
  const id = useId();

  const renderOptions = () => (
    <>
      {options.map((option) =>
        option.isGroup ? (
          <SelectGroup key={option.label}>
            <SelectLabel>{option.label}</SelectLabel>
            {option.children?.map((child) => (
              <SelectItem
                key={child.value}
                value={child.value}
                disabled={child.disabled}
              >
                {child.label}
              </SelectItem>
            ))}
          </SelectGroup>
        ) : (
          <SelectItem
            key={option.value}
            value={option.value}
            disabled={option.disabled}
          >
            {option.label}
          </SelectItem>
        )
      )}
    </>
  );

  const selectElement = (
    <Select {...props} onValueChange={onChange}>
      <SelectTrigger id={id} className="dark:!bg-background w-full">
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>{renderOptions()}</SelectContent>
    </Select>
  );

  if (!label || labelPosition === "none") {
    return <div className="w-full">{selectElement}</div>;
  }

  if (labelPosition === "inline") {
    return (
      <div className="group relative w-full">
        <label
          htmlFor={id}
          className="bg-background text-foreground absolute start-2 top-0 z-10 block -translate-y-1/2 px-1 text-xs font-medium group-has-[:disabled]:opacity-50"
        >
          {label}
        </label>
        {selectElement}
      </div>
    );
  }

  return (
    <div className="w-full space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {selectElement}
    </div>
  );
}

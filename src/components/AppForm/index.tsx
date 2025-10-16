import z from "zod";
import {
  useEffect,
  useImperativeHandle,
  forwardRef,
  type ComponentProps,
} from "react";
import AppInput from "@/components/AppInput";
import AppSelect from "@/components/AppSelect";
import {
  useFormContext,
  useForm,
  FormProvider,
  type Path,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

// 直接從你的元件提取 Option 類型
export type SelectOption = {
  isGroup?: boolean;
  value: string;
  label: string;
  children?: SelectOption[];
  disabled?: boolean;
};

// 共用基礎
type BaseFieldConfig = {
  name: string; // 對應 zod schema 的 key
  helperText?: string; // 輔助說明文字
  className?: string; // 自訂樣式類別
};

// Text Input
export type TextInputConfig = BaseFieldConfig & {
  type: "text";
  labelPosition?: LabelPosition;
} & Omit<ComponentProps<typeof AppInput>, "labelPosition">;

// Select
export type SelectConfig = BaseFieldConfig & {
  type: "select";
  labelPosition?: LabelPosition;
} & Omit<
    ComponentProps<typeof AppSelect>,
    "onChange" | "defaultValue" | "labelPosition"
  >;

// 組合
export type FieldConfig = TextInputConfig | SelectConfig;

export type FormConfig = {
  fields: FieldConfig[];
};

// 表單實例的控制方法
export type FormRef = {
  submit: () => void;
  reset: () => void;
  getValues: () => Record<string, unknown>;
  setValue: (name: string, value: unknown) => void;
};

export type FormProps<TValues extends Record<string, unknown>> = {
  config: FormConfig;
  schema: z.ZodSchema<TValues>;
  values: TValues;
  onChange: (values: TValues) => void;
  onSubmit: (data: TValues) => void;
  className?: string;
  children?: React.ReactNode;
};

export function FormField({ config }: { config: FieldConfig }) {
  const {
    register,
    formState: { errors },
    setValue,
    watch,
  } = useFormContext();

  const error = errors[config.name];
  const { name, helperText, className, type, ...restConfig } = config;

  // Text Input
  if (type === "text") {
    return (
      <div className={className}>
        <AppInput {...register(name)} {...restConfig} />

        {/* 錯誤訊息 - 紅色 */}
        {error && (
          <p className="text-sm text-destructive mt-1">
            {error.message as string}
          </p>
        )}

        {/* Helper Text - 灰色 */}
        {helperText && !error && (
          <p className="text-muted-foreground mt-1 text-xs">{helperText}</p>
        )}
      </div>
    );
  }

  // Select
  if (type === "select") {
    const value = watch(name) || "";

    return (
      <div className={className}>
        <AppSelect
          {...(restConfig as Omit<
            ComponentProps<typeof AppSelect>,
            "onChange" | "defaultValue"
          >)}
          value={value}
          onChange={(val) => setValue(name, val)}
        />

        {/* 錯誤訊息 - 紅色 */}
        {error && (
          <p className="text-sm text-destructive mt-1">
            {error.message as string}
          </p>
        )}

        {/* Helper Text - 灰色 */}
        {helperText && !error && (
          <p className="text-muted-foreground mt-1 text-xs">{helperText}</p>
        )}
      </div>
    );
  }

  return null;
}

// 表單組件 - 支持泛型和 ref
export const Form = forwardRef(function Form<
  TValues extends Record<string, unknown>
>(
  {
    config,
    schema,
    values,
    onChange,
    onSubmit,
    className,
    children,
  }: FormProps<TValues>,
  ref: React.Ref<FormRef>
) {
  const methods = useForm({
    // @ts-expect-error - Zod v4 compatibility issue with zodResolver types
    resolver: zodResolver(schema),
    values,
    mode: "onChange",
  });

  // 暴露表單控制方法給父組件
  useImperativeHandle(
    ref,
    () => ({
      submit: () => {
        methods.handleSubmit((data) => onSubmit(data as TValues))();
      },
      reset: () => methods.reset(),
      getValues: () => methods.getValues(),
      setValue: (name: string, value: unknown) => {
        // 使用 Path<TValues> 來確保類型安全
        methods.setValue(name as Path<TValues>, value as never);
      },
    }),
    [methods, onSubmit]
  );

  // 監聽表單變化，同步到外部
  useEffect(() => {
    const subscription = methods.watch((data) => {
      onChange(data as TValues);
    });
    return () => subscription.unsubscribe();
  }, [methods, onChange]);

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit((data) => onSubmit(data as TValues))}
        className={className}
      >
        {config.fields.map((fieldConfig) => (
          <FormField key={fieldConfig.name} config={fieldConfig} />
        ))}

        {/* 渲染 children */}
        {children}
      </form>
    </FormProvider>
  );
}) as <TValues extends Record<string, unknown>>(
  props: FormProps<TValues> & { ref?: React.Ref<FormRef> }
) => React.ReactElement;

// ============================================
// AppForm Constants - 共用常數和類型定義
// ============================================

export const FIELD_TYPES = {
  TEXT: "text",
  SELECT: "select",
} as const;

export const LABEL_POSITIONS = {
  INLINE: "inline",
  TOP: "top",
  NONE: "none",
} as const;

export type FieldType = (typeof FIELD_TYPES)[keyof typeof FIELD_TYPES];
export type LabelPosition =
  (typeof LABEL_POSITIONS)[keyof typeof LABEL_POSITIONS];

/**
 * 條件性加入 fields 的 helper function
 */
export function when<T>(condition: boolean, fields: T[]): T[] {
  return condition ? fields : [];
}

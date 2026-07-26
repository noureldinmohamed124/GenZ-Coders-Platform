import React, { forwardRef } from "react";
import { cn } from "@/utils/cn";

export interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  error?: string;
  required?: boolean;
  showCount?: boolean;
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  (
    {
      className,
      label,
      helperText,
      error,
      required,
      id,
      maxLength,
      value,
      defaultValue,
      showCount = false,
      ...props
    },
    ref
  ) => {
    const inputId = id ?? props.name;
    const currentLength = String(value ?? defaultValue ?? "").length;

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="mb-2 block text-sm font-medium text-text-primary"
          >
            {label}
            {required && <span className="ml-1 text-primary">*</span>}
          </label>
        )}
        <textarea
          ref={ref}
          id={inputId}
          maxLength={maxLength}
          value={value}
          defaultValue={defaultValue}
          aria-invalid={!!error}
          className={cn(
            "min-h-[120px] w-full resize-y rounded-2xl border border-border bg-white px-4 py-3 text-sm text-text-primary",
            "placeholder:text-text-secondary/70 transition-colors",
            "focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20",
            "disabled:cursor-not-allowed disabled:bg-surface disabled:opacity-60",
            error && "border-error focus:border-error focus:ring-error/20",
            className
          )}
          {...props}
        />
        <div className="mt-1.5 flex items-start justify-between gap-4">
          <div className="flex-1">
            {error ? (
              <p className="text-xs text-error" role="alert">
                {error}
              </p>
            ) : helperText ? (
              <p className="text-xs text-text-secondary">{helperText}</p>
            ) : null}
          </div>
          {showCount && maxLength && (
            <p className="shrink-0 text-xs text-text-secondary">
              {currentLength}/{maxLength}
            </p>
          )}
        </div>
      </div>
    );
  }
);

TextArea.displayName = "TextArea";
export default TextArea;

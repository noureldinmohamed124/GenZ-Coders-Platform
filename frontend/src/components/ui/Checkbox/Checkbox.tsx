import React, { forwardRef } from "react";
import { cn } from "@/utils/cn";

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
  description?: string;
  error?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, description, error, id, ...props }, ref) => {
    const inputId = id ?? props.name;

    return (
      <div className="w-full">
        <label
          htmlFor={inputId}
          className={cn(
            "flex cursor-pointer items-start gap-3 rounded-2xl border border-border bg-white p-4 transition-colors",
            "hover:border-gray-300 hover:bg-surface/50",
            props.checked && "border-primary/30 bg-primary-light/30",
            props.disabled && "cursor-not-allowed opacity-60",
            className
          )}
        >
          <input
            ref={ref}
            id={inputId}
            type="checkbox"
            aria-invalid={!!error}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-border text-primary focus:ring-primary/30"
            {...props}
          />
          <span className="flex flex-col gap-1">
            <span className="text-sm font-medium text-text-primary">{label}</span>
            {description && (
              <span className="text-xs leading-relaxed text-text-secondary">{description}</span>
            )}
          </span>
        </label>
        {error && (
          <p className="mt-1.5 text-xs text-error" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Checkbox.displayName = "Checkbox";
export default Checkbox;

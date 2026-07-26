import React from "react";
import { cn } from "@/utils/cn";

export interface RadioOption {
  value: string;
  label: string;
  description?: string;
}

export interface RadioGroupProps {
  name: string;
  label?: string;
  options: RadioOption[];
  value?: string;
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
  orientation?: "horizontal" | "vertical";
  disabled?: boolean;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({
  name,
  label,
  options,
  value,
  onChange,
  error,
  required,
  orientation = "vertical",
  disabled = false,
}) => {
  return (
    <fieldset className="w-full" disabled={disabled}>
      {label && (
        <legend className="mb-3 text-sm font-medium text-text-primary">
          {label}
          {required && <span className="ml-1 text-primary">*</span>}
        </legend>
      )}
      <div
        className={cn(
          "flex gap-3",
          orientation === "vertical" ? "flex-col" : "flex-wrap"
        )}
        role="radiogroup"
        aria-invalid={!!error}
      >
        {options.map((option) => {
          const isSelected = value === option.value;
          const inputId = `${name}-${option.value}`;

          return (
            <label
              key={option.value}
              htmlFor={inputId}
              className={cn(
                "flex cursor-pointer items-start gap-3 rounded-2xl border border-border bg-white p-4 transition-colors",
                "hover:border-gray-300 hover:bg-surface/50",
                isSelected && "border-primary/30 bg-primary-light/30",
                disabled && "cursor-not-allowed opacity-60"
              )}
            >
              <input
                id={inputId}
                type="radio"
                name={name}
                value={option.value}
                checked={isSelected}
                onChange={() => onChange(option.value)}
                className="mt-0.5 h-4 w-4 shrink-0 border-border text-primary focus:ring-primary/30"
              />
              <span className="flex flex-col gap-1">
                <span className="text-sm font-medium text-text-primary">{option.label}</span>
                {option.description && (
                  <span className="text-xs leading-relaxed text-text-secondary">
                    {option.description}
                  </span>
                )}
              </span>
            </label>
          );
        })}
      </div>
      {error && (
        <p className="mt-1.5 text-xs text-error" role="alert">
          {error}
        </p>
      )}
    </fieldset>
  );
};

export default RadioGroup;

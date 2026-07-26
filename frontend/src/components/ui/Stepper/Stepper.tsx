import React from "react";
import { Check } from "lucide-react";
import { cn } from "@/utils/cn";

export interface StepperStep {
  id: string;
  label: string;
}

export interface StepperProps {
  steps: StepperStep[];
  currentStepIndex: number;
  className?: string;
}

export const Stepper: React.FC<StepperProps> = ({ steps, currentStepIndex, className }) => {
  return (
    <nav aria-label="Registration progress" className={cn("w-full", className)}>
      <ol className="hidden items-center justify-between gap-2 md:flex">
        {steps.map((step, index) => {
          const isCompleted = index < currentStepIndex;
          const isCurrent = index === currentStepIndex;

          return (
            <li key={step.id} className="flex flex-1 items-center">
              <div className="flex min-w-0 flex-col items-center gap-2">
                <div
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 text-sm font-semibold transition-colors",
                    isCompleted && "border-primary bg-primary text-white",
                    isCurrent && "border-primary bg-primary-light text-primary",
                    !isCompleted && !isCurrent && "border-border bg-white text-text-secondary"
                  )}
                  aria-current={isCurrent ? "step" : undefined}
                >
                  {isCompleted ? <Check className="h-4 w-4" aria-hidden /> : index + 1}
                </div>
                <span
                  className={cn(
                    "hidden max-w-[7rem] truncate text-center text-xs font-medium lg:block",
                    isCurrent ? "text-text-primary" : "text-text-secondary"
                  )}
                >
                  {step.label}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={cn(
                    "mx-2 h-0.5 flex-1 rounded-full",
                    index < currentStepIndex ? "bg-primary" : "bg-border"
                  )}
                  aria-hidden
                />
              )}
            </li>
          );
        })}
      </ol>

      <div className="md:hidden">
        <p className="text-sm font-medium text-text-primary">
          Step {currentStepIndex + 1} of {steps.length}
        </p>
        <p className="mt-1 text-sm text-text-secondary">{steps[currentStepIndex]?.label}</p>
      </div>
    </nav>
  );
};

export default Stepper;

import React from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface RegistrationNavigationProps {
  onBack?: () => void;
  onNext?: () => void;
  backLabel?: string;
  nextLabel?: string;
  showBack?: boolean;
  isNextLoading?: boolean;
  isNextDisabled?: boolean;
}

export const RegistrationNavigation: React.FC<RegistrationNavigationProps> = ({
  onBack,
  onNext,
  backLabel = "Previous",
  nextLabel = "Continue",
  showBack = true,
  isNextLoading = false,
  isNextDisabled = false,
}) => {
  return (
    <div className="mt-8 flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
      {showBack ? (
        <Button
          type="button"
          variant="ghost"
          onClick={onBack}
          leftIcon={<ArrowLeft className="h-4 w-4" />}
          className="w-full sm:w-auto"
        >
          {backLabel}
        </Button>
      ) : (
        <div />
      )}

      <Button
        type="button"
        onClick={onNext}
        isLoading={isNextLoading}
        disabled={isNextDisabled}
        rightIcon={!isNextLoading ? <ArrowRight className="h-4 w-4" /> : undefined}
        className="w-full sm:w-auto sm:min-w-[160px]"
      >
        {nextLabel}
      </Button>
    </div>
  );
};

export default RegistrationNavigation;

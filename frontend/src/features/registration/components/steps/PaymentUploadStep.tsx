import React from "react";
import { useFormContext } from "react-hook-form";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Checkbox } from "@/components/ui/Checkbox";
import { FileUpload } from "@/components/ui/FileUpload";
import { PAYMENT_INSTRUCTIONS } from "../../constants/registrationOptions";
import type { RegistrationFormData } from "../../types/registration.types";

interface PaymentUploadStepProps {
  requiresLaptop: boolean;
}

export const PaymentUploadStep: React.FC<PaymentUploadStepProps> = ({ requiresLaptop }) => {
  const {
    watch,
    setValue,
    clearErrors,
    formState: { errors },
  } = useFormContext<RegistrationFormData>();

  const paymentScreenshot = watch("paymentScreenshot");
  const hasLaptopConfirmation = watch("hasLaptopConfirmation");

  return (
    <Card>
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-bold text-text-primary">Payment upload</h2>
          <p className="mt-2 text-sm text-text-secondary">
            Complete your payment and upload a screenshot. Our team will verify it before confirming
            enrollment.
          </p>
        </div>

        <div className="rounded-2xl border border-info/20 bg-blue-50/60 p-5">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-info" aria-hidden />
            <div className="space-y-3">
              <div>
                <h3 className="text-sm font-semibold text-text-primary">
                  {PAYMENT_INSTRUCTIONS.title}
                </h3>
                <p className="mt-1 text-sm text-text-secondary">
                  Accepted methods: {PAYMENT_INSTRUCTIONS.methods.join(", ")}
                </p>
              </div>
              <ul className="space-y-2">
                {PAYMENT_INSTRUCTIONS.notes.map((note) => (
                  <li key={note} className="flex items-start gap-2 text-sm text-text-secondary">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <FileUpload
          label="Payment Screenshot"
          required
          value={paymentScreenshot}
          onChange={(file) => {
            setValue("paymentScreenshot", file, { shouldDirty: true, shouldValidate: true });
            if (file) {
              clearErrors("paymentScreenshot");
            }
          }}
          error={errors.paymentScreenshot?.message as string | undefined}
          helperText="Upload a clear image showing the payment confirmation"
        />

        {requiresLaptop && (
          <Checkbox
            label="I confirm the student has access to a laptop"
            description="This course requires a laptop for hands-on projects and coding sessions."
            checked={hasLaptopConfirmation}
            onChange={(event) =>
              setValue("hasLaptopConfirmation", event.target.checked, {
                shouldDirty: true,
                shouldValidate: true,
              })
            }
            error={errors.hasLaptopConfirmation?.message}
          />
        )}
      </div>
    </Card>
  );
};

export default PaymentUploadStep;

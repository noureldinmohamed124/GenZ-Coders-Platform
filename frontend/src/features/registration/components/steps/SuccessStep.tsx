import React from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle2, Clock, Mail, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Routes } from "@/constants/routes";

export const SuccessStep: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Card className="text-center">
      <div className="mx-auto flex max-w-xl flex-col items-center py-4">
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50">
          <CheckCircle2 className="h-8 w-8 text-success" aria-hidden />
        </div>

        <h2 className="text-2xl font-extrabold text-text-primary sm:text-3xl">
          Application submitted successfully
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
          Thank you for choosing Gen Z Coders. Your enrollment application is now with our team.
        </p>

        <div className="mt-8 w-full space-y-3 text-left">
          <div className="flex items-start gap-3 rounded-2xl border border-border bg-surface/60 p-4">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-hidden />
            <div>
              <p className="text-sm font-semibold text-text-primary">Payment verification</p>
              <p className="mt-1 text-sm text-text-secondary">
                We&apos;ll review your payment screenshot within 1–2 business days.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-2xl border border-border bg-surface/60 p-4">
            <Mail className="mt-0.5 h-5 w-5 shrink-0 text-info" aria-hidden />
            <div>
              <p className="text-sm font-semibold text-text-primary">Application review</p>
              <p className="mt-1 text-sm text-text-secondary">
                Our team will contact you by email or phone once your application is reviewed.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-2xl border border-border bg-surface/60 p-4">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-warning" aria-hidden />
            <div>
              <p className="text-sm font-semibold text-text-primary">What happens next</p>
              <p className="mt-1 text-sm text-text-secondary">
                After verification, you&apos;ll receive enrollment details and the next steps to begin
                your Creator journey.
              </p>
            </div>
          </div>
        </div>

        <Button
          type="button"
          className="mt-8 w-full sm:w-auto"
          onClick={() => navigate(Routes.Home)}
        >
          Back to Home
        </Button>
      </div>
    </Card>
  );
};

export default SuccessStep;

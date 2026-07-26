import React from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/common/Container";
import { ProgressIndicator } from "@/components/ui/ProgressIndicator";
import { Stepper } from "@/components/ui/Stepper";
import type { RegistrationStepConfig } from "../constants/registrationSteps";

interface RegistrationLayoutProps {
  steps: RegistrationStepConfig[];
  currentStepIndex: number;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export const RegistrationLayout: React.FC<RegistrationLayoutProps> = ({
  steps,
  currentStepIndex,
  title,
  subtitle,
  children,
}) => {
  return (
    <section className="bg-surface py-10 sm:py-16">
      <Container size="md">
        <div className="mb-8 space-y-6">
          <div className="text-center">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">
              Enrollment Application
            </p>
            <h1 className="text-2xl font-extrabold text-text-primary sm:text-3xl">{title}</h1>
            {subtitle && (
              <p className="mx-auto mt-3 max-w-2xl text-sm text-text-secondary sm:text-base">
                {subtitle}
              </p>
            )}
          </div>

          <ProgressIndicator
            currentStep={currentStepIndex + 1}
            totalSteps={steps.length}
          />

          <Stepper steps={steps} currentStepIndex={currentStepIndex} />
        </div>

        <motion.div
          key={steps[currentStepIndex]?.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          {children}
        </motion.div>
      </Container>
    </section>
  );
};

export default RegistrationLayout;

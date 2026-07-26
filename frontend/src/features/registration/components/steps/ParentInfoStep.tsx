import React from "react";
import { useFormContext } from "react-hook-form";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import type { RegistrationFormData } from "../../types/registration.types";

export const ParentInfoStep: React.FC = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext<RegistrationFormData>();

  return (
    <Card>
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-bold text-text-primary">Parent or guardian information</h2>
          <p className="mt-2 text-sm text-text-secondary">
            Since the student is under 18, we need a parent or guardian contact for enrollment
            updates and support.
          </p>
        </div>

        <Input
          label="Parent / Guardian Name"
          required
          placeholder="Full name"
          error={errors.parent?.name?.message}
          {...register("parent.name")}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Parent Phone"
            required
            type="tel"
            placeholder="01111111111"
            helperText="Egyptian mobile number starting with 01"
            error={errors.parent?.phone?.message}
            {...register("parent.phone")}
          />
          <Input
            label="Parent Email"
            required
            type="email"
            placeholder="parent@example.com"
            error={errors.parent?.email?.message}
            {...register("parent.email")}
          />
        </div>
      </div>
    </Card>
  );
};

export default ParentInfoStep;

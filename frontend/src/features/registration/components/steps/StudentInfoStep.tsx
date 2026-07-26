import React from "react";
import { useFormContext } from "react-hook-form";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import type { RegistrationFormData } from "../../types/registration.types";
import { formatAgeLabel } from "../../utils/age";

export const StudentInfoStep: React.FC = () => {
  const {
    register,
    watch,
    formState: { errors },
  } = useFormContext<RegistrationFormData>();

  const dateOfBirth = watch("student.dateOfBirth");
  const ageLabel = formatAgeLabel(dateOfBirth);

  return (
    <Card>
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-bold text-text-primary">Student information</h2>
          <p className="mt-2 text-sm text-text-secondary">
            Tell us about the student joining Gen Z Coders. This helps us personalize the learning
            journey.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="First Name"
            required
            placeholder="Ahmed"
            error={errors.student?.firstName?.message}
            {...register("student.firstName")}
          />
          <Input
            label="Last Name"
            required
            placeholder="Ali"
            error={errors.student?.lastName?.message}
            {...register("student.lastName")}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Date of Birth"
            required
            type="date"
            error={errors.student?.dateOfBirth?.message}
            helperText={ageLabel ?? undefined}
            {...register("student.dateOfBirth")}
          />
          <Input
            label="City"
            required
            placeholder="Cairo"
            error={errors.student?.city?.message}
            {...register("student.city")}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Student Phone"
            required
            type="tel"
            placeholder="01000000000"
            helperText="Egyptian mobile number starting with 01"
            error={errors.student?.studentPhone?.message}
            {...register("student.studentPhone")}
          />
          <Input
            label="Student Email"
            required
            type="email"
            placeholder="student@example.com"
            error={errors.student?.studentEmail?.message}
            {...register("student.studentEmail")}
          />
        </div>
      </div>
    </Card>
  );
};

export default StudentInfoStep;

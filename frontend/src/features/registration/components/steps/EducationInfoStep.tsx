import React from "react";
import { useFormContext } from "react-hook-form";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import {
  EDUCATION_LEVEL_OPTIONS,
  GRADUATION_STATUS_OPTIONS,
  getCurrentLevelLabel,
  getCurrentLevelPlaceholder,
  requiresCurrentLevel,
  requiresFaculty,
  requiresGraduationStatus,
} from "../../constants/registrationOptions";
import type { EducationLevel, RegistrationFormData } from "../../types/registration.types";

export const EducationInfoStep: React.FC = () => {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext<RegistrationFormData>();

  const educationLevel = watch("student.educationLevel") as EducationLevel | "";

  const showCurrentLevel = requiresCurrentLevel(educationLevel);
  const showFaculty = requiresFaculty(educationLevel);
  const showGraduationStatus = requiresGraduationStatus(educationLevel);

  const handleEducationLevelChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setValue("student.educationLevel", event.target.value as EducationLevel, {
      shouldDirty: true,
      shouldValidate: true,
    });
  };

  return (
    <Card>
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-bold text-text-primary">Educational background</h2>
          <p className="mt-2 text-sm text-text-secondary">
            Share where the student is learning today so we can align the program with their level.
          </p>
        </div>

        <Select
          label="Education Level"
          required
          options={[...EDUCATION_LEVEL_OPTIONS]}
          value={educationLevel}
          onChange={handleEducationLevelChange}
          error={errors.student?.educationLevel?.message}
        />

        <Input
          label="Institution Name"
          required
          placeholder="School, university, or academy name"
          error={errors.student?.institutionName?.message}
          {...register("student.institutionName")}
        />

        {showCurrentLevel && (
          <Input
            label={getCurrentLevelLabel(educationLevel)}
            required={educationLevel !== "University"}
            placeholder={getCurrentLevelPlaceholder(educationLevel)}
            error={errors.student?.currentLevel?.message}
            {...register("student.currentLevel")}
          />
        )}

        {showFaculty && (
          <Input
            label="Faculty / Field of Study"
            required
            placeholder="e.g. Computer Science, Engineering"
            error={errors.student?.faculty?.message}
            {...register("student.faculty")}
          />
        )}

        {showGraduationStatus && (
          <Select
            label="Graduation Status"
            required
            options={[...GRADUATION_STATUS_OPTIONS]}
            error={errors.student?.graduationStatus?.message}
            {...register("student.graduationStatus")}
          />
        )}
      </div>
    </Card>
  );
};

export default EducationInfoStep;

import React from "react";
import { useFormContext } from "react-hook-form";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { RadioGroup } from "@/components/ui/RadioGroup";
import { TextArea } from "@/components/ui/TextArea";
import { EXPERIENCE_LEVEL_OPTIONS } from "../../constants/registrationOptions";
import type { RegistrationFormData } from "../../types/registration.types";

export const ProgrammingBackgroundStep: React.FC = () => {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext<RegistrationFormData>();

  const hasExperience = watch("assessment.hasProgrammingExperience");

  return (
    <Card>
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-bold text-text-primary">Programming background</h2>
          <p className="mt-2 text-sm text-text-secondary">
            Help us understand the student&apos;s starting point and goals. No prior experience is
            required.
          </p>
        </div>

        <RadioGroup
          name="hasProgrammingExperience"
          label="Has the student programmed before?"
          required
          value={hasExperience ? "yes" : "no"}
          onChange={(value) => {
            const nextValue = value === "yes";
            setValue("assessment.hasProgrammingExperience", nextValue, {
              shouldDirty: true,
              shouldValidate: true,
            });
            if (!nextValue) {
              setValue("assessment.programmingExperienceLevel", null);
              setValue("assessment.programmingTools", null);
            }
          }}
          options={[
            { value: "no", label: "No, starting fresh", description: "New to programming" },
            {
              value: "yes",
              label: "Yes, some experience",
              description: "Has used tools, languages, or built small projects",
            },
          ]}
        />

        {hasExperience && (
          <>
            <RadioGroup
              name="programmingExperienceLevel"
              label="Experience level"
              required
              value={watch("assessment.programmingExperienceLevel") ?? ""}
              onChange={(value) =>
                setValue("assessment.programmingExperienceLevel", value, {
                  shouldDirty: true,
                  shouldValidate: true,
                })
              }
              options={[...EXPERIENCE_LEVEL_OPTIONS]}
              error={errors.assessment?.programmingExperienceLevel?.message}
            />

            <Input
              label="Programming tools or languages used"
              required
              placeholder="e.g. Scratch, Python, HTML"
              error={errors.assessment?.programmingTools?.message}
              {...register("assessment.programmingTools")}
            />
          </>
        )}

        <RadioGroup
          name="participatedInCompetitions"
          label="Has the student participated in programming competitions?"
          required
          value={watch("assessment.participatedInCompetitions") ? "yes" : "no"}
          onChange={(value) =>
            setValue("assessment.participatedInCompetitions", value === "yes", {
              shouldDirty: true,
              shouldValidate: true,
            })
          }
          options={[
            { value: "no", label: "No" },
            { value: "yes", label: "Yes" },
          ]}
        />

        <TextArea
          label="Primary learning goal"
          required
          placeholder="e.g. Build real projects, prepare for a tech career, improve academic performance"
          maxLength={500}
          showCount
          helperText="Tell us what the student wants to achieve through this program"
          error={errors.assessment?.primaryGoal?.message}
          {...register("assessment.primaryGoal")}
        />
      </div>
    </Card>
  );
};

export default ProgrammingBackgroundStep;

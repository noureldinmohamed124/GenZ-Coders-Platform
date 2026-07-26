import React from "react";
import { Pencil } from "lucide-react";
import { useFormContext } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Checkbox } from "@/components/ui/Checkbox";
import type { Course, RegistrationFormData, RegistrationStepId } from "../../types/registration.types";
import { formatAgeLabel } from "../../utils/age";
import { formatDuration, formatPrice } from "../../utils/formatters";
interface ReviewSectionProps {
  title: string;
  stepId: RegistrationStepId;
  onEdit: (stepId: RegistrationStepId) => void;
  children: React.ReactNode;
}

const ReviewSection: React.FC<ReviewSectionProps> = ({ title, stepId, onEdit, children }) => (
  <div className="rounded-2xl border border-border bg-surface/40 p-5">
    <div className="mb-4 flex items-center justify-between gap-3">
      <h3 className="text-sm font-semibold uppercase tracking-wide text-text-secondary">{title}</h3>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => onEdit(stepId)}
        leftIcon={<Pencil className="h-3.5 w-3.5" />}
      >
        Edit
      </Button>
    </div>
    <dl className="grid gap-3 sm:grid-cols-2">{children}</dl>
  </div>
);

interface ReviewItemProps {
  label: string;
  value?: string | null;
}

const ReviewItem: React.FC<ReviewItemProps> = ({ label, value }) => (
  <div>
    <dt className="text-xs font-medium text-text-secondary">{label}</dt>
    <dd className="mt-1 text-sm font-medium text-text-primary">{value || "—"}</dd>
  </div>
);

interface ReviewStepProps {
  selectedCourse?: Course;
  programName?: string;
  onEdit: (stepId: RegistrationStepId) => void;
  showParentSection: boolean;
}

export const ReviewStep: React.FC<ReviewStepProps> = ({
  selectedCourse,
  programName,
  onEdit,
  showParentSection,
}) => {
  const {
    watch,
    setValue,
    formState: { errors },
  } = useFormContext<RegistrationFormData>();

  const values = watch();

  return (
    <Card>
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-bold text-text-primary">Review your application</h2>
          <p className="mt-2 text-sm text-text-secondary">
            Double-check everything before submitting. You can edit any section below.
          </p>
        </div>

        <ReviewSection title="Selected Course" stepId="course-selection" onEdit={onEdit}>
          <ReviewItem label="Program" value={programName} />
          <ReviewItem label="Course" value={selectedCourse?.title} />
          <ReviewItem
            label="Duration"
            value={
              selectedCourse
                ? formatDuration(selectedCourse.durationInWeeks, selectedCourse.sessionsCount)
                : undefined
            }
          />
          <ReviewItem
            label="Course Fee"
            value={selectedCourse ? formatPrice(selectedCourse.finalPrice) : undefined}
          />
        </ReviewSection>

        <ReviewSection title="Student Information" stepId="student-info" onEdit={onEdit}>
          <ReviewItem
            label="Full Name"
            value={`${values.student.firstName} ${values.student.lastName}`.trim()}
          />
          <ReviewItem
            label="Date of Birth"
            value={
              values.student.dateOfBirth
                ? `${values.student.dateOfBirth}${formatAgeLabel(values.student.dateOfBirth) ? ` (${formatAgeLabel(values.student.dateOfBirth)})` : ""}`
                : undefined
            }
          />
          <ReviewItem label="Phone" value={values.student.studentPhone} />
          <ReviewItem label="Email" value={values.student.studentEmail} />
          <ReviewItem label="City" value={values.student.city} />
        </ReviewSection>

        <ReviewSection title="Educational Information" stepId="education-info" onEdit={onEdit}>
          <ReviewItem label="Education Level" value={values.student.educationLevel} />
          <ReviewItem label="Institution" value={values.student.institutionName} />
          <ReviewItem label="Current Level" value={values.student.currentLevel} />
          <ReviewItem label="Faculty" value={values.student.faculty} />
          <ReviewItem label="Graduation Status" value={values.student.graduationStatus} />
        </ReviewSection>

        <ReviewSection title="Programming Background" stepId="programming-background" onEdit={onEdit}>
          <ReviewItem
            label="Previous Experience"
            value={values.assessment.hasProgrammingExperience ? "Yes" : "No"}
          />
          {values.assessment.hasProgrammingExperience && (
            <>
              <ReviewItem
                label="Experience Level"
                value={values.assessment.programmingExperienceLevel}
              />
              <ReviewItem label="Tools Used" value={values.assessment.programmingTools} />
            </>
          )}
          <ReviewItem
            label="Competitions"
            value={values.assessment.participatedInCompetitions ? "Yes" : "No"}
          />
          <ReviewItem label="Primary Goal" value={values.assessment.primaryGoal} />
        </ReviewSection>

        {showParentSection && (
          <ReviewSection title="Parent Information" stepId="parent-info" onEdit={onEdit}>
            <ReviewItem label="Name" value={values.parent.name} />
            <ReviewItem label="Phone" value={values.parent.phone} />
            <ReviewItem label="Email" value={values.parent.email} />
          </ReviewSection>
        )}

        <ReviewSection title="Payment" stepId="payment-upload" onEdit={onEdit}>
          <ReviewItem
            label="Screenshot"
            value={values.paymentScreenshot?.name ?? "Not uploaded"}
          />
          {selectedCourse?.requiresLaptop && (
            <ReviewItem
              label="Laptop Confirmation"
              value={values.hasLaptopConfirmation ? "Confirmed" : "Not confirmed"}
            />
          )}
        </ReviewSection>

        <Checkbox
          label="I confirm that all information provided is accurate"
          description="By submitting, you agree that your enrollment application will be reviewed by the Gen Z Coders team."
          checked={values.termsConfirmed}
          onChange={(event) =>
            setValue("termsConfirmed", event.target.checked, {
              shouldDirty: true,
              shouldValidate: true,
            })
          }
          error={errors.termsConfirmed?.message}
        />
      </div>
    </Card>
  );
};

export default ReviewStep;

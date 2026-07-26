import type { RegistrationStepId } from "../types/registration.types";

export interface RegistrationStepConfig {
  id: RegistrationStepId;
  label: string;
  shortLabel: string;
}

export const REGISTRATION_STEPS: RegistrationStepConfig[] = [
  { id: "course-selection", label: "Course Selection", shortLabel: "Course" },
  { id: "student-info", label: "Student Information", shortLabel: "Student" },
  { id: "education-info", label: "Educational Information", shortLabel: "Education" },
  { id: "programming-background", label: "Programming Background", shortLabel: "Background" },
  { id: "parent-info", label: "Parent Information", shortLabel: "Parent" },
  { id: "payment-upload", label: "Payment Upload", shortLabel: "Payment" },
  { id: "review", label: "Review & Submit", shortLabel: "Review" },
];

export const SUCCESS_STEP: RegistrationStepConfig = {
  id: "success",
  label: "Success",
  shortLabel: "Done",
};

import type { EducationLevel } from "../types/registration.types";

export const EDUCATION_LEVEL_OPTIONS = [
  { value: "PrimarySchool", label: "Primary School" },
  { value: "PreparatorySchool", label: "Preparatory School" },
  { value: "SecondarySchool", label: "Secondary School" },
  { value: "University", label: "University" },
  { value: "Graduate", label: "Graduate" },
  { value: "Other", label: "Other" },
] as const;

export const GRADUATION_STATUS_OPTIONS = [
  { value: "Undergraduate", label: "Currently studying" },
  { value: "Graduated", label: "Already graduated" },
] as const;

export const EXPERIENCE_LEVEL_OPTIONS = [
  { value: "Beginner", label: "Beginner", description: "Just starting out or learning basics" },
  {
    value: "Intermediate",
    label: "Intermediate",
    description: "Built small projects or completed introductory courses",
  },
  {
    value: "Advanced",
    label: "Advanced",
    description: "Comfortable building real applications independently",
  },
] as const;

export const PRIMARY_GOAL_OPTIONS = [
  { value: "Build real projects", label: "Build real projects" },
  { value: "Improve academic performance", label: "Improve academic performance" },
  { value: "Prepare for a tech career", label: "Prepare for a tech career" },
  { value: "Learn problem solving", label: "Learn problem solving" },
  { value: "Other", label: "Other (describe below)" },
] as const;

export const ADULT_AGE_THRESHOLD = 18;

export const MAX_FILE_SIZE_MB = 5;

export const PAYMENT_INSTRUCTIONS = {
  title: "Payment Instructions",
  methods: ["InstaPay", "Vodafone Cash", "Bank Transfer"],
  accountDetails: "Transfer to Gen Z Coders — details will be shared after course selection.",
  notes: [
    "Upload a clear screenshot of your payment confirmation.",
    "Your payment will be reviewed by our team within 1–2 business days.",
    "Enrollment is confirmed only after payment verification.",
  ],
};

export function requiresFaculty(educationLevel: EducationLevel | ""): boolean {
  return educationLevel === "University" || educationLevel === "Graduate";
}

export function requiresCurrentLevel(educationLevel: EducationLevel | ""): boolean {
  return educationLevel !== "";
}

export function requiresGraduationStatus(educationLevel: EducationLevel | ""): boolean {
  return educationLevel === "University" || educationLevel === "Graduate";
}

export function getCurrentLevelLabel(educationLevel: EducationLevel | ""): string {
  switch (educationLevel) {
    case "PrimarySchool":
    case "PreparatorySchool":
    case "SecondarySchool":
      return "Current Grade / Year";
    case "University":
      return "Current Year (optional)";
    case "Graduate":
      return "Graduation Year";
    default:
      return "Current Level";
  }
}

export function getCurrentLevelPlaceholder(educationLevel: EducationLevel | ""): string {
  switch (educationLevel) {
    case "PrimarySchool":
      return "e.g. Grade 4";
    case "PreparatorySchool":
      return "e.g. Prep 2";
    case "SecondarySchool":
      return "e.g. Grade 11";
    case "University":
      return "e.g. Year 2";
    case "Graduate":
      return "e.g. 2024";
    default:
      return "e.g. Current level";
  }
}

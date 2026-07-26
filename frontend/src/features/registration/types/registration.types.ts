export const EducationLevel = {
  PrimarySchool: "PrimarySchool",
  PreparatorySchool: "PreparatorySchool",
  SecondarySchool: "SecondarySchool",
  University: "University",
  Graduate: "Graduate",
  Other: "Other",
} as const;

export type EducationLevel = (typeof EducationLevel)[keyof typeof EducationLevel];

export const GraduationStatus = {
  Undergraduate: "Undergraduate",
  Graduated: "Graduated",
} as const;

export type GraduationStatus = (typeof GraduationStatus)[keyof typeof GraduationStatus];

export interface AcademyProgram {
  id: number;
  name: string;
  description: string;
  thumbnailUrl: string;
  ageFrom: number;
  ageTo: number;
  coursesCount: number;
}

export interface Course {
  id: number;
  title: string;
  description: string;
  finalPrice: number;
  thumbnailUrl: string;
  durationInWeeks: number;
  sessionsCount: number;
  requiresLaptop: boolean;
  minimumAge: number;
  maximumAge: number;
}

export interface StudentInfo {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  city: string;
  educationLevel: EducationLevel;
  institutionName: string;
  currentLevel: string;
  faculty: string | null;
  graduationStatus: GraduationStatus;
  studentPhone: string;
  studentEmail: string;
}

export interface ParentInfo {
  name: string;
  phone: string;
  email: string;
}

export interface AssessmentInfo {
  hasProgrammingExperience: boolean;
  programmingExperienceLevel: string | null;
  participatedInCompetitions: boolean;
  programmingTools: string | null;
  primaryGoal: string;
}

export interface RegistrationFormData {
  programId: number;
  courseId: number;
  hasLaptopConfirmation: boolean;
  student: StudentInfo;
  parent: ParentInfo;
  assessment: AssessmentInfo;
  paymentScreenshot: File | null;
  termsConfirmed: boolean;
}

export interface CreateEnrollmentApplicationResponse {
  enrollmentApplicationId: number;
}

export type RegistrationStepId =
  | "course-selection"
  | "student-info"
  | "education-info"
  | "programming-background"
  | "parent-info"
  | "payment-upload"
  | "review"
  | "success";

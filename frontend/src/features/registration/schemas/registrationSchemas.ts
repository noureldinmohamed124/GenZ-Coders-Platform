import { z } from "zod";
import {
  EducationLevel,
  GraduationStatus,
} from "../types/registration.types";
import { MAX_FILE_SIZE_MB } from "../constants/registrationOptions";

const phoneRegex = /^01[0-9]{9}$/;

export const courseSelectionSchema = z.object({
  programId: z.number().min(1, "Please select a program"),
  courseId: z.number().min(1, "Please select a course"),
});

export const studentInfoSchema = z.object({
  student: z.object({
    firstName: z
      .string()
      .min(1, "First name is required")
      .max(50, "First name must be 50 characters or less"),
    lastName: z
      .string()
      .min(1, "Last name is required")
      .max(50, "Last name must be 50 characters or less"),
    dateOfBirth: z
      .string()
      .min(1, "Date of birth is required")
      .refine((value) => !Number.isNaN(new Date(value).getTime()), "Enter a valid date"),
    studentPhone: z
      .string()
      .min(1, "Phone number is required")
      .regex(phoneRegex, "Enter a valid Egyptian mobile number (01xxxxxxxxx)"),
    studentEmail: z
      .string()
      .min(1, "Email is required")
      .email("Enter a valid email address"),
    city: z
      .string()
      .min(1, "City is required")
      .max(100, "City must be 100 characters or less"),
  }),
});

export const educationInfoSchema = z.object({
  student: z
    .object({
      educationLevel: z.enum(
        [
          EducationLevel.PrimarySchool,
          EducationLevel.PreparatorySchool,
          EducationLevel.SecondarySchool,
          EducationLevel.University,
          EducationLevel.Graduate,
          EducationLevel.Other,
        ],
        { message: "Please select an education level" }
      ),
      institutionName: z.string().min(1, "Institution name is required"),
      currentLevel: z.string(),
      faculty: z.string().nullable(),
      graduationStatus: z.enum([GraduationStatus.Undergraduate, GraduationStatus.Graduated]),
    })
    .superRefine((data, ctx) => {
      if (data.educationLevel !== EducationLevel.University && !data.currentLevel.trim()) {
        ctx.addIssue({
          code: "custom",
          message: "Current level is required",
          path: ["currentLevel"],
        });
      }

      if (
        (data.educationLevel === EducationLevel.University ||
          data.educationLevel === EducationLevel.Graduate) &&
        !data.faculty?.trim()
      ) {
        ctx.addIssue({
          code: "custom",
          message: "Faculty / field is required",
          path: ["faculty"],
        });
      }
    }),
});

export const programmingBackgroundSchema = z.object({
  assessment: z
    .object({
      hasProgrammingExperience: z.boolean(),
      programmingExperienceLevel: z.string().nullable(),
      participatedInCompetitions: z.boolean(),
      programmingTools: z.string().nullable(),
      primaryGoal: z
        .string()
        .min(1, "Please share your primary learning goal")
        .max(500, "Goal must be 500 characters or less"),
    })
    .superRefine((data, ctx) => {
      if (data.hasProgrammingExperience) {
        if (!data.programmingExperienceLevel?.trim()) {
          ctx.addIssue({
            code: "custom",
            message: "Please select your experience level",
            path: ["programmingExperienceLevel"],
          });
        }
        if (!data.programmingTools?.trim()) {
          ctx.addIssue({
            code: "custom",
            message: "Please list the tools or languages you've used",
            path: ["programmingTools"],
          });
        }
      }
    }),
});

export const parentInfoSchema = z.object({
  parent: z.object({
    name: z
      .string()
      .min(1, "Parent name is required")
      .max(100, "Name must be 100 characters or less"),
    phone: z
      .string()
      .min(1, "Parent phone is required")
      .regex(phoneRegex, "Enter a valid Egyptian mobile number (01xxxxxxxxx)"),
    email: z
      .string()
      .min(1, "Parent email is required")
      .email("Enter a valid email address"),
  }),
});

export const paymentUploadSchema = z
  .object({
    paymentScreenshot: z
      .custom<File | null>()
      .refine((file) => file instanceof File, "Payment screenshot is required")
      .refine(
        (file) => file instanceof File && file.size <= MAX_FILE_SIZE_MB * 1024 * 1024,
        `File must be ${MAX_FILE_SIZE_MB}MB or smaller`
      ),
    hasLaptopConfirmation: z.boolean(),
    requiresLaptop: z.boolean(),
  })
  .superRefine((data, ctx) => {
    if (data.requiresLaptop && !data.hasLaptopConfirmation) {
      ctx.addIssue({
        code: "custom",
        message: "Please confirm the student has access to a laptop",
        path: ["hasLaptopConfirmation"],
      });
    }
  });

export const reviewSchema = z.object({
  termsConfirmed: z.literal(true, {
    message: "Please confirm your information before submitting",
  }),
});

export const registrationDefaultValues = {
  programId: 0,
  courseId: 0,
  hasLaptopConfirmation: false,
  student: {
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    city: "",
    educationLevel: EducationLevel.SecondarySchool,
    institutionName: "",
    currentLevel: "",
    faculty: null as string | null,
    graduationStatus: GraduationStatus.Undergraduate,
    studentPhone: "",
    studentEmail: "",
  },
  parent: {
    name: "",
    phone: "",
    email: "",
  },
  assessment: {
    hasProgrammingExperience: false,
    programmingExperienceLevel: null as string | null,
    participatedInCompetitions: false,
    programmingTools: null as string | null,
    primaryGoal: "",
  },
  paymentScreenshot: null as File | null,
  termsConfirmed: false as boolean,
};

import type { RegistrationFormData } from "../types/registration.types";
import { requiresParentInfo } from "./age";

function appendIfPresent(formData: FormData, key: string, value: string | null | undefined) {
  if (value !== null && value !== undefined && value !== "") {
    formData.append(key, value);
  }
}

export function buildEnrollmentFormData(data: RegistrationFormData): FormData {
  const formData = new FormData();

  formData.append("ProgramId", String(data.programId));
  formData.append("CourseId", String(data.courseId));
  formData.append("HasLaptopConfirmation", String(data.hasLaptopConfirmation));

  const { student } = data;
  formData.append("Student.FirstName", student.firstName);
  formData.append("Student.LastName", student.lastName);
  formData.append("Student.DateOfBirth", student.dateOfBirth);
  formData.append("Student.City", student.city);
  formData.append("Student.EducationLevel", student.educationLevel);
  formData.append("Student.InstitutionName", student.institutionName);
  formData.append("Student.CurrentLevel", student.currentLevel);
  appendIfPresent(formData, "Student.Faculty", student.faculty);
  formData.append("Student.GraduationStatus", student.graduationStatus);
  formData.append("Student.StudentPhone", student.studentPhone);
  formData.append("Student.StudentEmail", student.studentEmail);

  const parent = requiresParentInfo(student.dateOfBirth)
    ? data.parent
    : {
        name: `${student.firstName} ${student.lastName}`.trim(),
        phone: student.studentPhone,
        email: student.studentEmail,
      };

  formData.append("Parent.Name", parent.name);
  formData.append("Parent.Phone", parent.phone);
  formData.append("Parent.Email", parent.email);

  const { assessment } = data;
  formData.append("Assessment.HasProgrammingExperience", String(assessment.hasProgrammingExperience));
  appendIfPresent(formData, "Assessment.ProgrammingExperienceLevel", assessment.programmingExperienceLevel);
  formData.append("Assessment.ParticipatedInCompetitions", String(assessment.participatedInCompetitions));
  appendIfPresent(formData, "Assessment.ProgrammingTools", assessment.programmingTools);
  formData.append("Assessment.PrimaryGoal", assessment.primaryGoal);

  if (data.paymentScreenshot) {
    formData.append("PaymentScreenshot", data.paymentScreenshot);
  }

  return formData;
}

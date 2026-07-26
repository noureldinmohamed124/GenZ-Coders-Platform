import apiClient from "@/services/http/apiClient";
import { ApiEndpoints } from "@/constants/apiEndpoints";
import type { ApiResponse } from "@/types/common";
import type { AcademyProgram, Course } from "@/features/registration/types/registration.types";

interface AcademyProgramsResponse {
  academyPrograms: AcademyProgram[];
}

interface CoursesResponse {
  courses: Course[];
}

export async function getAcademyPrograms(): Promise<AcademyProgram[]> {
  const { data } = await apiClient.get<ApiResponse<AcademyProgramsResponse>>(
    ApiEndpoints.AcademyPrograms
  );
  return data.data.academyPrograms;
}

export async function getCoursesByProgram(programId: number): Promise<Course[]> {
  const { data } = await apiClient.get<ApiResponse<CoursesResponse>>(
    `${ApiEndpoints.AcademyPrograms}/${programId}/courses`
  );
  return data.data.courses;
}

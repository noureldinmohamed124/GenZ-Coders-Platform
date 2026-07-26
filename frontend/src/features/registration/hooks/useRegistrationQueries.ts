import { useMutation, useQuery } from "@tanstack/react-query";

import { QueryKeys } from "@/constants/queryKeys";
import {
  getAcademyPrograms,
  getCoursesByProgram,
} from "@/services/programs/programsService";
import { createEnrollmentApplication } from "../services/enrollmentService";
import type { RegistrationFormData } from "../types/registration.types";

export function useAcademyPrograms() {
  return useQuery({
    queryKey: QueryKeys.Programs,
    queryFn: getAcademyPrograms,
  });
}

export function useCoursesByProgram(programId: number) {
  return useQuery({
    queryKey: QueryKeys.Courses(programId),
    queryFn: () => getCoursesByProgram(programId),
    enabled: programId > 0,
  });
}

export function useCreateEnrollmentApplication() {
  return useMutation({
    mutationFn: (data: RegistrationFormData) => createEnrollmentApplication(data),
  });
}

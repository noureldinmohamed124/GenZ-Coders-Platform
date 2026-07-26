import apiClient from "@/services/http/apiClient";
import { ApiEndpoints } from "@/constants/apiEndpoints";
import type { ApiResponse } from "@/types/common";
import type {
  CreateEnrollmentApplicationResponse,
  RegistrationFormData,
} from "../types/registration.types";
import { buildEnrollmentFormData } from "../utils/buildEnrollmentFormData";

export async function createEnrollmentApplication(
  formData: RegistrationFormData
): Promise<CreateEnrollmentApplicationResponse> {
  const payload = buildEnrollmentFormData(formData);

  const { data } = await apiClient.post<ApiResponse<CreateEnrollmentApplicationResponse>>(
    ApiEndpoints.EnrollmentApplications,
    payload,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return data.data;
}


import { apiRequest } from "./api-client";

import type { DoctorProfile } from "./doctor.service";

export type AdminDoctorStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "suspended";

interface DoctorApplicationResponse {
  success: boolean;
  message: string;

  data: {
    profiles: DoctorProfile[];

    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  };
}

interface ReviewResponse {
  success: boolean;
  message: string;

  data: {
    profile: DoctorProfile;
  };
}

// ========================================
// Get Doctor Applications
// ========================================

export async function getDoctorApplications(
  status: AdminDoctorStatus,
  page = 1,
  limit = 10
) {
  return apiRequest<DoctorApplicationResponse>(
    `/api/admin/doctors?status=${status}&page=${page}&limit=${limit}`
  );
}

// ========================================
// Review Doctor Application
// ========================================

export async function reviewDoctorApplication(
  profileId: string,
  status: "approved" | "rejected" | "suspended",
  reason?: string
) {
  return apiRequest<ReviewResponse>(
    `/api/admin/doctors/${profileId}/verification`,
    {
      method: "PATCH",

      body: JSON.stringify({
        status,
        ...(reason ? { reason } : {}),
      }),
    }
  );
}

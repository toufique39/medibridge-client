
import {
  apiRequest,
  publicApiRequest,
} from "./api-client";

// ========================================
// Types
// ========================================

export interface DepartmentOption {
  _id: string;
  name: string;
  slug: string;
  description: string;
}

export interface ClinicOption {
  _id: string;
  name: string;
  slug: string;
  address: {
    city: string;
    country: string;
  };
}

export interface DoctorQualificationInput {
  degree: string;
  institution: string;
  passingYear?: number;
}

export interface DoctorProfileInput {
  professionalTitle: string;
  bio: string;
  licenseNumber: string;
  licenseIssuingAuthority: string;
  licenseDocumentUrls: string[];
  specialtyIds: string[];
  qualifications: DoctorQualificationInput[];
  experienceYears: number;
  languages: string[];
  clinicIds: string[];
}

export interface DoctorProfile {
  _id: string;
  userId: string;
  doctorName?: string;
  doctorEmail?: string;

  professionalTitle: string;
  bio: string;

  licenseNumber: string;
  licenseIssuingAuthority: string;
  licenseDocumentUrls: string[];

  specialtyIds: string[];
  clinicIds: string[];

  qualifications: DoctorQualificationInput[];

  experienceYears: number;
  languages: string[];

  verificationStatus:
    | "pending"
    | "approved"
    | "rejected"
    | "suspended";

  rejectionReason?: string;
  suspensionReason?: string;

  createdAt: string;
  updatedAt: string;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

// ========================================
// Get Public Catalog Data
// ========================================

export async function getDepartments() {
  return publicApiRequest<
    ApiResponse<{ departments: DepartmentOption[] }>
  >("/api/departments");
}

export async function getClinics() {
  return publicApiRequest<
    ApiResponse<{ clinics: ClinicOption[] }>
  >("/api/clinics");
}

// ========================================
// Doctor Profile APIs
// ========================================

export async function submitDoctorProfile(
  input: DoctorProfileInput
) {
  return apiRequest<
    ApiResponse<{ profile: DoctorProfile }>
  >("/api/doctors/profile", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function getMyDoctorProfile() {
  return apiRequest<
    ApiResponse<{ profile: DoctorProfile }>
  >("/api/doctors/profile/me");
}

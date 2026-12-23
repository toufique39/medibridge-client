
export interface PublicDepartment {
  _id: string;
  name: string;
  slug: string;
  description: string;
  icon?: string;
  sortOrder: number;
}

export interface PublicDoctor {
  id: string;
  doctorName: string;
  professionalTitle: string;
  bio: string;

  experienceYears: number;
  ratingAverage: number;
  reviewCount: number;

  isAcceptingPatients: boolean;

  departments: {
    name: string;
    slug: string;
  }[];

  clinics: {
    name: string;
    city: string;
  }[];

  minimumAvailableFeeMinor: number | null;
  currency: "BDT";

  nextAvailableAt: string | Date | null;
}

export interface DoctorSearchResponse {
  success: boolean;
  message: string;

  data: {
    doctors: PublicDoctor[];

    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  };
}

export interface DoctorSearchParams {
  keyword?: string;
  department?: string;
  city?: string;

  minFee?: number;
  maxFee?: number;

  sort?: string;
  page?: number;
  limit?: number;
}

export interface PublicPlatformStats {
  verifiedSpecialists: number;
  activeClinics: number;
  completedConsultations: number;
}

export interface PublicTestimonial {
  id: string;
  rating: number;
  comment: string;
  createdAt: string;
}


export interface PublicClinic {
  id: string;
  name: string;
  description: string;
  city: string;
}
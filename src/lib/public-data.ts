import type {
  DoctorSearchParams,
  DoctorSearchResponse,
  PublicPlatformStats,
} from "@/types/public";

const API_URL = process.env.NEXT_PUBLIC_API_URL;




export async function searchPublicDoctors(
  filters: DoctorSearchParams
): Promise<DoctorSearchResponse> {
  const params = new URLSearchParams();

  if (filters.keyword) {
    params.set("keyword", filters.keyword);
  }

  if (filters.department) {
    params.set("department", filters.department);
  }

  if (filters.city) {
    params.set("city", filters.city);
  }

  if (filters.minFee !== undefined) {
    params.set("minFee", String(filters.minFee));
  }

  if (filters.maxFee !== undefined) {
    params.set("maxFee", String(filters.maxFee));
  }

  params.set("sort", filters.sort ?? "rating_desc");

  params.set("page", String(filters.page ?? 1));

  params.set("limit", String(filters.limit ?? 9));

  const response = await fetch(
    `${API_URL}/api/doctors/search?${params.toString()}`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error(
      `Doctor search failed: ${response.status}`
    );
  }

  const result: DoctorSearchResponse =
    await response.json();

  if (!result.success) {
    throw new Error(result.message);
  }

  return result;
}

// ========================================
// Fetch One Public Doctor
// ========================================

export async function getPublicDoctor(
  doctorId: string
) {
  const response = await fetch(
    `${API_URL}/api/doctors/${encodeURIComponent(doctorId)}`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    if (response.status === 404) {
      return null;
    }

    throw new Error(
      `Doctor profile request failed: ${response.status}`
    );
  }

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.message);
  }

  return result.data.doctor;
}


export async function getPublicDepartments() {
    const response = await fetch(
        `${API_URL}/api/departments`,
        {
            cache: "no-store",
        }
    );

    if (!response.ok) {
        throw new Error(
            `Department fetch failed: ${response.status}`
        );
    }

    const result = await response.json();

    if (!result.success) {
        throw new Error(result.message);
    }

    return result.data.departments;
}


export async function getPublicPlatformStats(): Promise<PublicPlatformStats | null> {
  try {
    const response = await fetch(`${API_URL}/api/public/stats`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch platform statistics");
    }

    const result = await response.json();

    return result.data as PublicPlatformStats;
  } catch (error) {
    console.error("Platform statistics error:", error);
    return null;
  }
}

import DoctorDirectory from "@/components/doctors/doctor-directory";

import {
  getPublicDepartments,
  searchPublicDoctors,
} from "@/lib/public-data";

import type {
  DoctorSearchParams,
} from "@/types/public";

// ========================================
// Helpers
// ========================================

function getSingleValue(
  value: string | string[] | undefined
): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function getValidNumber(
  value: string | undefined
): number | undefined {
  if (!value || value.trim() === "") {
    return undefined;
  }

  const parsed = Number(value);

  if (!Number.isFinite(parsed) || parsed < 0) {
    return undefined;
  }

  return parsed;
}

// ========================================
// Doctors Page
// ========================================

interface DoctorsPageProps {
  searchParams: Promise<{
    keyword?: string | string[];
    department?: string | string[];
    city?: string | string[];
    minFee?: string | string[];
    maxFee?: string | string[];
    sort?: string | string[];
    page?: string | string[];
  }>;
}

export default async function DoctorsPage({
  searchParams,
}: DoctorsPageProps) {
  const query = await searchParams;

  const rawPage = Number(
    getSingleValue(query.page) ?? 1
  );

  const page =
    Number.isInteger(rawPage) &&
    rawPage > 0 &&
    rawPage <= 100000
      ? rawPage
      : 1;

  const rawSort = getSingleValue(query.sort);

  const allowedSorts = [
    "rating_desc",
    "experience_desc",
    "newest",
  ] as const;

  const sort =
    rawSort &&
    allowedSorts.includes(
      rawSort as (typeof allowedSorts)[number]
    )
      ? rawSort
      : "rating_desc";

  const filters: DoctorSearchParams = {
    keyword: getSingleValue(query.keyword),
    department: getSingleValue(query.department),
    city: getSingleValue(query.city),

    minFee: getValidNumber(
      getSingleValue(query.minFee)
    ),

    maxFee: getValidNumber(
      getSingleValue(query.maxFee)
    ),

    sort,
    page,
    limit: 9,
  };

  const [departments, doctorResult] =
    await Promise.all([
      getPublicDepartments(),
      searchPublicDoctors(filters),
    ]);

  return (
    <DoctorDirectory
      doctors={doctorResult.data.doctors}
      departments={departments}
      filters={filters}
      pagination={doctorResult.data.pagination}
    />
  );
}

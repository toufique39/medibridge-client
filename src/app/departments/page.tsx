import { connection } from "next/server";
import { DepartmentsSection } from "@/components/home/departments-section";
import { PartnerClinicsSection } from "@/components/about/partner-clinics";
import {
  getPublicClinics,
  getPublicDepartments,
} from "@/lib/public-data";

export default async function DepartmentsPage() {
  await connection();

  const [departments, clinics] = await Promise.all([
    getPublicDepartments(),
    getPublicClinics(),
  ]);

  return (
    <main>
      <DepartmentsSection departments={departments} />
      <PartnerClinicsSection clinics={clinics} />
    </main>
  );
}
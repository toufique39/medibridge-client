
import Link from "next/link";

import SlotPicker from "./slot-picker";
import RoleGuard from "@/components/auth/role-guard";

interface BookingPageProps {
  searchParams: Promise<{
    doctorId?: string;
  }>;
}

export default async function BookingPage({
  searchParams,
}: BookingPageProps) {
  const { doctorId } = await searchParams;

  return (
    <RoleGuard requiredRole="patient">
      <main className="flex min-h-[70vh] items-center justify-center bg-slate-50 px-5 py-16">

        <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">

          <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
            <span className="text-2xl font-bold">MB</span>
          </div>

          <h1 className="mt-6 text-2xl font-bold text-slate-900">
            Appointment Booking
          </h1>

          {doctorId && <SlotPicker doctorId={doctorId} />}

          <Link
            href={doctorId ? `/doctors/${doctorId}` : "/doctors"}
            className="mt-6 inline-flex h-11 items-center rounded-xl bg-teal-600 px-6 text-sm font-semibold text-white hover:bg-teal-700"
          >
            Back to Doctor Profile
          </Link>

        </div>

      </main>
    </RoleGuard>
  );
}

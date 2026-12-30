"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { apiRequest } from "@/lib/api-client";

type Data = { revenueMinor: number; paidAppointments: number; users: number; top: { _id: string | null; count: number }[]; transactions: { _id: string; bookingReference: string; amountMinor: number; currency: string; status: string }[] };

export default function AdminOverview() {
  const [d, setD] = useState<Data>();
  useEffect(() => { apiRequest<Data>("/api/admin-overview").then(setD).catch(e => { toast.error(e.message); }); }, []);
  if (!d) return null;
  return (
    <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="font-semibold text-slate-900">Revenue: BDT {d.revenueMinor / 100} · Paid appointments: {d.paidAppointments}</h2>
      <p className="mt-2 text-sm">Total users: {d.users} · Top specialties: {d.top.map(t => `${t._id ?? "Other"} (${t.count})`).join(", ")}</p>
      <div className="mt-4 overflow-x-auto"><table className="w-full text-left text-sm"><tbody>
        {d.transactions.map(t => <tr key={t._id} className="border-t"><td className="py-2">{t.bookingReference}</td><td>{t.currency} {t.amountMinor / 100}</td><td>{t.status}</td></tr>)}
      </tbody></table></div>
    </div>
  );
}

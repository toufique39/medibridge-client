"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { apiRequest } from "@/lib/api-client";

type Row = { month: string; appointments: number; revenueMinor: number; rating: number | null };

export default function OperatorStats() {
  const [rows, setRows] = useState<Row[]>([]);
  useEffect(() => { apiRequest<{ data: Row[] }>("/api/analytics/operator").then(r => setRows(r.data)).catch(e => { toast.error(e.message); }); }, []);
  return (
    <div className="mt-8 grid gap-4 sm:grid-cols-3">
      {!rows.length && <p className="text-sm text-slate-500">No paid consultations yet.</p>}
      {rows.map(r => <div key={r.month} className="rounded-2xl border border-slate-200 bg-white p-5 text-sm"><p className="font-semibold">{r.month}</p><p>{r.appointments} appointments</p><p>BDT {r.revenueMinor / 100}</p><p>Rating: {r.rating?.toFixed(1) ?? "N/A"}</p></div>)}
    </div>
  );
}

"use client";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { apiRequest } from "@/lib/api-client";

type Item = { _id: string; bookingReference: string; startAt: string; status: string; symptomSummary?: string };

export default function OperatorAppointmentsPage() {
  const [items, setItems] = useState<Item[]>([]);
  const load = useCallback(() => apiRequest<{ data: Item[] }>("/api/operator/queue").then(r => setItems(r.data)).catch(e => { toast.error(e.message); }), []);
  useEffect(() => { void load(); }, [load]);
  const move = (id: string, status: string) => apiRequest(`/api/operator/queue/${id}`, { method: "PATCH", body: JSON.stringify({ status }) }).then(load).catch(e => { toast.error(e.message); });
  const prescribe = (id: string, form: HTMLFormElement) => apiRequest(`/api/operator/queue/${id}/prescription`, { method: "POST", body: JSON.stringify({ notes: new FormData(form).get("notes"), attachmentUrl: new FormData(form).get("attachmentUrl") }) }).then(() => { toast.success("Prescription saved."); form.reset(); }).catch(e => { toast.error(e.message); });
  return (
    <main className="min-h-screen bg-slate-50 p-8">
      <div className="mx-auto max-w-5xl rounded-2xl border bg-white p-8">
        <h1 className="text-2xl font-bold text-slate-900">Patient Schedule Queue</h1>
        {!items.length && <p className="mt-3 text-slate-500">No paid consultations yet.</p>}
        {items.map(a => (
          <div key={a._id} className="mt-4 flex flex-wrap justify-between gap-3 rounded-xl border p-4 text-sm">
            <div><p className="font-semibold">{a.bookingReference} · {new Date(a.startAt).toLocaleString()}</p><p className="text-slate-500">{a.symptomSummary || "No symptoms noted"} · {a.status}</p></div>
            <button onClick={() => apiRequest<{ data: Item[] }>(`/api/operator/queue/${a._id}/history`).then(r => toast.info(r.data.map(h => `${new Date(h.startAt).toLocaleDateString()}: ${h.symptomSummary || "No symptoms"}`).join(" | ") || "No earlier visits.")).catch(e => { toast.error(e.message); })} className="rounded-xl border px-4 py-2">History</button>
            {(a.status === "confirmed" || a.status === "in_progress") && <button onClick={() => move(a._id, a.status === "confirmed" ? "in_progress" : "completed")} className="rounded-xl bg-teal-600 px-4 py-2 font-semibold text-white">{a.status === "confirmed" ? "Start" : "Complete"}</button>}
            {(a.status === "in_progress" || a.status === "completed") && <form className="w-full" onSubmit={e => { e.preventDefault(); void prescribe(a._id, e.currentTarget); }}><textarea name="notes" required placeholder="Prescription and consultation notes" className="w-full rounded-xl border p-3" /><input name="attachmentUrl" type="url" placeholder="Attachment link (https, optional)" className="mt-2 w-full rounded-xl border p-3" /><button className="mt-2 rounded-xl bg-teal-600 px-4 py-2 font-semibold text-white">Save prescription</button></form>}
          </div>
        ))}
      </div>
    </main>
  );
}

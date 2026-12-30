"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { apiRequest, publicApiRequest } from "@/lib/api-client";

type Slot = { _id: string; startAt: string; mode: string; feeAmountMinor: number; currency: string };

export default function SlotPicker({ doctorId }: { doctorId: string }) {
  const [slots, setSlots] = useState<Slot[]>();
  const [symptoms, setSymptoms] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => { publicApiRequest<{ data: Slot[] }>(`/api/booking/slots/${doctorId}`).then(r => setSlots(r.data)).catch(e => { setSlots([]); toast.error(e.message); }); }, [doctorId]);
  async function book(slotId: string) {
    setBusy(true);
    try {
      const r = await apiRequest<{ url: string }>("/api/booking", { method: "POST", body: JSON.stringify({ slotId, symptoms }) });
      window.location.href = r.url;
    } catch (e) { toast.error((e as Error).message); setBusy(false); }
  }
  return (
    <div className="mt-4 space-y-3 text-left">
      <textarea value={symptoms} onChange={e => setSymptoms(e.target.value)} placeholder="Describe your symptoms" className="w-full rounded-xl border border-slate-200 p-3 text-sm" />
      {!slots ? <p className="text-sm text-slate-500">Loading slots...</p> : !slots.length ? <p className="text-sm text-slate-500">No open slots right now.</p> : slots.map(s => (
        <button key={s._id} disabled={busy} onClick={() => book(s._id)} className="flex w-full justify-between rounded-xl border border-slate-200 p-3 text-sm hover:border-teal-600 disabled:opacity-50">
          <span>{new Date(s.startAt).toLocaleString()} · {s.mode === "online" ? "Online" : "In-Person"}</span>
          <span className="font-semibold text-teal-700">{s.currency} {s.feeAmountMinor / 100}</span>
        </button>
      ))}
    </div>
  );
}

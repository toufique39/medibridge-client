"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { apiRequest } from "@/lib/api-client";
import ReviewForm from "./review";

type Rx = { _id: string; issuedAt: string; consultationNotes?: string; attachmentUrls?: string[] };

export default function PrescriptionsPage() {
  const [items, setItems] = useState<Rx[]>([]);

  useEffect(() => {
    apiRequest<{ data: Rx[] }>("/api/my-prescriptions")
      .then((r) => setItems(r.data))
      .catch((e) => { toast.error(e.message); });
  }, []);

  return (
    <main className="min-h-screen bg-slate-50 p-8">
      <div className="mx-auto max-w-5xl rounded-2xl border bg-white p-8">
        <h1 className="text-2xl font-bold text-slate-900">My Prescriptions</h1>
        {!items.length && <p className="mt-3 text-slate-500">No prescriptions yet.</p>}
        {items.map((p) => (
          <div key={p._id} className="mt-4 rounded-xl border p-4 text-sm">
            <p className="font-semibold">{new Date(p.issuedAt).toLocaleDateString()}</p>
            <p className="whitespace-pre-wrap">{p.consultationNotes}</p>
            {p.attachmentUrls?.map((u) => (
              <a key={u} href={u} target="_blank" rel="noreferrer" className="text-teal-700 underline">
                Download attachment
              </a>
            ))}
          </div>
        ))}
        <ReviewForm />
      </div>
    </main>
  );
}
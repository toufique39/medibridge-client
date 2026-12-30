"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { apiRequest } from "@/lib/api-client";

type Visit = { id: string; status: string; bookingReference?: string };

export default function ReviewForm() {
  const [visits, setVisits] = useState<Visit[]>([]);

  useEffect(() => {
    apiRequest<{ data: { items?: Visit[] } }>("/api/appointments/me?status=completed&limit=30")
      .then((r) => setVisits((r.data.items ?? []).filter((v) => v.status === "completed")))
      .catch((e) => { toast.error(e.message); });
  }, []);

  function submit(id: string, form: HTMLFormElement) {
    apiRequest(`/api/review/${id}`, {
      method: "POST",
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    })
      .then(() => { toast.success("Review saved."); })
      .catch((e) => { toast.error(e.message); });
  }

  return (
    <>
      {visits.map((v) => (
        <form
          key={v.id}
          className="mt-4 flex flex-wrap gap-2 rounded-xl border p-4 text-sm"
          onSubmit={(e) => { e.preventDefault(); submit(v.id, e.currentTarget); }}
        >
          <span className="w-full font-semibold">Rate your visit {v.bookingReference}</span>
          <select name="rating" aria-label="Rating" defaultValue="5" className="rounded-xl border p-2">
            {[5, 4, 3, 2, 1].map((n) => (
              <option key={n} value={n}>{n} ★</option>
            ))}
          </select>
          <input name="comment" placeholder="Comment" className="flex-1 rounded-xl border p-2" />
          <button className="rounded-xl bg-teal-600 px-4 font-semibold text-white">Submit</button>
        </form>
      ))}
    </>
  );
}
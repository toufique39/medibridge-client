"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { apiRequest } from "@/lib/api-client";

export default function SavedPage() {
  const [items, setItems] = useState<{ id: string; title: string }[]>([]);
  useEffect(() => { apiRequest<{ data: { id: string; title: string }[] }>("/api/wishlist").then(r => setItems(r.data)).catch(e => { toast.error(e.message); }); }, []);
  return (
    <main className="min-h-screen bg-slate-50 p-8">
      <div className="mx-auto max-w-5xl rounded-2xl border bg-white p-8">
        <h1 className="text-2xl font-bold text-slate-900">Saved Specialists</h1>
        {!items.length && <p className="mt-3 text-slate-500">No saved specialists yet.</p>}
        {items.map(d => <Link key={d.id} href={`/doctors/${d.id}`} className="mt-3 block rounded-xl border p-4">{d.title}</Link>)}
      </div>
    </main>
  );
}

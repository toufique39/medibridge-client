"use client";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { apiRequest } from "@/lib/api-client";

type Department = { _id: string; name: string; description: string; isActive: boolean };

export default function AdminDepartments() {
  const [items, setItems] = useState<Department[]>([]);
  const load = useCallback(() => apiRequest<{ data: Department[] }>("/api/admin-departments").then(r => setItems(r.data)).catch(e => { toast.error(e.message); }), []);
  useEffect(() => { void load(); }, [load]);
  const save = (path: string, method: string, body: object) => apiRequest(`/api/admin-departments${path}`, { method, body: JSON.stringify(body) }).then(() => { toast.success("Saved."); return load(); }).catch(e => { toast.error(e.message); });
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 text-sm shadow-sm">
      <h2 className="font-semibold text-slate-900">Departments</h2>
      <form className="mt-4 flex flex-wrap gap-2" onSubmit={e => { e.preventDefault(); const f = e.currentTarget; void save("", "POST", Object.fromEntries(new FormData(f))).then(() => f.reset()); }}>
        <input name="name" required placeholder="Name" className="rounded-xl border p-2" />
        <input name="description" required placeholder="Description" className="flex-1 rounded-xl border p-2" />
        <button className="rounded-xl bg-teal-600 px-4 font-semibold text-white">Add</button>
      </form>
      {items.map(d => (
        <div key={d._id} className="mt-3 flex flex-wrap items-center gap-2 border-t pt-3">
          <span className="w-40 font-medium">{d.name}</span>
          <input aria-label={`Description of ${d.name}`} defaultValue={d.description} onBlur={e => { if (e.target.value !== d.description) void save(`/${d._id}`, "PATCH", { description: e.target.value }); }} className="flex-1 rounded-xl border p-2" />
          <button onClick={() => void save(`/${d._id}`, "PATCH", { isActive: !d.isActive })} className="rounded-xl border px-3 py-2">{d.isActive ? "Deactivate" : "Activate"}</button>
        </div>
      ))}
    </section>
  );
}

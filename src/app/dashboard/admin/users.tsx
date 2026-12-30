"use client";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { apiRequest } from "@/lib/api-client";

type User = { _id: string; name: string; email: string; role: string };

export default function AdminUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const load = useCallback(() => apiRequest<{ data: User[] }>("/api/admin-users").then(r => setUsers(r.data)).catch(e => { toast.error(e.message); }), []);
  useEffect(() => { void load(); }, [load]);
  const change = (id: string, role: string) => apiRequest(`/api/admin-users/${id}`, { method: "PATCH", body: JSON.stringify({ role }) }).then(() => { toast.success("Role updated."); return load(); }).catch(e => { toast.error(e.message); });
  return (
    <section id="users" className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="font-semibold text-slate-900">Users ({users.length})</h2>
      <div className="mt-4 overflow-x-auto"><table className="w-full text-left text-sm"><tbody>
        {users.map(u => <tr key={u._id} className="border-t"><td className="py-2">{u.name}</td><td>{u.email}</td><td><select aria-label={`Role of ${u.name}`} value={u.role} onChange={e => void change(u._id, e.target.value)} className="rounded-lg border p-1"><option value="patient">patient</option><option value="operator">operator</option><option value="admin">admin</option></select></td></tr>)}
      </tbody></table></div>
    </section>
  );
}

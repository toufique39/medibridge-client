"use client";
import { toast } from "sonner";
import { apiRequest } from "@/lib/api-client";

export default function SaveButton({ doctorId }: { doctorId: string }) {
  const toggle = () => apiRequest<{ saved: boolean }>(`/api/wishlist/${doctorId}`, { method: "POST" }).then(r => { toast.success(r.saved ? "Specialist saved." : "Removed from saved."); }).catch(e => { toast.error(e.message); });
  return <button onClick={toggle} className="fixed bottom-20 right-5 z-40 rounded-xl border border-teal-600 bg-white px-4 py-2 text-sm font-semibold text-teal-700 shadow">Save / Unsave</button>;
}

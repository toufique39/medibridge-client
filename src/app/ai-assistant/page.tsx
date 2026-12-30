"use client";
import { useState } from "react";
import { toast } from "sonner";
import RoleGuard from "@/components/auth/role-guard";
import { apiRequest } from "@/lib/api-client";

export default function AiAssistantPage() {
  const [text, setText] = useState("");
  const [chat, setChat] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  async function send() {
    if (!text.trim()) return;
    setBusy(true);
    try {
      const r = await apiRequest<{ reply: string }>("/api/ai/chat", { method: "POST", body: JSON.stringify({ message: text }) });
      setChat(c => [...c, text, r.reply]); setText("");
    } catch (e) { toast.error((e as Error).message); }
    setBusy(false);
  }
  return (
    <RoleGuard requiredRole="patient">
      <main className="min-h-[70vh] bg-slate-50 px-5 py-12">
        <div className="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h1 className="text-2xl font-bold text-slate-900">AI Health Assistant</h1>
          <p className="mt-2 text-sm text-slate-500">This does not replace professional medical advice.</p>
          {chat.map((m, i) => <p key={i} className={`mt-3 whitespace-pre-wrap rounded-xl p-3 text-sm ${i % 2 ? "bg-slate-50" : "bg-teal-50"}`}>{m}</p>)}
          <textarea value={text} onChange={e => setText(e.target.value)} placeholder="Describe your symptoms" className="mt-4 w-full rounded-xl border border-slate-200 p-3 text-sm" />
          <button onClick={send} disabled={busy} className="mt-3 h-11 rounded-xl bg-teal-600 px-6 text-sm font-semibold text-white disabled:opacity-50">{busy ? "Thinking..." : "Send"}</button>
        </div>
      </main>
    </RoleGuard>
  );
}

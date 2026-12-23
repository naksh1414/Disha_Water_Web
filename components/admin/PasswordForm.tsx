"use client";
import { useState } from "react";
import { toast } from "sonner";
import PasswordInput from "./PasswordInput";
import { Panel } from "./ui";
import Button from "@/components/Button";

export default function PasswordForm() {
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    if (f.get("next") !== f.get("again")) { toast.error("The new passwords do not match."); return setMsg({ ok: false, text: "The new passwords do not match." }); }
    setBusy(true);
    const res = await fetch("/api/admin/password", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ current: f.get("current"), next: f.get("next") }) });
    const json = (await res.json().catch(() => ({}))) as { error?: string };
    const text = res.ok ? "Password changed." : json.error ?? "Could not change the password.";
    setMsg({ ok: res.ok, text });
    if (res.ok) toast.success(text); else toast.error(text);
    if (res.ok) form.reset();
    setBusy(false);
  }

  return (
    <form onSubmit={submit} className="max-w-md">
      <Panel className="space-y-5">
        {[["current", "Current password", "current-password"], ["next", "New password", "new-password"], ["again", "New password again", "new-password"]].map(([n, l, a]) => (
          <div key={n}><label htmlFor={n} className="mb-2 block text-sm font-semibold">{l}</label><PasswordInput id={n} name={n} autoComplete={a} /></div>
        ))}
        <p className="text-sm text-slate-500">At least 10 characters.</p>
        {msg && <p role={msg.ok ? "status" : "alert"} className={`rounded-md px-4 py-3 text-sm ${msg.ok ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>{msg.text}</p>}
        <Button type="submit" size="lg" disabled={busy}>{busy ? "Saving..." : "Change password"}</Button>
      </Panel>
    </form>
  );
}

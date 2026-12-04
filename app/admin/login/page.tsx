"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Droplets } from "lucide-react";
import Button from "@/components/Button";
import PasswordInput from "@/components/admin/PasswordInput";

export default function Login() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const f = new FormData(e.currentTarget);
    const res = await fetch("/api/admin/login", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: f.get("email"), password: f.get("password") }) });
    if (res.ok) {
      router.push("/admin");
      router.refresh();
      return;
    }
    setError(((await res.json().catch(() => null)) as { error?: string } | null)?.error ?? "Could not sign in.");
    setBusy(false);
  }

  const input = "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20";
  return (
    <main className="grid min-h-dvh place-items-center px-5 py-12">
      <form onSubmit={submit} className="w-full max-w-sm rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
        <span className="grid size-11 place-items-center rounded-xl bg-brand-600 text-white"><Droplets className="size-5" aria-hidden /></span>
        <h1 className="mt-5 text-2xl font-extrabold tracking-tight">Admin sign in</h1>
        <p className="mt-1 text-sm text-slate-600">Disha Water Treatments</p>
        <label className="mt-6 block text-sm font-medium" htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="username" required className={`${input} mt-1.5`} />
        <label className="mt-4 block text-sm font-medium" htmlFor="password">Password</label>
        <div className="mt-1.5"><PasswordInput id="password" name="password" autoComplete="current-password" /></div>
        {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
        <Button type="submit" disabled={busy} className="mt-6 w-full" size="lg">{busy ? "Signing in..." : "Sign in"}</Button>
      </form>
    </main>
  );
}

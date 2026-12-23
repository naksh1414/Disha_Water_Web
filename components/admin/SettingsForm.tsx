"use client";
import { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import ImageUpload from "./ImageUpload";
import ListEditor from "./ListEditor";
import { inputCls, Panel } from "./ui";
import Button from "@/components/Button";
import type { SettingsInput } from "@/lib/content/schemas";

type Stats = SettingsInput["homeStats"];

function StatsEditor({ title, text, value, onChange }: { title: string; text: string; value: Stats; onChange: (v: Stats) => void }) {
  return (
    <Panel>
      <h2 className="text-xl font-bold">{title}</h2>
      <p className="mt-1 text-sm text-slate-500">{text}</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {value.map((s, i) => (
          <div key={i} className="grid grid-cols-[7rem_1fr] gap-2">
            <input aria-label={`Number ${i + 1}`} value={s.number} maxLength={20} onChange={(e) => onChange(value.map((x, j) => (j === i ? { ...x, number: e.target.value } : x)))} className={`${inputCls} font-bold`} />
            <input aria-label={`Label ${i + 1}`} value={s.label} maxLength={150} onChange={(e) => onChange(value.map((x, j) => (j === i ? { ...x, label: e.target.value } : x)))} className={inputCls} />
          </div>
        ))}
      </div>
    </Panel>
  );
}

export default function SettingsForm({ initial }: { initial: SettingsInput }) {
  const router = useRouter();
  const [v, setV] = useState(initial);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);
  const set = <K extends keyof SettingsInput>(k: K, val: SettingsInput[K]) => { setV((s) => ({ ...s, [k]: val })); setSaved(false); };

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const res = await fetch("/api/admin/settings", { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...v, phones: v.phones.filter(Boolean), hours: v.hours.filter(Boolean) }) });
    if (res.ok) { setSaved(true); toast.success("Settings saved."); router.refresh(); }
    else {
      const msg = ((await res.json().catch(() => null)) as { error?: string } | null)?.error ?? "Something went wrong.";
      setError(msg);
      toast.error(msg);
    }
    setBusy(false);
  }

  return (
    <form onSubmit={save} className="space-y-6">
      <StatsEditor title="Home page numbers" text="The four figures under the hero on the home page." value={v.homeStats} onChange={(x) => set("homeStats", x)} />
      <StatsEditor title="Previous Works numbers" text="The four figures at the top of the Previous Works page." value={v.worksStats} onChange={(x) => set("worksStats", x)} />
      <Panel className="space-y-6">
        <h2 className="text-xl font-bold">Contact details</h2>
        <div><p className="mb-2 text-sm font-semibold">Phone numbers</p><ListEditor value={v.phones} onChange={(x) => set("phones", x)} placeholder="Phone" addLabel="Add number" /></div>
        <div><label htmlFor="email" className="mb-2 block text-sm font-semibold">Email</label><input id="email" type="email" value={v.email} maxLength={150} onChange={(e) => set("email", e.target.value)} className={inputCls} /></div>
        <div><label htmlFor="address" className="mb-2 block text-sm font-semibold">Address</label><input id="address" value={v.address} maxLength={150} onChange={(e) => set("address", e.target.value)} className={inputCls} /></div>
        <div><label htmlFor="map" className="mb-2 block text-sm font-semibold">Office location (Google Maps link)</label><p className="mb-2 text-sm text-slate-500">Open your office in Google Maps, copy the link from the address bar or Share, and paste it here. It becomes the "Get directions" button on the Contact page.</p><input id="map" type="url" placeholder="https://www.google.com/maps/..." value={v.mapLink} maxLength={600} onChange={(e) => set("mapLink", e.target.value)} className={inputCls} /></div>
        <div><p className="mb-2 text-sm font-semibold">Business hours</p><ListEditor value={v.hours} onChange={(x) => set("hours", x)} placeholder="Hours" addLabel="Add line" /></div>
      </Panel>
      <Panel className="space-y-6">
        <h2 className="text-xl font-bold">Founder&apos;s note</h2>
        <p className="-mt-3 text-sm text-slate-500">Shown at the top of the About page. Leave a blank line between paragraphs.</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label htmlFor="fn" className="mb-2 block text-sm font-semibold">Name</label><input id="fn" value={v.founderName} maxLength={100} onChange={(e) => set("founderName", e.target.value)} className={inputCls} /></div>
          <div><label htmlFor="fr" className="mb-2 block text-sm font-semibold">Role</label><input id="fr" value={v.founderRole} maxLength={100} onChange={(e) => set("founderRole", e.target.value)} className={inputCls} /></div>
        </div>
        <div><p className="mb-2 text-sm font-semibold">Photo</p><ImageUpload value={v.founderPhoto} onChange={(x) => set("founderPhoto", x)} /></div>
        <div><label htmlFor="fnote" className="mb-2 block text-sm font-semibold">Note</label><textarea id="fnote" rows={10} value={v.founderNote} maxLength={4000} onChange={(e) => set("founderNote", e.target.value)} className={inputCls} /></div>
      </Panel>
      <Panel className="space-y-6">
        <h2 className="text-xl font-bold">YouTube</h2>
        <div><label htmlFor="yt" className="mb-2 block text-sm font-semibold">Channel link</label><p className="mb-2 text-sm text-slate-500">Shown as a "Visit our YouTube channel" button next to the videos.</p><input id="yt" type="url" placeholder="https://www.youtube.com/@yourchannel" value={v.youtubeChannel} maxLength={200} onChange={(e) => set("youtubeChannel", e.target.value)} className={inputCls} /></div>
      </Panel>
      {error && <p role="alert" className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      <div className="flex items-center gap-4">
        <Button type="submit" size="lg" disabled={busy}>{busy ? "Saving..." : "Save changes"}</Button>
        {saved && <p role="status" className="text-sm font-medium text-green-700">Saved. The website is updated.</p>}
      </div>
    </form>
  );
}

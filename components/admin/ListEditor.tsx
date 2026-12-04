"use client";
import { Plus, X } from "lucide-react";
import { inputCls } from "./ui";

// Editable list of short strings (variants, features, phone numbers, opening hours).
export default function ListEditor({ value, onChange, placeholder, addLabel = "Add" }: { value: string[]; onChange: (v: string[]) => void; placeholder?: string; addLabel?: string }) {
  return (
    <div className="space-y-2">
      {value.map((v, i) => (
        <div key={i} className="flex gap-2">
          <input value={v} placeholder={placeholder} maxLength={100} onChange={(e) => onChange(value.map((x, j) => (j === i ? e.target.value : x)))} className={inputCls} aria-label={`${placeholder ?? "Item"} ${i + 1}`} />
          <button type="button" onClick={() => onChange(value.filter((_, j) => j !== i))} className="grid size-12 shrink-0 place-items-center rounded-xl border border-slate-300 text-slate-500 hover:border-red-400 hover:text-red-600" aria-label={`Remove ${placeholder ?? "item"} ${i + 1}`}><X className="size-4" /></button>
        </div>
      ))}
      <button type="button" onClick={() => onChange([...value, ""])} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-ink"><Plus className="size-4" aria-hidden />{addLabel}</button>
    </div>
  );
}

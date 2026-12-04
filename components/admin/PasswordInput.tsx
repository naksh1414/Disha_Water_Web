"use client";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { inputCls } from "./ui";

// Password field with a show/hide toggle.
export default function PasswordInput({ id, name, autoComplete, className = "" }: { id: string; name: string; autoComplete: string; className?: string }) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <input id={id} name={name} type={show ? "text" : "password"} autoComplete={autoComplete} required className={`${inputCls} pr-12 ${className}`} />
      <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"} aria-pressed={show}
        className="absolute inset-y-0 right-0 grid w-12 place-items-center rounded-r-xl text-slate-500 hover:text-brand-600">
        {show ? <EyeOff className="size-5" aria-hidden /> : <Eye className="size-5" aria-hidden />}
      </button>
    </div>
  );
}

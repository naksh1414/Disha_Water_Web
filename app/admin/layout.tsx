import type { Metadata } from "next";
import { Toaster } from "sonner";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

export default function AdminRoot({ children }: { children: React.ReactNode }) {
  return <div className="min-h-dvh bg-[#f6f8f7] text-ink">{children}<Toaster position="top-right" richColors closeButton /></div>;
}

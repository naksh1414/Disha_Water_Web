export type EnquiryData = { name: string; email: string; phone: string; company: string; service: string; message: string; source?: "contact" | "quote" | "home" };

export async function sendEnquiry(d: EnquiryData) {
  const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) });
  if (!res.ok) throw new Error(`Enquiry failed (${res.status})`);
}

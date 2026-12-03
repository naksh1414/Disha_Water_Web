import emailjs from "@emailjs/browser";

export type EnquiryData = { name: string; email: string; phone: string; company: string; service: string; message: string };

export async function sendEnquiry(d: EnquiryData) {
  const service = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const template = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
  const key = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
  if (!service || !template || !key) throw new Error("Email service not configured");
  return emailjs.send(service, template, {
    to_name: "Disha Water Treatments",
    from_name: d.name, from_email: d.email, phone: d.phone,
    company: d.company, service: d.service, message: d.message,
  }, key);
}

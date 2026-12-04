import { z } from "zod";

const t = (max: number) => z.string().trim().max(max).default("");

export const enquirySchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().max(150).email(),
  phone: t(40),
  company: t(150),
  service: t(100),
  message: z.string().trim().min(1).max(4000),
  source: z.enum(["contact", "quote", "home"]).default("contact"),
});
export type EnquiryInput = z.infer<typeof enquirySchema>;

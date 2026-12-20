import { z } from "zod";

const short = z.string().trim().min(1).max(150);
const text = z.string().trim().max(4000);
const optional = z.string().trim().max(150).default("");
const list = (max = 30) => z.array(z.string().trim().min(1).max(100)).max(max);
// Uploaded files live under /uploads or the Blob host; built-in photos live under /images.
const image = z.string().trim().max(500).refine((s) => s === "" || s.startsWith("/") || /^https:\/\//.test(s), "Image must be a path or https URL");

export const PROJECT_CATEGORIES = ["municipal", "industrial", "commercial", "residential", "educational", "corporate"] as const;

export const productSchema = z.object({
  category: short,
  description: text.min(1),
  image,
  items: list(),
  order: z.number().int().min(0).max(10000).default(0),
  published: z.boolean().default(true),
});

export const projectSchema = z.object({
  title: short,
  category: z.enum(PROJECT_CATEGORIES),
  status: z.enum(["Completed", "Ongoing"]),
  description: text.min(1),
  client: optional,
  location: optional,
  capacity: optional,
  features: list(12),
  image,
  order: z.number().int().min(0).max(10000).default(0),
  published: z.boolean().default(true),
});

export const testimonialSchema = z.object({
  name: short,
  role: optional,
  quote: text.min(1).max(600),
  order: z.number().int().min(0).max(10000).default(0),
  published: z.boolean().default(true),
});

export const certificateSchema = z.object({
  title: short,
  client: optional,
  detail: optional,
  file: z.string().trim().min(1).max(500).refine((s) => s.startsWith("/") || /^https:\/\//.test(s), "File must be a path or https URL"),
  image,
  order: z.number().int().min(0).max(10000).default(0),
  published: z.boolean().default(true),
});

const stat = z.object({ number: z.string().trim().min(1).max(20), label: short });

export const settingsSchema = z.object({
  homeStats: z.array(stat).length(4),
  worksStats: z.array(stat).length(4),
  phones: list(4).min(1),
  email: z.string().trim().email().max(150),
  address: short,
  hours: list(4),
});

export type ProductInput = z.infer<typeof productSchema>;
export type ProjectInput = z.infer<typeof projectSchema>;
export type TestimonialInput = z.infer<typeof testimonialSchema>;
export type CertificateInput = z.infer<typeof certificateSchema>;
export type SettingsInput = z.infer<typeof settingsSchema>;
export type WithId<T> = T & { id: string };
export type Product = WithId<ProductInput>;
export type Project = WithId<ProjectInput>;
export type Testimonial = WithId<TestimonialInput>;
export type Certificate = WithId<CertificateInput>;

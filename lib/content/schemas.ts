import { z } from "zod";
import { SERVICE_GROUPS, SERVICE_ICONS } from "@/lib/service-icons";
import { SOLUTION_ICONS } from "@/lib/solution-icons";

// Draft founder's note, written from what the site already says. The owner edits it in Admin -> Site settings.
export const FOUNDER_NOTE = [
  "When we started in 2005 as Disha Enterprises, our goal was simple: give every customer water treatment equipment that works, at a fair price, and stand behind it after the sale. Today, as Disha Water Treatments Pvt. Ltd., we design and supply effluent, sewage and water treatment plants, reverse osmosis systems, softeners and the chemicals that keep them running, for industry and for municipal bodies.",
  "Water is the one resource every community, farm and factory depends on, and returning it clean to nature matters as much as drawing it. That belief shapes how we work: we study your site and your water first, recommend only what you need, and stay with you through installation, commissioning and maintenance.",
  "We hold to the \"I OWE YOU\" principle: we owe you honest advice, dependable equipment and prompt support. Many of our customers have stayed with us for years, and that is the best measure of our work. Thank you for trusting us with your water.",
].join("\n\n");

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
  details: z.string().max(60000).default(""),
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

export const serviceSchema = z.object({
  title: short,
  description: text.min(1).max(600),
  section: z.enum(["core", "additional"]),
  group: z.enum(["", ...SERVICE_GROUPS]).default(""),
  icon: z.enum(SERVICE_ICONS),
  order: z.number().int().min(0).max(10000).default(0),
  published: z.boolean().default(true),
});

export const industrySchema = z.object({
  title: short,
  text: text.min(1).max(400),
  image,
  order: z.number().int().min(0).max(10000).default(0),
  published: z.boolean().default(true),
});

export const solutionSchema = z.object({
  title: short,
  short: z.string().trim().min(1).max(200),
  icon: z.enum(SOLUTION_ICONS),
  image: image.default(""),
  intro: text.min(1).max(1500),
  industrial: list(10),
  municipal: list(10),
  stages: list(12),
  details: z.string().max(60000).default(""),
  order: z.number().int().min(0).max(10000).default(0),
  published: z.boolean().default(true),
});

export const galleryPhotoSchema = z.object({
  image: z.string().trim().min(1).max(500).refine((s) => s.startsWith("/") || /^https:\/\//.test(s), "Image must be a path or https URL"),
  alt: optional,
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

const YT_ID = /(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/;
export const youtubeId = (url: string): string | null => url.match(YT_ID)?.[1] ?? null;
// A video file uploaded to R2 (or any https link to one), played with the browser's own player.
export const isVideoFile = (url: string): boolean => /^https:\/\/[^\s?#]+\.(mp4|webm|mov)$/i.test(url);
const channelUrl = z.string().trim().max(200).refine((s) => s === "" || /^https:\/\/(www\.|m\.)?youtube\.com\//.test(s), "Use a youtube.com channel link").default("");

const mapLink = z.string().trim().max(600).refine((s) => s === "" || /^https:\/\/(www\.google\.[a-z.]+\/maps|maps\.google\.[a-z.]+|maps\.app\.goo\.gl|goo\.gl\/maps)/.test(s), "Use a Google Maps link").default("https://www.google.com/maps/dir//Disha+water+Treatments+Pvt+Ltd,+Block-A-4%2F5,+Sector+80+Rd,+Phase-2,+Noida,+Uttar+Pradesh+201305/data=!4m6!4m5!1m1!4e2!1m2!1m1!1s0x390cefe3676fd6f7:0x627139d87f312b62");

export const videoSchema = z.object({
  title: short,
  url: z.string().trim().max(200).refine((s) => youtubeId(s) !== null || isVideoFile(s), "Paste a YouTube video link (watch, youtu.be or shorts), or upload a video file"),
  detail: optional,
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
  youtubeChannel: channelUrl,
  mapLink,
  founderName: z.string().trim().max(100).default(""),
  founderRole: z.string().trim().max(100).default("Founder"),
  founderPhoto: image.default(""),
  founderNote: z.string().trim().max(4000).default(FOUNDER_NOTE),
});

export type ProductInput = z.infer<typeof productSchema>;
export type ProjectInput = z.infer<typeof projectSchema>;
export type TestimonialInput = z.infer<typeof testimonialSchema>;
export type VideoInput = z.infer<typeof videoSchema>;
export type ServiceInput = z.infer<typeof serviceSchema>;
export type SolutionInput = z.infer<typeof solutionSchema>;
export type IndustryInput = z.infer<typeof industrySchema>;
export type GalleryPhotoInput = z.infer<typeof galleryPhotoSchema>;
export type CertificateInput = z.infer<typeof certificateSchema>;
export type SettingsInput = z.infer<typeof settingsSchema>;
export type WithId<T> = T & { id: string };
export type Product = WithId<ProductInput>;
export type Project = WithId<ProjectInput>;
export type Testimonial = WithId<TestimonialInput>;
export type Certificate = WithId<CertificateInput>;
export type Video = WithId<VideoInput>;
export type Service = WithId<ServiceInput>;
export type GalleryPhoto = WithId<GalleryPhotoInput>;
export type Industry = WithId<IndustryInput>;
export type Solution = WithId<SolutionInput>;

import type { FieldSpec } from "@/components/admin/ResourceForm";
import { PROJECT_CATEGORIES } from "@/lib/content/schemas";
import { SERVICE_GROUPS, SERVICE_ICONS } from "@/lib/service-icons";
import { SOLUTION_ICONS } from "@/lib/solution-icons";

const order: FieldSpec = { name: "order", label: "Position", type: "number", help: "Smaller numbers appear first." };
const published: FieldSpec = { name: "published", label: "Visibility", type: "checkbox" };

export const productFields: FieldSpec[] = [
  { name: "category", label: "Product name", type: "text" },
  { name: "description", label: "Short description", type: "textarea", help: "Shown on the products list, next to a Read more button." },
  { name: "image", label: "Photo", type: "image" },
  { name: "details", label: "Full details", type: "richtext", help: "Shown on the product page that Read more opens. Add advantages, uses, specifications and anything else." },
  { name: "items", label: "Types and variants", type: "list", placeholder: "Variant", addLabel: "Add variant" },
  order,
  published,
];
export const productDefaults = { category: "", description: "", image: "", details: "", items: [], order: 0, published: true };

export const projectFields: FieldSpec[] = [
  { name: "title", label: "Project title", type: "text" },
  { name: "category", label: "Sector", type: "select", options: PROJECT_CATEGORIES.map((c) => ({ value: c, label: c.charAt(0).toUpperCase() + c.slice(1) })) },
  { name: "status", label: "Status", type: "select", options: [{ value: "Completed", label: "Completed" }, { value: "Ongoing", label: "Ongoing" }] },
  { name: "description", label: "Description", type: "textarea" },
  { name: "client", label: "Client", type: "text" },
  { name: "location", label: "Location", type: "text" },
  { name: "capacity", label: "Capacity", type: "text", help: "For example 2.5 MLD or 700 KLD." },
  { name: "features", label: "Key features", type: "list", placeholder: "Feature", addLabel: "Add feature" },
  { name: "image", label: "Photo", type: "image" },
  order,
  published,
];
export const projectDefaults = { title: "", category: "municipal", status: "Completed", description: "", client: "", location: "", capacity: "", features: [], image: "", order: 0, published: true };

export const testimonialFields: FieldSpec[] = [
  { name: "name", label: "Name", type: "text" },
  { name: "role", label: "Role and company", type: "text" },
  { name: "quote", label: "Quote", type: "textarea", max: 600, help: "Up to 600 characters. Only real quotes from real clients." },
  order,
  published,
];
export const testimonialDefaults = { name: "", role: "", quote: "", order: 0, published: true };

export const certificateFields: FieldSpec[] = [
  { name: "title", label: "Title", type: "text", help: "For example the project name." },
  { name: "client", label: "Issued by", type: "text" },
  { name: "detail", label: "Short note", type: "text" },
  { name: "file", label: "Certificate PDF", type: "pdf" },
  { name: "image", label: "Preview image", type: "image", help: "A photo or screenshot of the first page. Shown on the card." },
  order,
  published,
];
export const certificateDefaults = { title: "", client: "", detail: "", file: "", image: "", order: 0, published: true };

export const videoFields: FieldSpec[] = [
  { name: "title", label: "Title", type: "text", help: "For example the plant or site name." },
  { name: "url", label: "YouTube link", type: "text", max: 200, help: "Paste the video link from YouTube. Upload the video on your YouTube channel first." },
  { name: "detail", label: "Short note", type: "text" },
  order,
  published,
];
export const videoDefaults = { title: "", url: "", detail: "", order: 0, published: true };

export const serviceFields: FieldSpec[] = [
  { name: "title", label: "Service name", type: "text" },
  { name: "description", label: "Description", type: "textarea", max: 600 },
  { name: "section", label: "Where it shows", type: "select", options: [{ value: "core", label: "Core services (inside a group)" }, { value: "additional", label: "Additional services (cards)" }] },
  { name: "group", label: "Group", type: "select", help: "Only used for core services.", options: [{ value: "", label: "None" }, ...SERVICE_GROUPS.map((g) => ({ value: g, label: g }))] },
  { name: "icon", label: "Icon", type: "select", options: SERVICE_ICONS.map((i) => ({ value: i, label: i })) },
  order,
  published,
];
export const serviceDefaults = { title: "", description: "", section: "core", group: "Engineering & Design", icon: "Settings", order: 0, published: true };

export const solutionFields: FieldSpec[] = [
  { name: "title", label: "Solution name", type: "text", help: "Also becomes the page address, e.g. Sewage Treatment Plant -> /solutions/sewage-treatment-plant." },
  { name: "short", label: "One-line summary", type: "textarea", max: 200, help: "Shown on the Solutions card." },
  { name: "image", label: "Photo", type: "image", help: "Shown on the Solutions card and at the top of the solution page." },
  { name: "icon", label: "Icon", type: "select", options: SOLUTION_ICONS.map((i) => ({ value: i, label: i })) },
  { name: "intro", label: "Introduction", type: "textarea", max: 1500, help: "First paragraph on the solution page." },
  { name: "industrial", label: "Industrial points", type: "list", placeholder: "Point", addLabel: "Add point" },
  { name: "municipal", label: "Municipal points", type: "list", placeholder: "Point", addLabel: "Add point" },
  { name: "stages", label: "Typical treatment stages", type: "list", placeholder: "Stage", addLabel: "Add stage", help: "Shown as a numbered list, in this order." },
  { name: "details", label: "More details", type: "richtext", help: "Your own sections: advantages, applications, technical data, anything else. Use the Preview tab to see it as visitors will." },
  order,
  published,
];
export const solutionDefaults = { title: "", short: "", icon: "Waves", image: "", intro: "", industrial: [] as string[], municipal: [] as string[], stages: [] as string[], details: "", order: 0, published: true };

export const industryFields: FieldSpec[] = [
  { name: "title", label: "Sector name", type: "text" },
  { name: "text", label: "Description", type: "textarea", max: 400 },
  { name: "image", label: "Photo", type: "image" },
  order,
  published,
];
export const industryDefaults = { title: "", text: "", image: "", order: 0, published: true };

import { z } from "zod";

const path = z.string().max(300).startsWith("/").refine((p) => p !== "/admin" && !p.startsWith("/admin/"), "admin paths are not tracked");

export const eventSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("page_view"), path }),
  z.object({ type: z.literal("enquiry_sent") }),
]);
export type EventInput = z.infer<typeof eventSchema>;
export type EventType = EventInput["type"];

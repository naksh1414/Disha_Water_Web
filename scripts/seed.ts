// Loads the built-in products, projects and site numbers into MongoDB (safe to re-run: skips collections that have data).
import { seedIfEmpty } from "@/lib/content/store";

seedIfEmpty()
  .then((r) => { console.log(r); process.exit(0); })
  .catch((e) => { console.error(e instanceof Error ? e.message : e); process.exit(1); });

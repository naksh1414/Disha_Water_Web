// usage: node scripts/smoke.mjs http://localhost:3000
const base = process.argv[2] ?? "http://localhost:3000";
const routes = ["/", "/about", "/mission-vision", "/services", "/products", "/previous-works", "/contact", "/industries", "/process", "/faq", "/quote"];
const titles = new Set();
let bad = 0;
for (const r of routes) {
  const res = await fetch(base + r);
  const html = await res.text();
  const t = /<title>([^<]*)<\/title>/.exec(html)?.[1] ?? "";
  if (res.status !== 200 || !t || titles.has(t)) { bad++; console.log("FAIL", r, res.status, t); }
  titles.add(t);
}
const nf = await fetch(base + "/nope");
if (nf.status !== 404) { bad++; console.log("FAIL /nope", nf.status); }
console.log(bad ? `${bad} failures` : `ok ${routes.length} routes + 404`);
process.exit(bad ? 1 : 0);

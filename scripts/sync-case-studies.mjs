// Copies each project's docs/case-study.md and the images it references
// into this site. Run from portfolio-site: `npm run sync`.
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const root = join(process.cwd(), "..");
const projects = {
  ondra: "01-saas-landing",
  solvane: "02-product-configurator",
  lanternly: "03-research-agent",
  pinfold: "04-realtime-board",
  kettlefold: "05-storefront",
  sumwell: "06-analytics-dashboard",
  cutloom: "07-browser-ai",
  "sumwell-mobile": "08-mobile",
  tillread: "09-npm-library",
  "tillread-api": "10-public-api",
  groundnote: "11-rag-assistant",
  sumfield: "12-multiplayer-game",
  ferrypost: "13-webhook-delivery",
  tilltag: "14-transaction-enrichment",
};

for (const [slug, folder] of Object.entries(projects)) {
  const docs = join(root, folder, "docs");
  const md = readFileSync(join(docs, "case-study.md"), "utf8");
  for (const [, src] of md.matchAll(/!\[[^\]]*\]\(([^)]+)\)/g)) {
    if (/^https?:/.test(src)) continue;
    const from = join(docs, src);
    if (!existsSync(from)) { console.warn(`missing ${slug}: ${src}`); continue; }
    const to = join("public", "work", slug, src);
    mkdirSync(dirname(to), { recursive: true });
    cpSync(from, to);
  }
  cpSync(join(docs, "thumbnail@2x.png"), join("public", "work", `${slug}.png`));
  mkdirSync("content", { recursive: true });
  writeFileSync(join("content", `${slug}.md`), md);
}
console.log(`synced ${Object.keys(projects).length} case studies`);

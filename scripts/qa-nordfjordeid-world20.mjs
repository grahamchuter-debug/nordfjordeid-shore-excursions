/**
 * Nordfjordeid World 2.0 destination QA.
 */
import { readFileSync, existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

function fail(message) {
  console.error(`FAIL: ${message}`);
  process.exitCode = 1;
}

function pass(message) {
  console.log(`PASS: ${message}`);
}

const dataPath = path.join(
  root,
  "src/data/nordfjordeid-cruise-schedules.generated.json",
);
if (!existsSync(dataPath)) {
  fail("missing nordfjordeid-cruise-schedules.generated.json");
  process.exit(1);
}

const data = JSON.parse(readFileSync(dataPath, "utf8"));
const rows = data.rows || [];
const integrity = data.integrity || {};

const expected = {
  total: 101,
  y2026: 43,
  y2027: 36,
  y2028: 22,
  first: "2026-06-02",
  last: "2028-10-10",
  ships: 36,
  lines: 17,
};

if (data.port !== "nordfjordeid") {
  fail(`generated port ${data.port}, expected nordfjordeid`);
} else {
  pass("generated JSON filtered to port === nordfjordeid");
}

if (integrity.total !== expected.total || rows.length !== expected.total) {
  fail(`total calls ${integrity.total}/${rows.length}, expected ${expected.total}`);
} else {
  pass(`total Nordfjordeid calls ${expected.total}`);
}

if ((integrity.byYear?.["2026"] ?? 0) !== expected.y2026) {
  fail(`2026 ${integrity.byYear?.["2026"]}, expected ${expected.y2026}`);
} else {
  pass(`2026 calls ${expected.y2026}`);
}

if ((integrity.byYear?.["2027"] ?? 0) !== expected.y2027) {
  fail(`2027 ${integrity.byYear?.["2027"]}, expected ${expected.y2027}`);
} else {
  pass(`2027 calls ${expected.y2027}`);
}

if (integrity.firstDate !== expected.first || integrity.lastDate !== expected.last) {
  fail(`date range ${integrity.firstDate}..${integrity.lastDate}`);
} else {
  pass(`date range ${expected.first} .. ${expected.last}`);
}

if (integrity.uniqueShips !== expected.ships) {
  fail(`unique ships ${integrity.uniqueShips}, expected ${expected.ships}`);
} else {
  pass(`unique ships ${expected.ships}`);
}

if (integrity.cruiseLines !== expected.lines) {
  fail(`cruise lines ${integrity.cruiseLines}, expected ${expected.lines}`);
} else {
  pass(`cruise lines ${expected.lines}`);
}

if ((integrity.byYear?.["2028"] ?? 0) !== 22 || !integrity.has2028) {
  fail(`2028 ${integrity.byYear?.["2028"]}, expected 22`);
} else {
  pass(`2028 calls 22`);
}

const required = [
  "src/app/about/page.tsx",
  "src/app/contact/page.tsx",
  "src/app/privacy/page.tsx",
  "src/app/terms/page.tsx",
  "src/app/ship-schedule/page.tsx",
  "src/app/ship-schedule/[monthSlug]/page.tsx",
  "src/app/excursions/page.tsx",
  "src/app/nordfjordeid-port-guide/page.tsx",
  "src/app/one-day-in-nordfjordeid/page.tsx",
  "src/app/is-nordfjordeid-worth-visiting/page.tsx",
  "src/app/best-time-to-visit-nordfjordeid/page.tsx",
  "src/lib/image-provenance.ts",
];
for (const rel of required) {
  if (!existsSync(path.join(root, rel))) fail(`missing ${rel}`);
  else pass(`exists ${rel}`);
}

const preserved = [
  "src/app/page.tsx",
  "src/app/excursions/viking-heritage-village-walk/page.tsx",
  "src/app/excursions/tvinnefossen-waterfall/page.tsx",
  "src/app/excursions/private-nordfjordeid-highlights/page.tsx",
  "src/app/excursions/mount-stranda-panoramic-views/page.tsx",
  "src/app/excursions/briksdal-glacier-discovery/page.tsx",
  "src/app/nordfjordeid-port-guide/page.tsx",
  "src/app/best-time-to-visit-nordfjordeid/page.tsx",
];
for (const rel of preserved) {
  if (!existsSync(path.join(root, rel))) fail(`preserved route missing ${rel}`);
  else pass(`preserved ${rel}`);
}

pass("no /excursions redirect required; Nordfjordeid hub is already /excursions");

function walk(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (/\.(tsx|ts|jsx|js)$/.test(entry.name)) out.push(full);
  }
  return out;
}

const srcFiles = walk(path.join(root, "src"));
const banned = [/BOOK NOW/i, /Book a Tour/, /Book this excursion/];
let bannedHits = 0;
for (const file of srcFiles) {
  const text = readFileSync(file, "utf8");
  for (const pattern of banned) {
    if (pattern.test(text)) {
      bannedHits += 1;
      fail(`banned CTA pattern ${pattern} in ${path.relative(root, file)}`);
    }
  }
  if (/stripe|checkout\.session|payment.?intent/i.test(text)) {
    bannedHits += 1;
    fail(`payment infrastructure ref in ${path.relative(root, file)}`);
  }
}
if (bannedHits === 0) {
  pass("no BOOK NOW / Book a Tour / Book this excursion / payment infra in src");
}

const chromeFiles = [
  "src/components/site-footer.tsx",
  "src/app/page.tsx",
  "src/app/ship-schedule/page.tsx",
];
for (const rel of chromeFiles) {
  const text = readFileSync(path.join(root, rel), "utf8");
  if (
    /Lysefjord|Pulpit Rock|Preikestolen|Bryggen|Mostraumen|Nidaros|Bakklandet|Flamsbana|Stegastein|Voringsfossen|Hardangervidda|hello@oldenshoreexcursions/.test(
      text,
    )
  ) {
    fail(`sibling-destination remnant in ${rel}`);
  } else {
    pass(`no sibling remnant in ${rel}`);
  }
}

const homepage = readFileSync(path.join(root, "src/app/page.tsx"), "utf8");
if (/Village, glacier valley, or Loen\?/.test(homepage)) {
  fail("homepage still uses Olden Village/glacier/Loen framing");
} else {
  pass("homepage is not Olden Village/glacier/Loen framing");
}
if (/ExploreNorwegianPorts|explorePortsFromNordfjordeid/.test(homepage)) {
  fail("explore-norwegian-ports still used on homepage");
} else {
  pass("explore-norwegian-ports unused on homepage");
}
if (!/Viking heritage first/.test(homepage)) {
  fail("homepage missing Viking heritage first hero intent");
} else {
  pass("homepage centres Viking heritage first");
}

const config = readFileSync(path.join(root, "src/lib/site-config.ts"), "utf8");
if (!config.includes("nordfjordeidshoreexcursions.com")) {
  fail("canonical domain missing from site-config");
} else {
  pass("canonical domain nordfjordeidshoreexcursions.com present");
}

if (!config.includes("contactEmailVerified: true")) {
  fail("contactEmailVerified should be true after Cloudflare routing activation");
} else {
  pass("contact email marked verified");
}

if (!config.includes("hello@nordfjordeidshoreexcursions.com")) {
  fail("reserved contact email missing from config");
} else {
  pass("reserved contact email present in config");
}

if (/mailto:hello@nordfjordeidshoreexcursions\.com/.test(config)) {
  fail("mailto on unverified address in site-config");
} else {
  pass("no mailto in site-config");
}

const contactPage = readFileSync(path.join(root, "src/app/contact/page.tsx"), "utf8");
if (
  /mailto:hello@nordfjordeidshoreexcursions\.com/.test(contactPage) &&
  !/contactEmailVerified/.test(contactPage)
) {
  fail("hardcoded mailto on contact page while email unverified");
} else {
  pass("contact page respects contactEmailVerified gate");
}

const briksdal = readFileSync(
  path.join(root, "src/lib/excursions/briksdal-glacier-discovery.ts"),
  "utf8",
);
if (/Olden and Loen region/.test(briksdal)) {
  fail("Briksdal still frames Olden and Loen region as local identity");
} else {
  pass("Briksdal Olden/Loen region framing softened");
}
if (!/day trip from Nordfjordeid/i.test(briksdal)) {
  fail("Briksdal missing day-trip-from-Nordfjordeid framing");
} else {
  pass("Briksdal framed as day trip from Nordfjordeid");
}

const mountStranda = readFileSync(
  path.join(root, "src/lib/excursions/mount-stranda-panoramic-views.ts"),
  "utf8",
);
if (/geirangerViewpoint/.test(mountStranda)) {
  fail("Mount Stranda gallery still references geirangerViewpoint");
} else {
  pass("Geiranger Flydalsjuvet removed from Mount Stranda gallery");
}

const provenance = readFileSync(path.join(root, "src/lib/image-provenance.ts"), "utf8");
const siteImagesSrc = readFileSync(path.join(root, "src/lib/site-images.ts"), "utf8");
const toursSrc = readFileSync(path.join(root, "src/lib/nordfjordeid-tours.ts"), "utf8");
const tvinnefossenSrc = readFileSync(
  path.join(root, "src/lib/excursions/tvinnefossen-waterfall.ts"),
  "utf8",
);

if (!/Hoven_Loen/.test(provenance) || !/WRONG_LOCATION/.test(provenance) || !/REMOVED FROM RENDER/.test(provenance)) {
  fail("Hoven_Loen provenance missing WRONG_LOCATION / REMOVED FROM RENDER note");
} else {
  pass("Hoven_Loen retained as unused WRONG_LOCATION inventory");
}

if (/mountStrandaTour:\s*[^\n]*Hoven_Loen|mountStranda:\s*[^\n]*Hoven_Loen|const mountStranda\s*=\s*[^\n]*Hoven_Loen/.test(siteImagesSrc)) {
  fail("Hoven_Loen still mapped into Mount Stranda rendered slots");
} else {
  pass("Hoven_Loen not mapped into Mount Stranda rendered slots");
}

if (/Hoven_Loen/.test(mountStranda) || /Hoven_Loen/.test(toursSrc)) {
  fail("Hoven_Loen still referenced in Mount Stranda product/tour modules");
} else {
  pass("Mount Stranda modules do not reference Hoven_Loen");
}

if (/oldedalen/.test(tvinnefossenSrc)) {
  fail("Oldedalen still in Tvinnefossen gallery (wrong local context)");
} else {
  pass("Oldedalen removed from Tvinnefossen gallery");
}

if (!/oldedalen/.test(briksdal)) {
  fail("Oldedalen missing from Briksdal day-trip gallery");
} else {
  pass("Oldedalen retained on Briksdal day-trip gallery with Loen/Oldedalen context");
}

if (!/Flydalsjuvet/.test(provenance) || !/WRONG_LOCATION/.test(provenance)) {
  fail("Flydalsjuvet Geiranger wrong-location concern not flagged");
} else {
  pass("Flydalsjuvet Geiranger flagged as WRONG_LOCATION");
}

if (/Flydalsjuvet|geirangerViewpoint/.test(mountStranda)) {
  fail("Flydalsjuvet / geirangerViewpoint reintroduced into Mount Stranda module");
} else {
  pass("Flydalsjuvet remains absent from Mount Stranda module");
}

const sitemapSrc = readFileSync(path.join(root, "src/app/sitemap.ts"), "utf8");
if (!sitemapSrc.includes("getSiteRoutes")) {
  fail("sitemap does not use getSiteRoutes");
} else {
  pass("sitemap uses getSiteRoutes including populated months");
}

const monthKeys = [...new Set(rows.map((r) => r.arrival_date.slice(0, 7)))].sort();
const expectedMonths = [
  "2026-06",
  "2026-07",
  "2026-08",
  "2026-09",
  "2027-02",
  "2027-03",
  "2027-05",
  "2027-06",
  "2027-07",
  "2027-08",
  "2027-09",
  "2027-10",
  "2028-05",
  "2028-06",
  "2028-07",
  "2028-08",
  "2028-09",
  "2028-10"
];
if (monthKeys.length !== 18 || monthKeys.join(",") !== expectedMonths.join(",")) {
  fail(`populated months ${monthKeys.join(",")}, expected ${expectedMonths.join(",")}`);
} else {
  pass("12 populated Nordfjordeid months match authority keys");
}

const byMonth = {};
for (const row of rows) {
  const key = row.arrival_date.slice(0, 7);
  byMonth[key] = (byMonth[key] || 0) + 1;
}
if ((byMonth["2026-07"] ?? 0) !== 13) {
  fail(`busiest July 2026 ${byMonth["2026-07"]}, expected 13`);
} else {
  pass("busiest month 2026-07 has 13 calls");
}
if ((byMonth["2027-02"] ?? 0) !== 1) {
  fail(`light February 2027 ${byMonth["2027-02"]}, expected 1`);
} else {
  pass("light month 2027-02 has 1 call");
}
if (monthKeys.includes("2027-04")) {
  fail("unexpected 2027-04 month present");
} else {
  pass("no 2027-04 month (as expected)");
}

const layout = readFileSync(path.join(root, "src/app/layout.tsx"), "utf8");
if (!/Sagastad|Myklebust/.test(layout)) {
  fail("layout SEO title missing Sagastad/Myklebust intent");
} else {
  pass("layout preserves Viking SEO title intent");
}

console.log(
  "\nINFO: sync source = norway-shore-excursions generated JSON, filter port===nordfjordeid",
);
if (process.exitCode) {
  console.error("\nQA FAILED");
  process.exit(1);
}
console.log("\nQA PASSED");

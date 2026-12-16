// Password-protect the unlisted URV wiki after `hugo` has built public/.
// Encrypts every HTML page under public/urv and public/es/urv with StatiCrypt
// and deletes the section's RSS feeds (they would expose the text unencrypted).
// The password comes from the STATICRYPT_PASSWORD environment variable
// (set in Netlify: Site configuration > Environment variables). Never commit it.
// On any failure the URV pages are deleted from the build, never shipped in clear.
// Usage: node scripts/protect-urv.mjs [publicDir]
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, rmSync, statSync } from "node:fs";
import { join, resolve } from "node:path";

const PUBLIC = resolve(process.argv[2] || "public");
const SECTIONS = ["urv", "es/urv"].filter((d) => existsSync(join(PUBLIC, d)));
// Fixed salt so "Remember me" carries across all URV pages. Not secret.
const SALT = "6f1c2a9d4e8b07355a2e91c4d7b03f68";
const CLI = resolve("node_modules", "staticrypt", "cli", "index.js");

function bail(msg) {
  console.error(`protect-urv: ${msg}; removing the URV pages from the build.`);
  for (const d of SECTIONS) rmSync(join(PUBLIC, d), { recursive: true, force: true });
  process.exit(1);
}

function walk(dir, fn) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, fn);
    else fn(p, name);
  }
}

if (!process.env.STATICRYPT_PASSWORD) bail("STATICRYPT_PASSWORD is not set");

for (const d of SECTIONS) walk(join(PUBLIC, d), (p, n) => n.endsWith(".xml") && rmSync(p));

// One run per section, from its parent folder: StatiCrypt writes each input under
// <-d>/<basename>, so "es/urv" from public/ would land in public/urv.
try {
  for (const d of SECTIONS) execFileSync(
    process.execPath,
    [
      CLI, "urv", "-r", "-d", ".",
      "-c", "false", "-s", SALT,
      "--short", "--remember", "30",
      "--template-title", "URV: Useful Information",
      "--template-instructions", "This section is for URV colleagues. Enter the password to continue.",
      "--template-button", "Open",
      "--template-error", "Wrong password",
      "--template-color-primary", "#0B0C6B",
      "--template-color-secondary", "#f3f4f6",
    ],
    { cwd: join(PUBLIC, d, ".."), stdio: "inherit" }
  );
} catch {
  bail("StatiCrypt failed");
}

for (const d of SECTIONS)
  walk(join(PUBLIC, d), (p, n) => {
    if (n.endsWith(".html") && !readFileSync(p, "utf8").includes("staticrypt")) bail(`${p} is not encrypted`);
  });

console.log(`protect-urv: encrypted ${SECTIONS.join(", ")}`);

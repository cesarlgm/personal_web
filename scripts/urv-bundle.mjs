// Keep the URV wiki source out of the public repo.
// content/urv/ is gitignored; what is committed is urv.enc, an encrypted bundle of it.
//
//   node scripts/urv-bundle.mjs pack      content/urv/ -> urv.enc   (local; run by the pre-commit hook)
//   node scripts/urv-bundle.mjs unpack    urv.enc -> content/urv/   (Netlify, before hugo)
//   node scripts/urv-bundle.mjs unpack --force   overwrite an existing content/urv/
//
// Password: env STATICRYPT_PASSWORD (Netlify), else the gitignored file .urv-key (local).
// Format: "URV1" | salt(16) | iv(12) | tag(16) | AES-256-GCM(gzip(JSON {path: base64}))
// with the key derived by scrypt from the password.
import { createCipheriv, createDecipheriv, randomBytes, scryptSync } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";
import { gunzipSync, gzipSync } from "node:zlib";

const SRC = join("content", "urv");
const OUT = "urv.enc";
const MAGIC = Buffer.from("URV1");

function fail(msg) {
  console.error(`urv-bundle: ${msg}`);
  process.exit(1);
}

function password() {
  if (process.env.STATICRYPT_PASSWORD) return process.env.STATICRYPT_PASSWORD;
  if (existsSync(".urv-key")) {
    const p = readFileSync(".urv-key", "utf8").replace(/^﻿/, "").trim();
    if (p) return p;
  }
  fail("no password: set STATICRYPT_PASSWORD or put it in website_hugo/.urv-key");
}

function bundle() {
  const files = {};
  (function walk(dir) {
    for (const name of readdirSync(dir).sort()) {
      const p = join(dir, name);
      if (statSync(p).isDirectory()) walk(p);
      else files[relative(SRC, p).split(sep).join("/")] = readFileSync(p).toString("base64");
    }
  })(SRC);
  return Buffer.from(JSON.stringify(files));
}

function decrypt(buf, pw) {
  if (!buf.subarray(0, 4).equals(MAGIC)) fail(`${OUT} is not a URV bundle`);
  const salt = buf.subarray(4, 20), iv = buf.subarray(20, 32), tag = buf.subarray(32, 48);
  const d = createDecipheriv("aes-256-gcm", scryptSync(pw, salt, 32), iv);
  d.setAuthTag(tag);
  try {
    return gunzipSync(Buffer.concat([d.update(buf.subarray(48)), d.final()]));
  } catch {
    fail(`cannot decrypt ${OUT}: wrong password?`);
  }
}

const [mode, flag] = process.argv.slice(2);

if (mode === "pack") {
  if (!existsSync(SRC)) fail(`${SRC} not found`);
  const pw = password();
  const plain = bundle();
  // Same content as the committed bundle: leave urv.enc alone so it does not churn.
  if (existsSync(OUT) && decrypt(readFileSync(OUT), pw).equals(plain)) {
    console.log("urv-bundle: urv.enc already up to date");
    process.exit(0);
  }
  const salt = randomBytes(16), iv = randomBytes(12);
  const c = createCipheriv("aes-256-gcm", scryptSync(pw, salt, 32), iv);
  const body = Buffer.concat([c.update(gzipSync(plain)), c.final()]);
  writeFileSync(OUT, Buffer.concat([MAGIC, salt, iv, c.getAuthTag(), body]));
  console.log(`urv-bundle: packed ${Object.keys(JSON.parse(plain)).length} files into ${OUT}`);
} else if (mode === "unpack") {
  if (!existsSync(OUT)) fail(`${OUT} not found`);
  if (existsSync(SRC) && flag !== "--force") fail(`${SRC} already exists; pass --force to overwrite it`);
  const files = JSON.parse(decrypt(readFileSync(OUT), password()));
  rmSync(SRC, { recursive: true, force: true });
  for (const [rel, b64] of Object.entries(files)) {
    const p = join(SRC, ...rel.split("/"));
    mkdirSync(dirname(p), { recursive: true });
    writeFileSync(p, Buffer.from(b64, "base64"));
  }
  console.log(`urv-bundle: unpacked ${Object.keys(files).length} files into ${SRC}`);
} else {
  fail("usage: node scripts/urv-bundle.mjs pack | unpack [--force]");
}

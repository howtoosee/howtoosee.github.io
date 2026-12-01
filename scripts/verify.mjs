import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { buildSite, OUT_DIR } from "./build.mjs";

buildSite();

const REQUIRED_FILES = [
  "index.html",
  "publications-projects/index.html",
  "cv/index.html",
  "teaching/index.html",
  "interests-and-hobbies/index.html",
  "404.html",
  "sitemap.xml",
  "robots.txt",
  ".nojekyll",
  "assets/css/main.css",
  "assets/js/app.js",
  "assets/img/dp.jpg",
  "assets/img/favicons/favicon.svg",
  "assets/img/favicons/favicon.ico",
  "assets/img/favicons/apple-touch-icon.png",
  "assets/img/favicons/site.webmanifest"
];

for (const rel of REQUIRED_FILES) {
  const full = path.join(OUT_DIR, rel);
  assert.ok(existsSync(full), `Missing expected output file: ${rel}`);
}

function walkHtml(dir, acc = []) {
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) {
      walkHtml(full, acc);
    } else if (entry.endsWith(".html")) {
      acc.push(full);
    }
  }
  return acc;
}

const htmlFiles = walkHtml(OUT_DIR);
assert.equal(htmlFiles.length, 6, `Expected 6 HTML files, got ${htmlFiles.length}`);

for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  const relFile = path.relative(OUT_DIR, file);

  assert.ok(!html.includes("{{"), `Found unrendered Liquid syntax in ${relFile}`);
  assert.ok(!html.includes("undefined"), `Found literal "undefined" in ${relFile}`);
  assert.ok(html.includes("seehowfirst.goatcounter.com"), `Missing GoatCounter analytics in ${relFile}`);

  // Check every local href="/..." and src="/..."
  const matches = [...html.matchAll(/\b(?:href|src)="(\/[^"#?]*)/g)];
  for (const [, target] of matches) {
    const normalized = target.replace(/^\/+/, "");
    const direct = path.join(OUT_DIR, normalized);
    const asDirIndex = path.join(OUT_DIR, normalized, "index.html");
    const ok =
      (existsSync(direct) && statSync(direct).isFile()) ||
      (existsSync(asDirIndex) && statSync(asDirIndex).isFile());
    assert.ok(ok, `Broken internal link "${target}" in ${relFile}`);
  }
}

// Verify core personal data presence
const homeHtml = readFileSync(path.join(OUT_DIR, "index.html"), "utf8");
for (const expected of [
  "Xihao Chen",
  "陈熙昊",
  "Roger Zimmermann",
  "Yangyang Guo",
  "Kian-Lee Tan",
  "Make Your LVLM KV Cache More Lightweight",
  "Seeing the Unseen",
  "Efficient Multimodal Contrastive Decoding via Budgeted Activation"
]) {
  assert.ok(homeHtml.includes(expected), `Homepage missing expected text: ${expected}`);
}

const pubsHtml = readFileSync(path.join(OUT_DIR, "publications-projects/index.html"), "utf8");
for (const expected of [
  "All (4)",
  "Published (2)",
  "Preprints (2)",
  "Efficient Multimodal Contrastive Decoding via Budgeted Activation",
  "Efficient Coreset Selection for Accelerated Vision Instruction-Tuning"
]) {
  assert.ok(pubsHtml.includes(expected), `Publications page missing expected text: ${expected}`);
}

const cvHtml = readFileSync(path.join(OUT_DIR, "cv/index.html"), "utf8");
for (const expected of [
  "ByteDance",
  "TikTok Global E-Commerce Recommendations",
  "FP8 quantization",
  "PayPal",
  "eKYC",
  "Cialfo",
  "4.50/5.00",
  "Expected May 2027",
  "4.69/5.00"
]) {
  assert.ok(cvHtml.includes(expected), `CV page missing expected text: ${expected}`);
}

const teachingHtml = readFileSync(path.join(OUT_DIR, "teaching/index.html"), "utf8");
for (const expected of [
  "CS4248",
  "Spring 2026",
  "IT5005",
  "Fall 2025, Spring 2025, Fall 2024",
  "CS4225 / CS5425",
  "Spring 2023",
  "CS1101S",
  "Fall 2020"
]) {
  assert.ok(teachingHtml.includes(expected), `Teaching page missing expected text: ${expected}`);
}

console.log(`Verification passed across ${htmlFiles.length} HTML pages and all local assets.`);

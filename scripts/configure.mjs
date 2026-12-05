#!/usr/bin/env node
// Replaces the placeholders (YOUR-USERNAME, YOUR-NAME, REPO-NAME) in the project files.
// Usage: node scripts/configure.mjs <github-username> "<Your Name>" [repo-name]
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const [username, fullName, repo = "nexus-gaming-login-bootstrap5"] = process.argv.slice(2);
if (!username || !fullName) {
  console.error('Usage: node scripts/configure.mjs <github-username> "<Your Name>" [repo-name]');
  process.exit(1);
}

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const files = ["index.html", "README.md", "README.fa.md", "LICENSE", "sitemap.xml"];

for (const file of files) {
  const path = join(root, file);
  if (!existsSync(path)) continue;
  const text = readFileSync(path, "utf8")
    .replaceAll("YOUR-USERNAME", username)
    .replaceAll("YOUR-NAME", fullName)
    .replaceAll("REPO-NAME", repo);
  writeFileSync(path, text);
  console.log("updated", file);
}
console.log(`Done. Pages URL will be https://${username}.github.io/${repo}/`);

import { copyFile, mkdir, readdir, rm, stat } from "node:fs/promises";
import { dirname, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const output = join(root, "dist-cloudflare");
const extensions = new Set([
  ".html", ".css", ".js", ".mjs", ".webp", ".avif", ".png",
  ".jpg", ".jpeg", ".gif", ".svg", ".ico", ".woff", ".woff2",
  ".ttf", ".otf", ".pdf", ".webmanifest", ".mp4", ".webm",
]);
const publicFolders = ["assets", "images", "fonts"];
let count = 0;

function isPublic(name) {
  return !name.startsWith(".") &&
    (extensions.has(extname(name).toLowerCase()) ||
     /^LICENSE-font-[\w.-]+\.txt$/.test(name) ||
     ["robots.txt", "sitemap.xml", "_headers", "_redirects"].includes(name));
}

async function copyPublic(source, destination, recursive = false) {
  await mkdir(destination, { recursive: true });
  for (const entry of await readdir(source, { withFileTypes: true })) {
    if (entry.isSymbolicLink() || entry.name.startsWith(".")) continue;
    const from = join(source, entry.name), to = join(destination, entry.name);
    if (entry.isFile() && isPublic(entry.name)) {
      await copyFile(from, to);
      count++;
    } else if (recursive && entry.isDirectory()) {
      await copyPublic(from, to, true);
    }
  }
}

await rm(output, { recursive: true, force: true });
await copyPublic(root, output);
for (const folder of publicFolders) {
  const source = join(root, folder);
  const details = await stat(source).catch(error => {
    if (error.code === "ENOENT") return null;
    throw error;
  });
  if (details?.isDirectory()) await copyPublic(source, join(output, folder), true);
}
const index = await stat(join(output, "index.html"));
if (!index.isFile() || index.size === 0) throw new Error("index.html ausente ou vazio");
console.log(`Cloudflare: ${count} arquivos públicos preparados em dist-cloudflare.`);

// Serves each of the 20 chosen concepts on its own localhost port, in gallery order:
// concept 01 on http://localhost:4001, concept 02 on 4002, ... concept 20 on 4020.
// The gallery with all of them is on http://localhost:4000. Files come from docs/concepts-20.
// Usage: node docs/concepts-20/tools/serve.mjs
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync } from "node:fs";
import { basename, extname, join, normalize, resolve } from "node:path";

const ROOT = resolve("docs/concepts-20");
const BASE_PORT = 4000;
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".css": "text/css",
  ".js": "text/javascript",
  ".json": "application/json",
};

const chosen = JSON.parse(readFileSync(join(ROOT, "results.json"), "utf8")).chosen;

function serve(port, home, label) {
  createServer((req, res) => {
    const path = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    if (path === "/") {
      res.writeHead(302, { Location: home });
      return res.end();
    }
    const file = normalize(join(ROOT, path));
    if (!file.startsWith(ROOT) || !existsSync(file) || !statSync(file).isFile()) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("Not found");
    }
    res.writeHead(200, { "Content-Type": TYPES[extname(file)] ?? "application/octet-stream" });
    // The tab title carries the port's number (the files keep their build numbers).
    if (label && path === home) {
      return res.end(readFileSync(file, "utf8").replace(/<title>\d{2} · /, `<title>${label} · `).replace(/<title>Начало · \d{2} · /, `<title>${label} · `));
    }
    res.end(readFileSync(file));
  }).listen(port, "127.0.0.1");
}

serve(BASE_PORT, "/index.html");
console.log(`gallery  http://localhost:${BASE_PORT}`);
chosen.forEach((c, i) => {
  const port = BASE_PORT + i + 1;
  serve(port, `/concepts/${basename(c.file)}`, String(i + 1).padStart(2, "0"));
  console.log(`${String(i + 1).padStart(2, "0")} ${c.name_bg.padEnd(20)} http://localhost:${port}`);
});

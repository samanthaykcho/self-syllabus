// Optional local preview server for Self Syllabus. The app itself is plain static files
// (index.html + icon.svg), so GitHub Pages or any static host can serve it without this.
// Run with `npm start`, then open http://localhost:5178
import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 5178;
const FILES = { "/": ["index.html", "text/html; charset=utf-8"], "/index.html": ["index.html", "text/html; charset=utf-8"], "/icon.svg": ["icon.svg", "image/svg+xml"] };

http.createServer(async (req, res) => {
  const entry = FILES[new URL(req.url, "http://x").pathname];
  if (!entry || req.method !== "GET") { res.writeHead(404, { "Content-Type": "text/plain" }); return res.end("Not found"); }
  try {
    const data = await fs.readFile(path.join(here, entry[0]));
    res.writeHead(200, { "Content-Type": entry[1], "Cache-Control": "no-cache" });
    res.end(data);
  } catch {
    res.writeHead(500); res.end("Couldn't read " + entry[0]);
  }
}).listen(PORT, "127.0.0.1", () => console.log(`Self Syllabus running at http://localhost:${PORT}`));

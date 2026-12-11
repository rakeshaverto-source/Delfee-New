// Preview the static snapshot locally, with the same rules as its .htaccess.
//   node scripts/serve-static.mjs [dir] [port]     (defaults: ../static-site, 8080)
import http from "node:http"
import fs from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const DIR = path.resolve(process.argv[2] || path.join(ROOT, "..", "static-site"))
const PORT = Number(process.argv[3] || 8080)
const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "application/javascript", ".css": "text/css",
  ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".webp": "image/webp", ".avif": "image/avif", ".svg": "image/svg+xml", ".ico": "image/x-icon",
  ".woff": "font/woff", ".woff2": "font/woff2", ".txt": "text/plain", ".mp4": "video/mp4",
  ".webm": "video/webm", ".gif": "image/gif",
}
const isFile = (f) => fs.stat(f).then((s) => s.isFile(), () => false)

http.createServer(async (req, res) => {
  const send = async (f, status = 200) => {
    res.writeHead(status, { "content-type": TYPES[path.extname(f).toLowerCase()] || "application/octet-stream" })
    res.end(await fs.readFile(f))
  }
  try {
    const url = new URL(req.url, "http://x")
    if (req.headers.rsc === "1") return send(path.join(DIR, "404.html"), 404)
    if (url.pathname === "/") { res.writeHead(302, { location: "/in" }); return res.end() }
    const rel = decodeURIComponent(url.pathname).replace(/\/+$/, "")
    const f = path.join(DIR, rel)
    if (!f.startsWith(DIR)) return send(path.join(DIR, "404.html"), 404)
    if (await isFile(f)) return send(f)
    if (await isFile(path.join(f, "index.html"))) return send(path.join(f, "index.html"))
    return send(path.join(DIR, "404.html"), 404)
  } catch (e) {
    res.writeHead(500); res.end(String(e))
  }
}).listen(PORT, () => console.log(`Static Delfee: http://localhost:${PORT}  (${DIR})`))

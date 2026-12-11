// Static, DB-free copy of the storefront for plain shared hosting (cPanel).
//
// 1. Build:   STATIC_SNAPSHOT=1 npx next build
// 2. Serve:   STATIC_SNAPSHOT=1 npx next start -p 8001   (backend on :9000 running)
// 3. Crawl:   node scripts/static-snapshot.mjs [outDir]
//
// Every public page is rendered once and saved as <path>/index.html, along
// with the build's static assets and public/. Upload the out folder's
// contents to public_html. Cart, checkout, login and search need the real
// server and will not work in the copy.
import fs from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const OUT = path.resolve(process.argv[2] || path.join(ROOT, "..", "static-site"))
const SITE = process.env.SNAPSHOT_ORIGIN || "http://localhost:8001"
const CC = process.env.NEXT_PUBLIC_DEFAULT_REGION || "in"
const CONCURRENCY = 4

// Pages that only make sense with a live server or a signed-in customer.
const SKIP = [
  `/${CC}/account`, `/${CC}/checkout`, `/${CC}/order/`, `/${CC}/cart/recover`,
  `/${CC}/verify`, `/${CC}/category-preview`, "/api/", "/coming-soon",
]

async function readEnv() {
  const env = {}
  const txt = await fs.readFile(path.join(ROOT, ".env.local"), "utf8").catch(() => "")
  for (const line of txt.split(/\r?\n/)) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/)
    if (m) env[m[1]] = m[2].replace(/^["']|["']$/g, "")
  }
  return env
}

/** Every product / category / collection handle, so pages only reachable by
 *  "load more" or filters are still captured. */
async function seedsFromMedusa() {
  const env = await readEnv()
  const api = env.MEDUSA_BACKEND_URL || "http://localhost:9000"
  const headers = { "x-publishable-api-key": env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY || "" }
  const get = async (p) => (await fetch(api + p, { headers })).json()
  const seeds = []
  const prods = await get("/store/products?limit=1000&fields=handle")
  for (const p of prods.products || []) seeds.push(`/${CC}/products/${p.handle}`)
  const cats = await get("/store/product-categories?limit=500&fields=handle")
  for (const c of cats.product_categories || []) seeds.push(`/${CC}/categories/${c.handle}`)
  const cols = await get("/store/collections?limit=500&fields=handle")
  for (const c of cols.collections || []) seeds.push(`/${CC}/collections/${c.handle}`)
  console.log(`seeds: ${prods.products?.length ?? 0} products, ${cats.product_categories?.length ?? 0} categories, ${cols.collections?.length ?? 0} collections`)
  return seeds
}

const STATIC_PAGES = [
  "", "/store", "/cart", "/search", "/about", "/contact", "/faq", "/authenticity",
  "/book-appointment", "/jewellery-care", "/privacy-policy", "/returns-and-exchange",
  "/shipping-policy", "/size-guide", "/terms-and-conditions", "/track-order",
].map((p) => `/${CC}${p}`)

const normalize = (href) => {
  if (!href || !href.startsWith("/") || href.startsWith("//")) return null
  let p = href.split(/[?#]/)[0]
  if (p.length > 1) p = p.replace(/\/+$/, "")
  if (!p.startsWith(`/${CC}`) || (p !== `/${CC}` && !p.startsWith(`/${CC}/`))) return null
  if (/\.[a-z0-9]{2,5}$/i.test(p)) return null
  if (SKIP.some((s) => p.startsWith(s))) return null
  return p
}

const fileFor = (p) => path.join(OUT, ...decodeURIComponent(p).split("/").filter(Boolean), "index.html")

/** Root-relative non-page files the HTML points at (icons, og images, public/). */
const assetRefs = new Set()

function rewrite(html) {
  return html.split(SITE).join("")
}

async function savePage(p, html) {
  const f = fileFor(p)
  await fs.mkdir(path.dirname(f), { recursive: true })
  await fs.writeFile(f, rewrite(html))
}

async function crawl() {
  const queue = [...new Set([...STATIC_PAGES, ...(await seedsFromMedusa())])]
  const seen = new Set(queue)
  const failed = []
  let done = 0

  async function worker() {
    while (queue.length) {
      const p = queue.shift()
      try {
        const res = await fetch(SITE + p, { redirect: "follow" })
        const finalPath = new URL(res.url).pathname
        if (!res.ok) { failed.push(`${res.status} ${p}`); continue }
        if (!(res.headers.get("content-type") || "").includes("text/html")) continue
        const html = await res.text()
        if (finalPath.replace(/\/$/, "") !== p) {
          // Redirected (e.g. old category handle): save the target instead.
          const np = normalize(finalPath)
          if (np && !seen.has(np)) { seen.add(np); queue.push(np) }
          continue
        }
        await savePage(p, html)
        for (const m of html.matchAll(/\bhref="([^"]+)"/g)) {
          const href = m[1].replace(/&amp;/g, "&")
          const np = normalize(href)
          if (np && !seen.has(np)) { seen.add(np); queue.push(np) }
        }
        for (const m of html.matchAll(/\b(?:href|src|content)="(\/(?!_next\/)[^"?#]+\.[a-z0-9]{2,5})(?:\?[^"]*)?"/gi)) {
          assetRefs.add(m[1])
        }
        if (++done % 25 === 0) console.log(`  ${done} pages, ${queue.length} queued`)
      } catch (e) {
        failed.push(`ERR ${p}: ${e.message}`)
      }
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker))
  return { done, failed }
}

async function exists(f) { return fs.stat(f).then(() => true, () => false) }

async function main() {
  console.log(`snapshot ${SITE} -> ${OUT}`)
  await fs.rm(OUT, { recursive: true, force: true })
  await fs.mkdir(OUT, { recursive: true })

  // public/ first, pages over it.
  await fs.cp(path.join(ROOT, "public"), OUT, { recursive: true })
  await fs.cp(path.join(ROOT, ".next-static", "static"), path.join(OUT, "_next", "static"), { recursive: true })

  const { done, failed } = await crawl()

  // Generated route files (icon.png, opengraph-image.jpg, ...) not in public/.
  for (const ref of assetRefs) {
    const f = path.join(OUT, ...decodeURIComponent(ref).split("/").filter(Boolean))
    if (await exists(f)) continue
    const res = await fetch(SITE + ref)
    if (!res.ok) { failed.push(`${res.status} asset ${ref}`); continue }
    await fs.mkdir(path.dirname(f), { recursive: true })
    await fs.writeFile(f, Buffer.from(await res.arrayBuffer()))
  }

  // 404 page.
  const nf = await fetch(`${SITE}/${CC}/__snapshot_not_found__`)
  await fs.writeFile(path.join(OUT, "404.html"), rewrite(await nf.text()))

  // Root: send visitors to the default country, same as the middleware.
  await fs.writeFile(path.join(OUT, "index.html"),
    `<!DOCTYPE html><meta charset="utf-8"><title>Delfee</title>` +
    `<meta http-equiv="refresh" content="0; url=/${CC}"><script>location.replace("/${CC}"+location.search+location.hash)</script>` +
    `<a href="/${CC}">Continue</a>`)

  await fs.writeFile(path.join(OUT, ".htaccess"), htaccess())

  console.log(`\n${done} pages saved to ${OUT}`)
  if (failed.length) console.log(`${failed.length} not saved:\n  ` + failed.join("\n  "))
}

function htaccess() {
  return `# Static Delfee storefront (generated by scripts/static-snapshot.mjs)
Options -MultiViews -Indexes
DirectoryIndex index.html
# Pages live at /in/store/index.html but are linked as /in/store.
DirectorySlash Off
ErrorDocument 404 /404.html

<IfModule mod_rewrite.c>
RewriteEngine On

# Next.js asks for RSC payloads on client navigation and prefetch. There is
# no server here, so refuse them; the router then does a normal page load.
RewriteCond %{HTTP:RSC} =1
RewriteRule ^ - [R=404,L]

RewriteRule ^$ /${CC} [R=302,L]

# Old category handles (same as next.config.js redirects).
RewriteRule ^([a-z]{2})/categories/bracelets-bangles/?$ /$1/categories/bracelets [R=301,L]
RewriteRule ^([a-z]{2})/categories/necklaces-pendants/?$ /$1/categories/necklaces [R=301,L]
RewriteRule ^([a-z]{2})/categories/necklace/?$ /$1/categories/necklaces [R=301,L]
RewriteRule ^([a-z]{2})/categories/rakhi/?$ /$1/categories/rakhis [R=301,L]

# /in/store -> /in/store/index.html; also accept a trailing slash.
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME}/index.html -f
RewriteRule ^(.+?)/?$ $1/index.html [L]
</IfModule>

<IfModule mod_headers.c>
<If "%{REQUEST_URI} =~ m#^/_next/static/#">
  Header set Cache-Control "public, max-age=31536000, immutable"
</If>
</IfModule>

<IfModule mod_deflate.c>
AddOutputFilterByType DEFLATE text/html text/css application/javascript image/svg+xml
</IfModule>
`
}

main().catch((e) => { console.error(e); process.exit(1) })

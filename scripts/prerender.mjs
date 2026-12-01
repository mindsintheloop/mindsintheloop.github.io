// Renders the React app to static HTML and injects it (plus FAQ JSON-LD) into dist/index.html.
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const dist = path.join(root, "dist")
const { render, faqSchema } = await import(pathToFileURL(path.join(root, "dist-ssr/entry-server.js")).href)

const file = path.join(dist, "index.html")
let html = fs.readFileSync(file, "utf8")
const appHtml = render()
const faq = `<script type="application/ld+json">${JSON.stringify(faqSchema())}</script>`

if (!html.includes("<!--app-html-->")) throw new Error("index.html is missing the <!--app-html--> placeholder")
html = html.replace("<!--app-html-->", appHtml).replace("<!--faq-schema-->", faq)
fs.writeFileSync(file, html)
fs.writeFileSync(path.join(dist, "404.html"), html)
fs.rmSync(path.join(root, "dist-ssr"), { recursive: true, force: true })
console.log(`Prerendered ${(appHtml.length / 1024).toFixed(1)} KB of HTML into dist/index.html`)

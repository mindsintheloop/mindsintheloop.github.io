# mindsintheloop.dev

Marketing site for **mindsintheloop**: AI engineers who work alongside client teams or deliver on their own, with humans in the loop.

Stack: Vite, React, TypeScript, Tailwind CSS v4 and shadcn/ui (Base UI). The page is **prerendered to static HTML** at build time, so search engines and AI answer engines see the full content without running JavaScript.

## Local development

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs static site to dist/
npm run preview    # serve dist/ at http://localhost:4173
```

## Where things live

| What | File |
| --- | --- |
| All page copy (nav, engagement models, capabilities, sectors, FAQ) | `src/content.ts` |
| Page layout and sections | `src/App.tsx` |
| Logo component | `src/components/logo.tsx` |
| Theme colours (light blue) | `src/index.css` (`:root` block) |
| Title, meta tags, Open Graph, JSON-LD schema | `index.html` |
| FAQ schema (generated from `src/content.ts`) | `src/entry-server.tsx` |
| robots.txt, sitemap.xml, llms.txt, CNAME, icons | `public/` |
| Logo wordmark SVG, social image source | `brand/` |

To regenerate `public/og-image.png` after editing `brand/og.html`, open the file in a browser at 1200×630 and take a screenshot.

---

## Deploying to GitHub Pages at mindsintheloop.dev

### 1. Create the repository and push

Create an empty repository on GitHub (for example `mindsintheloop-site`). Do not add a README or a licence there. Then run:

```bash
cd /home/ubuntu/mindsintheloop
git init -b main
git add .
git commit -m "Initial mindsintheloop.dev site"
git remote add origin git@github.com:<your-github-user-or-org>/mindsintheloop-site.git
git push -u origin main
```

`sample.html` is listed in `.gitignore`, so it is not pushed.

### 2. Turn on GitHub Pages with Actions

1. In the repo, go to **Settings → Pages**.
2. Under **Build and deployment → Source**, pick **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` runs on every push to `main`. It builds the site and publishes `dist/`. You can follow it on the **Actions** tab.

### 3. Verify the domain (recommended)

Verifying the domain stops anyone else from claiming it on GitHub Pages.

1. Go to your GitHub **profile or organization Settings → Pages → Add a domain** and enter `mindsintheloop.dev`.
2. GitHub gives you a TXT record, `_github-pages-challenge-<owner>.mindsintheloop.dev`. Add it at your DNS provider, then click **Verify**.

### 4. Set up DNS at your domain registrar

Add these records for the apex domain `mindsintheloop.dev`:

| Type | Host / Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |
| CNAME | `www` | `<your-github-user-or-org>.github.io` |

Remove any other A, AAAA or ALIAS records on `@`, such as registrar parking pages. If your DNS is on Cloudflare, set these records to **DNS only** (grey cloud) until GitHub has issued the certificate.

### 5. Connect the custom domain

1. In the repo, go to **Settings → Pages → Custom domain**, enter `mindsintheloop.dev` and click **Save**. The `public/CNAME` file already contains this domain, so it stays set after each deploy.
2. Wait for the DNS check to pass. This usually takes a few minutes and can take up to 24 hours.
3. Tick **Enforce HTTPS** once it becomes available.

> **Note:** browsers always load `.dev` domains over HTTPS, because the whole TLD is on the HSTS preload list. The site won't open until GitHub has issued the TLS certificate. A "connection not private" error during the first minutes to hours is normal. Wait, then check again.

Check DNS from a terminal:

```bash
dig mindsintheloop.dev +short        # should list the four 185.199.x.153 addresses
dig www.mindsintheloop.dev +short    # should point to <owner>.github.io
```

### 6. After go-live: search and AI visibility

- **Google Search Console**: add `https://mindsintheloop.dev` as a property, verify it with a DNS TXT record, and submit `https://mindsintheloop.dev/sitemap.xml`.
- **Bing Webmaster Tools**: import the site from Search Console. Bing data also feeds Copilot and other AI assistants.
- Test the structured data at <https://search.google.com/test/rich-results> and <https://validator.schema.org>.
- Test link previews with LinkedIn's Post Inspector.
- Update `<lastmod>` in `public/sitemap.xml` whenever the content changes.

### Updating the site

Edit the files, then run:

```bash
git add . && git commit -m "Update copy" && git push
```

GitHub Actions rebuilds and redeploys the site automatically, usually within a minute or two.

---

## Preview on microk8s (home.mindsintheloop.dev)

The `Dockerfile` builds the site and serves it with unprivileged nginx on port 8080. The manifests are in `deploy/k8s/preview.yaml`: Deployment, Service, Traefik HTTPS-redirect and `noindex` middlewares, and an Ingress with a Let's Encrypt cert from the `letsencrypt-prod` ClusterIssuer.

Build with Kaniko in the cluster, push to the local registry and roll out:

```bash
cd /home/ubuntu/mindsintheloop
TAG=preview-$(date +%Y%m%d%H%M)
REG=registry.schoolapp-registry.svc.cluster.local:5000   # same registry as localhost:32000
tar --exclude=node_modules --exclude=dist --exclude=dist-ssr --exclude=sample.html --exclude=.git -czf - . | \
microk8s kubectl run kaniko-$TAG -n mindsintheloop -i --rm --restart=Never --quiet \
  --image=gcr.io/kaniko-project/executor:v1.23.2 \
  --overrides="{\"spec\":{\"containers\":[{\"name\":\"kaniko\",\"image\":\"gcr.io/kaniko-project/executor:v1.23.2\",\"stdin\":true,\"stdinOnce\":true,\"args\":[\"--context=tar://stdin\",\"--destination=$REG/mindsintheloop-site:$TAG\",\"--insecure\",\"--skip-tls-verify\",\"--cache=false\"]}]}}"

microk8s kubectl -n mindsintheloop set image deploy/mindsintheloop-site web=localhost:32000/mindsintheloop-site:$TAG
microk8s kubectl -n mindsintheloop rollout status deploy/mindsintheloop-site
```

Remove the preview: `microk8s kubectl delete ns mindsintheloop`

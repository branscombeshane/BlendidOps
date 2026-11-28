# BlendidOps

**Blendid Operations**, Blendid's own website, at **ops.blendid.co.za** (GitHub Pages, public). Since 28 Nov 2026 it is
separate from the Daily Fruit site: its own sign-in (name + password), its own Admin, and it talks only to the Blendid
Manufacturing app (private repo). `site/` is the whole site; `.github/workflows/pages.yml` publishes it on every push to
`main`. Never put server code, settings, passwords or keys in this repo.

One-time (done): Settings > Pages > Source = GitHub Actions, Custom domain = ops.blendid.co.za, Enforce HTTPS; DNS `ops`
CNAME -> `branscombeshane.github.io`.

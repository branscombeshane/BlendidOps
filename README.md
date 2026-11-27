# BlendidOps

Serves the Packing & Production app at **ops.blendid.co.za** (GitHub Pages, public). The app itself lives in `branscombeshane/DailyFruitPckPrd`; `.github/workflows/mirror.yml` copies it every 15 minutes (or on demand) and publishes it here. Never edit app files here and never put private code, settings or keys in this repo.

One-time: Settings > Pages > Source = GitHub Actions, Custom domain = ops.blendid.co.za, Enforce HTTPS; DNS `ops` CNAME -> `branscombeshane.github.io`.

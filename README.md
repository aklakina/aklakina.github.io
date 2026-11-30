# aklakina.github.io

Personal portfolio of Levente László Papp: focus areas, open source contributions, projects and
experience. Plain HTML, CSS and a few lines of JavaScript; no build step.

## Editing

All content is in `index.html`. Contributions are `<li data-state="merged|open">` entries grouped by
upstream repository; the filter buttons use the `data-state` attribute.

## Local preview

```sh
python -m http.server 8000
```

## Deployment

`.github/workflows/pages.yml` publishes the site to GitHub Pages on every push to `master`
(repository settings: Pages → Source: GitHub Actions).

# RxStack

Source for the RxStack website, served by GitHub Pages at https://rxstack-co.github.io.

A dependency-free static site: no build step.

```
index.html          page content, meta tags and JSON-LD structured data
404.html            branded not-found page
robots.txt          crawler rules + sitemap pointer
sitemap.xml         sitemap (update <lastmod> when content changes)
site.webmanifest    web app manifest
assets/styles.css   design (CSS variables at the top control the palette)
assets/main.js      nav, scroll reveal, progress bar, contact form
assets/logo/        logo SVG + PNG exports, social-share image (og.png)
assets/fonts/       self-hosted Space Grotesk, Inter, JetBrains Mono
```

## Preview locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Editing

- Copy lives in `index.html`. Contact details appear in the JSON-LD block, the contact section, the footer and the form handler in `assets/main.js`.
- The contact form opens the visitor's email app (`mailto:`) because GitHub Pages has no backend.
- If the site moves to a custom domain, update the canonical URL, `og:` URLs, JSON-LD and `sitemap.xml`/`robots.txt`.

## Logo

`assets/logo/` holds the brand assets: `logo.svg` (horizontal lockup), `logo-on-dark.svg`, `mark.svg` (the lime X tile) plus PNG exports. The wordmark is converted to outlines, so the SVGs don't need any font installed. Colours: ink `#0e0e0c`, paper `#f4f1ea`, lime `#c8ff2e`.

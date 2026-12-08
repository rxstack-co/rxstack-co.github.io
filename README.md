# RxStack

Source for the RxStack website, served by GitHub Pages at https://rxstack-co.github.io.

A dependency-free static site: no build step.

```
index.html          page content
assets/styles.css   design (CSS variables at the top control the palette)
assets/main.js      nav, scroll reveal, hero terminal
assets/favicon.svg
```

## Preview locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Editing

All copy lives in `index.html`. Change colours in the `:root` block of `assets/styles.css`.

## Logo

`assets/logo/` holds the brand assets: `logo.svg` (horizontal lockup), `logo-on-dark.svg`, `mark.svg` / `mark-lime.svg` (the X badge) plus PNG exports. The wordmark is converted to outlines, so the SVGs don't need any font installed. Colours: ink `#0e0e0c`, paper `#f4f1ea`, lime `#c8ff2e`.

# PeaC Berlin website

Website for **PeaC – People and Code**, a low-AI unconference in Berlin, 21–22 May 2027.

SvelteKit 3 + Svelte 5, fully prerendered with `adapter-static`. No CMS, no tracking, fonts self-hosted.

## Develop

```sh
pnpm install
pnpm dev        # http://localhost:5173
pnpm check      # svelte-check / types
pnpm build      # static site in ./build
pnpm preview    # serve the build
```

## Where things live

| What | Where |
| --- | --- |
| Event facts (dates, capacity, venue, contact, repo link) | `src/lib/content.ts` → `site` |
| Schedule, sponsoring packages, sample sessions, rooms | `src/lib/content.ts` |
| Design tokens (colours, type scale, spacing) | `src/app.css` |
| Components (header, footer, pixel motif, wiki card, …) | `src/lib/components/` |
| Pages | `src/routes/*/+page.svelte` |
| Chrome / oil-slick artwork | `src/lib/assets/art/*.jpg` |
| Artwork renderer | `tools/chrome-lab/index.html` |

Undecided values in `site` are `null` and render as "TBA" or a "coming soon" note
(`venue`, `contactEmail`, `repoUrl`). Fill them in and the pages update.

## Before going live

- [ ] Imprint (`/imprint`) and privacy (`/privacy`) need the real legal details
- [ ] `site.contactEmail`, `site.repoUrl`, `site.venue`
- [ ] Absolute `og:image` URL once the domain exists (`src/lib/components/Seo.svelte`)
- [ ] Replace the photo placeholders (`PhotoPlaceholder`) with real event photos
- [ ] Remove the "Draft site" bar in `src/lib/components/Header.svelte`

## Artwork

All chrome and oil-slick images are real-time renders (three.js, physically based
material with thin-film iridescence, procedural studio light). No image generators.

To make new ones, open `tools/chrome-lab/index.html` in a browser (or serve the folder,
e.g. `python3 -m http.server`), pick a preset, adjust, export a PNG, and convert it to JPEG:

```sh
magick render.png -quality 90 -sampling-factor 4:4:4 src/lib/assets/art/name.jpg
```

`<enhanced:img>` generates AVIF/WebP and responsive sizes at build time.
Renders use `#E8E9EC` as background for framed images and `#F3F5F1` (page colour)
for images that should blend into the page.

## Licenses

- Code of conduct: adapted from the [Berlin Code of Conduct](https://berlincodeofconduct.org/), CC BY-SA 4.0.
- Wikipedia quote on the unconference card: CC BY-SA 4.0, linked to the article.

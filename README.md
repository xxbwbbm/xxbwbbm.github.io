# xxbwbbm.github.io

Portfolio of Huỳnh Châu Anh Khoa, built with [Astro](https://astro.build). English at `/`, Vietnamese at `/vi/`.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static files in dist/
```

## Edit it

| What | Where |
|---|---|
| Text, links, skills, certificates | `src/data/site.ts` |
| Projects | `src/data/projects.ts`, images in `src/assets/projects/` |
| Colours and layout | `src/styles/global.css` |

A `null` value shows as "Not available yet" / "Chưa có". Replace it with the real text in both languages.
For the CV, put the file at `public/cv.pdf` and set `links.cv` to `'/cv.pdf'`.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`. In **Settings > Pages**, Source must be **GitHub Actions**.

The original site is kept on the branch `archive/v1-original`.

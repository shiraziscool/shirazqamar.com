# shirazqamar.com staging portfolio

Fresh Astro + Cloudflare Pages test project for the next version of `shirazqamar.com`.

## Stack

- Astro static site
- Tailwind CSS v4 through the Astro/Vite integration
- Markdown/MDX content collections for posts and projects
- Pages CMS configuration via `.pages.yml`
- Sitemap and robots output
- Optional Cloudflare Web Analytics through `PUBLIC_CLOUDFLARE_WEB_ANALYTICS_TOKEN`

## Local development

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
npm run preview
```

## Cloudflare Pages settings

- Project name: `shirazqamar.com`
- Build command: `npm run build`
- Output directory: `dist`
- Production branch: `main`

Do not connect the live `shirazqamar.com` custom domain until Shiraz explicitly approves DNS changes.

## Editing content

Blog posts live in `src/content/posts`.
Projects live in `src/content/projects`.
Uploads live in `public/uploads`.

After the GitHub repository is connected, Pages CMS can edit the same content using `.pages.yml`.

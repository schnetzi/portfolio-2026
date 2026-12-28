# paul.schnetzinger.at

Portfolio built with Nuxt 4 as a static site. Visitors only get HTML and CSS, no JavaScript.

- Text: Storyblok space 100825, story `portfolio`. `npm run dev` shows drafts, a generated site shows published content.
- Section titles, photo and `public/share.png`: in this repository
- Project figures: `BookingCalendar` and `RedactionFigure` in `app/components`, assigned by Storyblok id in `WorkProject.vue`
- Design and content rules: `design.md`

## Setup

```bash
npm install
cp .env.example .env # add the Storyblok access token
npm run dev
```

The preview in the Storyblok editor needs HTTPS: run `npm run dev -- --https` and open https://localhost:3000 once to accept the certificate.

## Checks

```bash
npm run lint
npm run typecheck
npm run generate # static site in .output/public
npm test         # checks the source and the generated site against the content rules
```

## Deployment

Publishing a GitHub release generates the site and copies it to the server (`.github/workflows/deploy.yml`).
Old files in `_nuxt/` stay on the server, because the cache of the host can serve an old page long after a release. They are small and do not need to be cleaned up.

The pages are static, so published changes in Storyblok need a new deployment, but no new release. Start it on GitHub under Actions → Production Deployment → Run workflow, or with:

```bash
gh workflow run deploy.yml
```

This builds the latest release with the current text. Code on `main` that is not released yet stays out.

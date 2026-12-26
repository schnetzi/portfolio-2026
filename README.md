# paul.schnetzinger.at

Portfolio built with Nuxt 4. Content comes from Storyblok (space 100825), the design rules are in `design.md`.

## Setup

```bash
npm install
cp .env.example .env # add the Storyblok access token
npm run dev
```

`npm run dev` shows draft content, a generated site shows published content.

## Checks

```bash
npm run lint
npm test
npm run generate # static site in .output/public
```

## Deployment

Publishing a GitHub release generates the site and copies it to the server (`.github/workflows/deploy.yml`).
Content changes in Storyblok also need a new deployment, because the pages are static.

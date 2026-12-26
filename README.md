# QuantaX • QuntaX website

[GitHub Pages](https://jerome-prakash-l.github.io/QuantaX/) · [Vercel](https://quntax.vercel.app/) · [Project report](REPORT.md)

Explore a draggable 3D X, ten services, five interactive concept projects and a [video editing demo](https://jerome-prakash-l.github.io/QuantaX/services/video-editing/).

## Local setup

Use Node.js 22. Run `npm ci` and `npm run dev`, then visit http://localhost:3000.

Run `npm run typecheck` and `npm run build` to check the application. Start the production server with `npm start`.

## Publishing

Pushes to main run [GitHub Actions](.github/workflows/pages.yml). The command `npm run build:pages` exports the website into out/ for the /QuantaX/ path. Deploy the full application separately on Vercel to update the inquiry API.

Copy .env.example to .env.local for local configuration. Keep tokens and inquiry records private.

# Fateen portfolio

Run `npm install` then `npm run dev`. Build with `npm run build`.

The production origin defaults to `https://freelance.fateen.dev`. Set `VITE_SITE_URL` when building for another origin. The build creates route-specific HTML metadata, a sitemap and `robots.txt`. `seo-routes.json` is the source of truth for the indexable pages; legacy archive pages are excluded from indexing. Canonicals and sitemap entries use trailing slashes to match the production host's route redirects.

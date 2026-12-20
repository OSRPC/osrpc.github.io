# osrpc.github.io
Official public website for Open Parkinson’s Research (OSRPC). Open science, collaboration and AI-assisted research.

## Visitor analytics

Cookie-free aggregate analytics uses GoatCounter. Dashboard: https://osrpc.goatcounter.com/
(sign in with the project account). All public HTML pages load `/analytics.js`.

Before the first deployment, a human must create and verify the GoatCounter account,
confirm its actual account name, keep the dashboard private and individual pageview
collection disabled. If the chosen account name differs from `osrpc`, update the
endpoint in `analytics.js` and this dashboard link before deploying.

Counts begin on activation; there is no historical website traffic import. Visitor
estimates use the provider's short sessions and are not lifetime distinct people.
See `privacy.html` for collection details and scope.

When adding a page, include `<script defer src="/analytics.js"></script>`, add the
public path to the allowlist in `analytics.js`, and link to `/privacy.html`.


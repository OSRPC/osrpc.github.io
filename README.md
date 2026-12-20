# osrpc.github.io
Official public website for Open Parkinson’s Research (OSRPC). Open science, collaboration and AI-assisted research.

## Visitor analytics

Cookie-free aggregate analytics uses GoatCounter. Dashboard: https://osrpc.goatcounter.com/
(sign in with the project account). All public HTML pages load `/analytics.js`.

The project account was registered by the owner and its email verified on
20 December 2026. The dashboard is private and individual pageview collection
is disabled. Keep these settings when maintaining the account.

`osrpc-goatcounter.js` is the ISC-licensed provider script hosted with the site.
Its provenance and license are in the file header. The only functional change
removes the provider's raw URL query field, in addition to the public path and
referrer restrictions in `analytics.js`. Preserve this change on upgrades.

Counts begin on activation; there is no historical website traffic import. Visitor
estimates use the provider's short sessions and are not lifetime distinct people.
See `privacy.html` for collection details and scope.

When adding a page, include `<script defer src="/analytics.js"></script>`, add the
public path to the allowlist in `analytics.js`, and link to `/privacy.html`.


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


## Research library

`library.html` provides the English resource directory, GEO dataset discovery and publication metadata search. `library.js` retrieves only the pinned public snapshot from the OSRPC research repository (`82b8c631f70358d863aac52bc5950b31e22d6d02`); it does not fetch participant records or full-text articles. Publication shards are gzip-compressed JSON and use browser DecompressionStream. Browsers without it retain provider and download links. Update the source revision, visible counts and retrieval notes together when refreshing the catalogue. Search terms are filtered locally and never sent to visitor analytics.

## Imaging and neuron research

`imaging.html` adds MRI, PET/DaT-SPECT and human neural culture figures, with original source-specific licences and credits in the research repository at `evidence/imaging/media-credits.json`. Figures are unmodified; no raw or controlled patient records are hosted. The page links 18 additional OpenNeuro descriptions, the imaging reading subset, and a clinic discussion guide. It is linked from the homepage and library, listed in the sitemap and included in the existing analytics path allowlist.

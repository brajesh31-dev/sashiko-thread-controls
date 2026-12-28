# Verification and evidence

Candidate six controls, fixed target240. No live/hosted verification asserted until actual successful runs and direct route checks.

## Local gates

`npm run check` checks registered native tags, syntax, exact embedded original or separately verified runtime-size artwork, per-control typed exports, source provenance, canonical routes, private manifest and absence of runtime networking, storage, clipboard/audio dependencies. It runs actual isolated class state model verification against independent mathematical oracles, with inert DOM stubs only. These tests are not Chromium geometry tests. `python provenance/folio-a/check-crops.py` compares exact decoded RGBA regions with independent lossless WebP bytes. `python provenance/folio-a/check-runtime.py` independently verifies exact derivative pixels, original/runtime hashes, alpha boundary IoU and DPR2 composite comparisons. See [runtime sizing](RUNTIME-ART.md).

## Actual hosted native gate

Pinned Playwright development dependency uses existing authorized Chrome executable (CHROMIUM_PATH), no browser installer. Six jobs: 930/390/320 CSS pixels × no-preference/reduce. [Browser fixture](../tests/browser-a.mjs) checks exact real form JSON, native keyboard, touch/pointer path interaction, actual SVG dash and polyline state, actual fold/button geometry, CSS paint order, spool rotation, independent disabled companion, native reset, no page errors and overflow. [Strict type fixture](../tests/types-a.ts) checks actual declarations and expected type errors; actual compilation occurs in hosted gate.

## Deployment

[Pages workflow](../.github/workflows/pages.yml) requires static, strict TypeScript and all six browser jobs before upload. Artifact name includes run ID and actual upload attempt; separate deploy job consumes exact output artifact name/ID. A bounded two-consecutive-read visibility check rejects duplicates, expiry and wrong run/commit with least privilege, then official deploy action still performs its own check. No bypass or alternate transport. [CodeQL](../.github/workflows/codeql.yml) is pinned and separate.

After deployment, verify actual HTTP200 byte-exact canonical collection, all six demos, six standalone modules, shared scripts/style/sitemap/robots and genuine unknown-route custom404. Inspect two actual native controls visually. Record exact source commit/run IDs and open alerts. Do not conflate local candidate checks with a live release.

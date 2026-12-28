# Verification and evidence

Twelve implemented, six Folio A controls verified live, fixed target240. Six additional Folio B controls await hosted strict TypeScript and actual browser/Pages verification. Prior A hosted and interactive browser verification passed; independent direct byte-wide HTTP/404 checks remain separately deferred.

## Local gates

`npm run check` checks registered native tags, syntax, exact embedded original or separately verified runtime-size artwork, per-control typed exports, source provenance, canonical routes, private manifest and absence of runtime networking, storage, clipboard/audio dependencies. It runs actual isolated class state model verification against independent mathematical oracles, with inert DOM stubs only. These tests are not Chromium geometry tests. `python provenance/folio-a/check-crops.py` compares exact decoded RGBA regions with independent lossless WebP bytes. `python provenance/folio-a/check-runtime.py` independently verifies exact derivative pixels, original/runtime hashes, alpha boundary IoU and DPR2 composite comparisons. See [runtime sizing](RUNTIME-ART.md).

## Actual hosted native gate

Pinned Playwright development dependency uses existing authorized Chrome executable (CHROMIUM_PATH), no browser installer. Six jobs: 930/390/320 CSS pixels × no-preference/reduce. [Browser fixture](../tests/browser-a.mjs) checks exact real form JSON, native keyboard, touch/pointer path interaction, actual SVG dash and polyline state, actual fold/button geometry, CSS paint order, spool rotation, independent disabled companion, native reset, no page errors and overflow. [Strict type fixture](../tests/types-a.ts) checks actual declarations and expected type errors; actual compilation occurs in hosted gate.

## Deployment

[Pages workflow](../.github/workflows/pages.yml) requires static, strict TypeScript and all six browser jobs before upload. Artifact name includes run ID and actual upload attempt; separate deploy job consumes exact output artifact name/ID. A bounded two-consecutive-read visibility check rejects duplicates, expiry and wrong run/commit with least privilege, then official deploy action still performs its own check. No bypass or alternate transport. [CodeQL](../.github/workflows/codeql.yml) is pinned and separate.

After deployment, independent byte-exact HTTP checks of all routes/assets and genuine unknown-route custom404 are desirable but deferred for this checkpoint due host access boundary. Two actual native controls were independently inspected in the browser. Record exact source commit/run IDs and open alerts. Do not conflate local candidate checks with a live release.

## Native API regression discovered by strict compilation

Initial exact source `b2a7569d0635fe3f994ef01d00ffebd6e386ddb1` [hosted native run](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52372070696) completed all six actual Chrome viewport/motion jobs successfully but TypeScript rejected the hoop action named `append(i:number)` because it shadowed inherited HTMLElement.append(...nodes). Deployment was skipped. The corrected local interface is `appendEyelet(i:number)`; inherited native append is tested directly with a Node and string and leaves model state intact, while strict TypeScript now checks both API shapes. Local static and model gates passed; the subsequent corrected hosted strict compilation and deployment passed at the exact source revision recorded below. No artwork/runtime derivative, other control behavior, or deployment gate was changed.


## Actual repaired source hosted verification

At exact repaired source revision `9ef663de3923ca094d82552c375f3eaa9033728a`, [Pages and native verification](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52372805648) passed static checks, strict TypeScript and all six actual Chrome viewport/motion jobs (930/390/320 CSS pixels × normal/reduced motion), including the repaired native HTMLElement.append/appendEyelet contract and official Pages deployment. [CodeQL](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52372805651) passed. The [live interactive gallery](https://brajesh31-dev.github.io/sashiko-thread-controls/) and deployed demos were independently opened in the actual browser. Running Stitch Seam default length8/gap5 displayed64 covered; keyboard End length15/gap5 displayed75; gap Home length15/gap2 displayed90 with actual native form `{length:15,gap:2}`; reset restored length8/gap5 and64. Embroidery Hoop Path default [0,2,4] displayed3 points/87.7; Eyelet6 append gave [0,2,4,5], 4 points/111.5; Close set true and168.8; Undo reopened with closed false and111.5; reset restored3 points/87.7. Four actual security alert lists were empty; main only, no open PRs or issues, 16 topics, Discussions, website and auto-delete setting confirmed. Six distinct controls are implemented and verified live, fixed target240. Independent byte-wide direct HTTP verification of all routes and exact custom404 is deferred due the environment's host access boundary; no exact HTTP byte/404 result is asserted. Actual hosted execution and independently observed interactive browser behavior are separate evidence. This is a verified source preview, not license, release or registry availability.

## Folio B local verification

All original A mechanism files, art, type declarations, demos and dedicated guides remain exact. [Folio B](FOLIO-B.md) contains six additional native contracts. [Source-model oracle](../tests/model-b.mjs) checks 1,564 actual isolated state combinations, [strict type fixture](../tests/types-b.ts) checks actual declared APIs and inherited native append/matches, and [native browser fixture](../tests/browser-b.mjs) requires actual mobile touch/keyboard, SVG geometry, reversible model state, form values, disabled companion/reset and reduced motion. Full local static and both model gates passed; B hosted execution pending.


## Folio A final metadata verification and Folio B boundary

Exact final A source `c80516ff83222f1d8cc5087d5470bd3497c3fadf` passed [native/Pages](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52377815526) and [CodeQL](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52377815385). Actual live gallery and About displayed six/240; website, 16 topics, Discussions and auto-delete confirmed. Initial live native interactions and zero open alert lists were previously observed. Independent direct byte-wide HTTP verification remains deferred due environment access boundary, no bypass or exact byte/404 claim. Folio B brings the local source count to12, six previously verified live until actual hosted verification.

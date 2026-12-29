# Sashiko Thread Controls

![Original indigo workshop hoop](assets/sashiko-a-embroidery-hoop-path.webp)

**A seam is a state.** Fifty-four independent native textile-inspired instruments extend a fixed target of 240. The collection is an original fictional material study, not a claim of an authentic historical textile artifact or instructions for real craft fabrication. The Japanese textile term is used as broad inspiration for indigo, stitching and repair, without copying cultural artifacts or protected designs.

**Source-preview status:** Fifty-four implemented and verified live through Folio I. 240 is the fixed target, never a completed count. Private manifest, unlicensed; no public package or release availability.

## Contents

- [Catalogue](#catalogue)
- [Integration](#integration)
- [Native state and workflow](#native-state)
- [Design and original material](DESIGN.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Local source usage](docs/INSTALL.md)
- [Native API](docs/API.md)
- [Troubleshooting](docs/TROUBLESHOOTING.md)
- [Accessibility](docs/ACCESSIBILITY.md)
- [Testing](docs/TESTING.md)
- [Privacy and security](docs/PRIVACY.md)
- [Release boundary](docs/RELEASE.md)
- [Contribution](CONTRIBUTING.md)

## Catalogue

| Instrument | Actual contract | Standalone | Runtime |
| --- | --- | --- | --- |
| [Running Stitch Seam](controls/sashiko-running-stitch-seam/README.md) | Actual stitch length and gap change a visible dashed seam on indigo fabric, with a separate moving needle. | [Demo](demos/sashiko-running-stitch-seam/index.html) | [JS](controls/sashiko-running-stitch-seam/index.js) |
| [Pleat Fold Rack](controls/sashiko-pleat-fold-rack/README.md) | Adjust six possible independent folds and toy take-up depth; visible finished width and actual remaining units respond. | [Demo](demos/sashiko-pleat-fold-rack/index.html) | [JS](controls/sashiko-pleat-fold-rack/index.js) |
| [Weave Interlacer](controls/sashiko-weave-interlacer/README.md) | Actual 4×4 interlacing matrix with visible over/under ordering of independent textile ribbons, pattern and phase. | [Demo](demos/sashiko-weave-interlacer/index.html) | [JS](controls/sashiko-weave-interlacer/index.js) |
| [Button Spacing Placket](controls/sashiko-button-spacing-placket/README.md) | Evenly space independently rendered buttons on a physical indigo placket, using exact count and inset. | [Demo](demos/sashiko-button-spacing-placket/index.html) | [JS](controls/sashiko-button-spacing-placket/index.js) |
| [Embroidery Hoop Path](controls/sashiko-embroidery-hoop-path/README.md) | Select an ordered route through eight eyelet points on an indigo hoop, actual thread polyline and length with undo. | [Demo](demos/sashiko-embroidery-hoop-path/index.html) | [JS](controls/sashiko-embroidery-hoop-path/index.js) |
| [Spool Winder](controls/sashiko-spool-winder/README.md) | A bounded manual winding model with a genuinely moving separate bobbin, exact full layers and remaining turns. | [Demo](demos/sashiko-spool-winder/index.html) | [JS](controls/sashiko-spool-winder/index.js) |
| [Motif Phase Register](controls/sashiko-motif-phase-register/README.md) | Align two actual repeating graphic motif strips; normalized phase and nearest signed alignment are derived from one period. | [Demo](demos/sashiko-motif-phase-register/index.html) | [JS](controls/sashiko-motif-phase-register/index.js) |
| [Hem Allowance Profile](controls/sashiko-hem-allowance-profile/README.md) | Four contiguous toy edge segments have independent inset depths, actual stepped silhouette and exact retained area. | [Demo](demos/sashiko-hem-allowance-profile/index.html) | [JS](controls/sashiko-hem-allowance-profile/index.js) |
| [Thread Color Splice](controls/sashiko-thread-color-splice/README.md) | Ordered 24-unit thread segments with actual proportional color spans, split, recolor, adjacent merge and one-step undo. | [Demo](demos/sashiko-thread-color-splice/index.html) | [JS](controls/sashiko-thread-color-splice/index.js) |
| [Notch Register Strips](controls/sashiko-notch-register-strips/README.md) | Two independent original strips with actual discrete notch correspondence, signed offset and bounded match tolerance. | [Demo](demos/sashiko-notch-register-strips/index.html) | [JS](controls/sashiko-notch-register-strips/index.js) |
| [Miter Border Sampler](controls/sashiko-miter-border-sampler/README.md) | Actual inset border area and two distinct corner seam geometries on an original fictional rectangular cloth. | [Demo](demos/sashiko-miter-border-sampler/index.html) | [JS](controls/sashiko-miter-border-sampler/index.js) |
| [Thread Ply Twist](controls/sashiko-thread-ply-twist/README.md) | Two actual sinusoidal graphic strands with signed turns, phase and computed internal crossing coordinates. | [Demo](demos/sashiko-thread-ply-twist/index.html) | [JS](controls/sashiko-thread-ply-twist/index.js) |
| [Chart Reading Shuttle](controls/sashiko-chart-reading-shuttle/README.md) | Actual row-first and serpentine traversal of a fixed 4×4 symbolic textile chart, moving shuttle and exact coordinate. | [Demo](demos/sashiko-chart-reading-shuttle/index.html) | [JS](controls/sashiko-chart-reading-shuttle/index.js) |
| [Darning Patch Planner](controls/sashiko-darning-patch-planner/README.md) | Place up to three distinct 2×2 patch overlays on a fixed toy defect grid; actual overlapping coverage and reversible last placement. | [Demo](demos/sashiko-darning-patch-planner/index.html) | [JS](controls/sashiko-darning-patch-planner/index.js) |
| [Motif Legend Key](controls/sashiko-motif-legend-key/README.md) | Change a symbol’s visual interpretation without changing its fixed chart identity; actual mapped glyph counts and original index tab. | [Demo](demos/sashiko-motif-legend-key/index.html) | [JS](controls/sashiko-motif-legend-key/index.js) |
| [Selvedge Sampling Rail](controls/sashiko-selvedge-sampling-rail/README.md) | Select every kth fixed slot with a phase offset; actual selected indices, sample count and moving inspection pin. | [Demo](demos/sashiko-selvedge-sampling-rail/index.html) | [JS](controls/sashiko-selvedge-sampling-rail/index.js) |
| [Nested Stitch Expansion Card](controls/sashiko-nested-stitch-expansion-card/README.md) | Two fixed symbolic groups and independent repeat counts expand into a real finite sequence of original textile tokens. | [Demo](demos/sashiko-nested-stitch-expansion-card/index.html) | [JS](controls/sashiko-nested-stitch-expansion-card/index.js) |
| [Colorwork Float Inspector](controls/sashiko-colorwork-float-inspector/README.md) | Inspect a real editable local 4×6 two-tone chart along a row or column; exact run lengths, longest ties and threshold flags. | [Demo](demos/sashiko-colorwork-float-inspector/index.html) | [JS](controls/sashiko-colorwork-float-inspector/index.js) |
| [Corner Stitch Register](controls/sashiko-corner-stitch-register/README.md) | Divide a fictional closed rectangular outline into horizontal and vertical intervals, with unique corner nodes and actual selected ordinal. | [Demo](demos/sashiko-corner-stitch-register/index.html) | [JS](controls/sashiko-corner-stitch-register/index.js) |
| [Patch Edge Match Tray](controls/sashiko-patch-edge-match-tray/README.md) | Four original cloth tiles rotate independently; actual fixed neighbor edge-signature equality and seam matches, no auto solver. | [Demo](demos/sashiko-patch-edge-match-tray/index.html) | [JS](controls/sashiko-patch-edge-match-tray/index.js) |
| [Block Majority Proof](controls/sashiko-block-majority-proof/README.md) | Editable local 6×6 two-tone chart maps each non-overlapping 2×2 block into one real 3×3 majority cell, configurable ties. | [Demo](demos/sashiko-block-majority-proof/index.html) | [JS](controls/sashiko-block-majority-proof/index.js) |
| [Parity Chart Proof](controls/sashiko-parity-chart-proof/README.md) | Editable fictional 4×4 Boolean chart, exact row/column parity flags and intersection candidate only when one odd row and column. | [Demo](demos/sashiko-parity-chart-proof/index.html) | [JS](controls/sashiko-parity-chart-proof/index.js) |
| [Motif Period Finder](controls/sashiko-motif-period-finder/README.md) | Find the smallest exact period dividing12 in a finite editable fictional two-tone sequence, actual repeated groups and moving boundary tab. | [Demo](demos/sashiko-motif-period-finder/index.html) | [JS](controls/sashiko-motif-period-finder/index.js) |
| [Defect Region Inspector](controls/sashiko-defect-region-inspector/README.md) | Actual 4-neighbor connected region labeling of a fictional editable 4×4 marked chart, deterministic sizes/ties and selected region. | [Demo](demos/sashiko-defect-region-inspector/index.html) | [JS](controls/sashiko-defect-region-inspector/index.js) |
| [Stitch Legend Cascade](controls/sashiko-stitch-legend-cascade/README.md) | Collection, panel and cell tone tokens resolve by nearest explicit ancestor with actual origin and clear override. | [Demo](demos/sashiko-stitch-legend-cascade/index.html) | [JS](controls/sashiko-stitch-legend-cascade/index.js) |
| [Window Census Ribbon](controls/sashiko-window-census-ribbon/README.md) | Count marked cells in a bounded nonwrapping window, all possible window counts and ties. | [Demo](demos/sashiko-window-census-ribbon/index.html) | [JS](controls/sashiko-window-census-ribbon/index.js) |
| [Seam Dependency Tickets](controls/sashiko-seam-dependency-tickets/README.md) | Four fictional tickets complete when prerequisites hold and revoke with deterministic downstream invalidation. | [Demo](demos/sashiko-seam-dependency-tickets/index.html) | [JS](controls/sashiko-seam-dependency-tickets/index.js) |
| [Cross-Stitch Pair Ledger](controls/sashiko-cross-stitch-pair-ledger/README.md) | Two independent diagonal bits per cell, exact empty/single/completed counts and selected diagonal. | [Demo](demos/sashiko-cross-stitch-pair-ledger/index.html) | [JS](controls/sashiko-cross-stitch-pair-ledger/index.js) |
| [Motif Permutation Rank](controls/sashiko-motif-permutation-rank/README.md) | Four unique textile tile positions with exact lexicographic rank 0–23 and inverse rank seek. | [Demo](demos/sashiko-motif-permutation-rank/index.html) | [JS](controls/sashiko-motif-permutation-rank/index.js) |
| [Nearest Mark Field](controls/sashiko-nearest-mark-field/README.md) | Editable toy 4×4 marks, selected cell, exact Manhattan minimum and all tied nearest marks. | [Demo](demos/sashiko-nearest-mark-field/index.html) | [JS](controls/sashiko-nearest-mark-field/index.js) |
| [Patch Boundary Register](controls/sashiko-patch-boundary-register/README.md) | Toggle local marked cells on a 4×4 cloth chart; exact exposed unit edges and perimeter including holes and shared edges. | [Demo](demos/sashiko-patch-boundary-register/index.html) | [JS](controls/sashiko-patch-boundary-register/index.js) |
| [Spool Suffix Reservations](controls/sashiko-spool-suffix-reservations/README.md) | Six independent fictional capacity and reserve requests; suffix feasibility, signed slack and unmet units with later-index priority. | [Demo](demos/sashiko-spool-suffix-reservations/index.html) | [JS](controls/sashiko-spool-suffix-reservations/index.js) |
| [Motif Rotation Canonicalizer](controls/sashiko-motif-rotation-canonicalizer/README.md) | Six local symbol tokens, all cyclic shifts and actual lexicographic minimal rotation with every tied offset. | [Demo](demos/sashiko-motif-rotation-canonicalizer/index.html) | [JS](controls/sashiko-motif-rotation-canonicalizer/index.js) |
| [Stitch Orbit Partition](controls/sashiko-stitch-orbit-partition/README.md) | Editable 4×4 local chart, quarter- or half-turn transformation orbits with actual membership and uniformity. | [Demo](demos/sashiko-stitch-orbit-partition/index.html) | [JS](controls/sashiko-stitch-orbit-partition/index.js) |
| [Palette Graduated Threshold Tray](controls/sashiko-palette-graduated-threshold-tray/README.md) | Two strictly ordered cut points classify fixed fictional tone samples into three exact intervals with boundary equality convention. | [Demo](demos/sashiko-palette-graduated-threshold-tray/index.html) | [JS](controls/sashiko-palette-graduated-threshold-tray/index.js) |
| [Fiber Allocation Exchange](controls/sashiko-fiber-allocation-exchange/README.md) | Four local token bins, distinct source/destination and bounded transfer request, exact conservation, rejection and one undo. | [Demo](demos/sashiko-fiber-allocation-exchange/index.html) | [JS](controls/sashiko-fiber-allocation-exchange/index.js) |
| [Patch Hole Census](controls/sashiko-patch-hole-census/README.md) | Editable fictional 4×4 marked chart; exact enclosed four-neighbor background components versus boundary-reachable background. | [Demo](demos/sashiko-patch-hole-census/index.html) | [JS](controls/sashiko-patch-hole-census/index.js) |
| [Palette Cumulative Remap](controls/sashiko-palette-cumulative-remap/README.md) | Six independently bounded toy population bins; cumulative counts and floor-mapped monotonic levels, null mapping if total zero. | [Demo](demos/sashiko-palette-cumulative-remap/index.html) | [JS](controls/sashiko-palette-cumulative-remap/index.js) |
| [Loom Pair Matching](controls/sashiko-loom-pair-matching/README.md) | Editable 4×4 toy compatibility matrix; exact maximum disjoint pairs with lexicographic tie rule and actual matched cord links. | [Demo](demos/sashiko-loom-pair-matching/index.html) | [JS](controls/sashiko-loom-pair-matching/index.js) |
| [Spool Deficit Waterfall](controls/sashiko-spool-deficit-waterfall/README.md) | Six signed fictional increments; exact running levels, minimum required initial reserve, first deficit and recovered path. | [Demo](demos/sashiko-spool-deficit-waterfall/index.html) | [JS](controls/sashiko-spool-deficit-waterfall/index.js) |
| [Needle Transition Tally](controls/sashiko-needle-transition-tally/README.md) | Six editable local symbols with exact directed consecutive transition matrix including last-to-first wrap, and every witness index. | [Demo](demos/sashiko-needle-transition-tally/index.html) | [JS](controls/sashiko-needle-transition-tally/index.js) |
| [Fiber Coupon Ledger](controls/sashiko-fiber-coupon-ledger/README.md) | Six independent fictional coupon weights and eligibility flags; exact subset-sum multiplicity, witnesses and zero-target empty subset. | [Demo](demos/sashiko-fiber-coupon-ledger/index.html) | [JS](controls/sashiko-fiber-coupon-ledger/index.js) |
| [Warp Rectangle Sum Board](controls/sashiko-warp-rectangle-sum-board/README.md) | Editable 4×4 toy integer board with two opposite corners; exact inclusive rectangular sum, dimensions and area. | [Demo](demos/sashiko-warp-rectangle-sum-board/index.html) | [JS](controls/sashiko-warp-rectangle-sum-board/index.js) |
| [Stitch Projection Ledger](controls/sashiko-stitch-projection-ledger/README.md) | Editable binary 4×4 chart with independent row/column targets; exact marginal counts, deltas and selected crossing. | [Demo](demos/sashiko-stitch-projection-ledger/index.html) | [JS](controls/sashiko-stitch-projection-ledger/index.js) |
| [Motif Multiset Coverage](controls/sashiko-motif-multiset-coverage/README.md) | Two independent six-symbol arrays, exact multiset intersection count, required missing and offered surplus counts. | [Demo](demos/sashiko-motif-multiset-coverage/index.html) | [JS](controls/sashiko-motif-multiset-coverage/index.js) |
| [Spool Inversion Witness](controls/sashiko-spool-inversion-witness/README.md) | Six labeled toy integer spools, exact strictly descending index pairs and reversible adjacent witnessed exchange. | [Demo](demos/sashiko-spool-inversion-witness/index.html) | [JS](controls/sashiko-spool-inversion-witness/index.js) |
| [Thread Residue Rack](controls/sashiko-thread-residue-rack/README.md) | Six independent bounded signed toy numbers, positive modulus, canonical nonnegative residue groups and selected group. | [Demo](demos/sashiko-thread-residue-rack/index.html) | [JS](controls/sashiko-thread-residue-rack/index.js) |
| [Loom Run Histogram](controls/sashiko-loom-run-histogram/README.md) | Editable 12-cell binary strip, exact maximal same-tone runs without wrap and histogram by run length; selected run witness. | [Demo](demos/sashiko-loom-run-histogram/index.html) | [JS](controls/sashiko-loom-run-histogram/index.js) |
| [Loom Missing-Link Certificate](controls/sashiko-loom-missing-link-certificate/README.md) | Six labeled optional directed arcs between three toy symbols; exact complete-use ordered witness or no solution. | [Demo](demos/sashiko-loom-missing-link-certificate/index.html) | [JS](controls/sashiko-loom-missing-link-certificate/index.js) |
| [Weft Coverage Depth](controls/sashiko-weft-coverage-depth/README.md) | Six editable half-open integer bands across eight local toy columns; per-unit depth, exact depth histogram and maxima. | [Demo](demos/sashiko-weft-coverage-depth/index.html) | [JS](controls/sashiko-weft-coverage-depth/index.js) |
| [Thread Weighted Quantile](controls/sashiko-thread-weighted-quantile/README.md) | Six ordered labeled toy sample categories with independent weights0–6 and percentile0–100, exact discrete quantile or null. | [Demo](demos/sashiko-thread-weighted-quantile/index.html) | [JS](controls/sashiko-thread-weighted-quantile/index.js) |
| [Stitch Prefix Failure Board](controls/sashiko-stitch-prefix-failure-board/README.md) | Eight editable symbols; longest proper prefix that is suffix at each ending index, selected literal border and failure chain. | [Demo](demos/sashiko-stitch-prefix-failure-board/index.html) | [JS](controls/sashiko-stitch-prefix-failure-board/index.js) |
| [Motif Subsequence Counter](controls/sashiko-motif-subsequence-counter/README.md) | Eight editable source symbols and three editable pattern symbols; exact indexed non-contiguous subsequence count and per-prefix DP. | [Demo](demos/sashiko-motif-subsequence-counter/index.html) | [JS](controls/sashiko-motif-subsequence-counter/index.js) |
| [Selvedge Balance Marker](controls/sashiko-selvedge-balance-marker/README.md) | Six editable signed toy values, all legal nonempty prefix/suffix equal-sum cut positions and exact selected balance. | [Demo](demos/sashiko-selvedge-balance-marker/index.html) | [JS](controls/sashiko-selvedge-balance-marker/index.js) |

**Folio B verified source preview:** [six new distinct original native contracts and evidence](docs/FOLIO-B.md), all 12 implemented controls verified live, target240.

**Folio C verified source preview:** [six additional original native contracts and evidence](docs/FOLIO-C.md), all 18 implemented controls verified live at that checkpoint, target240.

**Folio D verified source preview:** [six additional original native contracts and evidence](docs/FOLIO-D.md), all 24 implemented controls verified live at that checkpoint, target240.

**Folio E verified source preview:** [six additional original native contracts and evidence](docs/FOLIO-E.md), all 30 implemented controls verified live at that checkpoint, target240.

**Folio F verified source preview:** [six additional original native contracts and evidence](docs/FOLIO-F.md), all 36 implemented controls verified live at that checkpoint, target240.

**Folio G verified source preview:** [six additional original native contracts and evidence](docs/FOLIO-G.md), all 42 implemented controls verified live, target240.

**Folio H verified source preview:** [six native contracts and evidence](docs/FOLIO-H.md), all 48 implemented controls verified live, target240.

**Folio I verified source preview:** [six native contracts](docs/FOLIO-I.md), all 54 implemented controls verified live, target240.

## Integration

Each component is one self-contained original ES module registering its native custom element. No framework or runtime dependency; verified original raster artwork embedded in the file (exact crops or separately verified lossless runtime-size derivatives). Import one component:
 
```html
<form id="proof">
  <sashiko-running-stitch-seam name="sample"></sashiko-running-stitch-seam>
  <button type="reset">Reset</button>
</form>
<script type="module" src="./controls/sashiko-running-stitch-seam/index.js"></script>
```

Host reads canonical JSON through FormData. Programmatic setters synchronize silently; genuine user input and committed changes emit composed bubbling native events. Form reset restores exact defaults. There is no package-install availability claim; use local checked source preview under the applicable rights boundary only.

## Native state

The actual interface is the artwork mechanism: a separate needle moves to the dash endpoint, folded linen layers change with take-up, separately rendered warp and weft ribbons change actual paint order, buttons reposition along the placket, native eyelets drive a literal thread path, and a separate spool turns with the exact counter. Text labels and native state make interactions understandable without the visual metaphor.

```mermaid
flowchart LR
  NativeInput[Native input or action] --> State[Bounded instance value]
  State --> Derive[Actual model calculation]
  Derive --> Paint[Original physical layer paint or position]
  State --> Form[Native FormData JSON]
  NativeInput --> Event[Composed input/change]
  Reset[Native form reset] --> State
```

The gallery uses native ES modules and source metadata. The design remains independent, original and local. [Folio A](docs/FOLIO-A.md) documents exact per-control state, edge cases and provenance.

## Verification

`npm run check` runs exact static source, assets, types/fixture syntax and independent actual-source model checks. `npm run typecheck` requires the pinned TypeScript development dependency. `npm test` requires existing hosted Chrome through CHROMIUM_PATH; no installer. The hosted Pages gate requires static, strict typing and all six width/motion browser jobs before upload and official deploy. The split upload/deploy jobs use exact run-attempt artifact identity and bounded visibility verification, without bypassing the official gate. CodeQL is staged as a separate pinned workflow.

## Runtime image sizing

All full-resolution original PNGs and all twelve original lossless RGBA crops remain byte-identical. Six oversized artwork pieces now use separately tracked, lossless LANCZOS runtime derivatives at sufficient DPR for the 450px maximum stage. One frontal spool stage is exactly 900px wide; moving artwork retains generous DPR headroom. No lossy WebP compression, original art replacement, or state/geometry change. At the tested maximum DPR2 display rectangles, composited dark/light PSNR was 46.448–53.572 dB or exact, alpha threshold IoU ≥0.99899, alpha MAE ≤0.26312. These are offline numerical comparisons, not proof of actual hosted visual review. See [runtime sizing](docs/RUNTIME-ART.md), [derivative ledger](provenance/folio-a/runtime-lineage.json) and [independent check](provenance/folio-a/check-runtime.py).

## Rights and privacy

Original generation records are retained under [provenance](provenance/folio-a/GENERATION.md); every integral crop is verified from exact original RGBA; separately tracked runtime-size derivatives retain measured alpha/composite fidelity. No protected imagery, music, audio generation, external services, real records, storage or clipboard. All toy models are local. The project is not a real textile manufacturing or measurement guide. See [NOTICE](NOTICE.md), [SECURITY](SECURITY.md), [privacy](docs/PRIVACY.md), [release boundary](docs/RELEASE.md). No license grant or registry submission is asserted.


## Folio A verified live evidence

At exact repaired source revision `9ef663de3923ca094d82552c375f3eaa9033728a`, [Pages and native verification](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52372805648) passed static checks, strict TypeScript and all six actual Chrome viewport/motion jobs (930/390/320 CSS pixels × normal/reduced motion), including the repaired native HTMLElement.append/appendEyelet contract and official Pages deployment. [CodeQL](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52372805651) passed. The [live interactive gallery](https://brajesh31-dev.github.io/sashiko-thread-controls/) and deployed demos were independently opened in the actual browser. Running Stitch Seam default length8/gap5 displayed64 covered; keyboard End length15/gap5 displayed75; gap Home length15/gap2 displayed90 with actual native form `{length:15,gap:2}`; reset restored length8/gap5 and64. Embroidery Hoop Path default [0,2,4] displayed3 points/87.7; Eyelet6 append gave [0,2,4,5], 4 points/111.5; Close set true and168.8; Undo reopened with closed false and111.5; reset restored3 points/87.7. Four actual security alert lists were empty; main only, no open PRs or issues, 16 topics, Discussions, website and auto-delete setting confirmed. Six distinct controls are implemented and verified live, fixed target240. Independent byte-wide direct HTTP verification of all routes and exact custom404 is deferred due the environment's host access boundary; no exact HTTP byte/404 result is asserted. Actual hosted execution and independently observed interactive browser behavior are separate evidence. This is a verified source preview, not license, release or registry availability.


## Folio B original mechanisms

The new native models add periodic motif registration with moving separate raster cloth, a stepped piecewise hem allowance silhouette, conserved ordered color splice, discrete notch registration, actual miter border area/path geometry and periodic strand crossings. [Folio B](docs/FOLIO-B.md) records each state contract. [Original art lineage](provenance/folio-b/lineage.json) and [runtime derivative measurements](provenance/folio-b/runtime-lineage.json) remain separate from prior A.


## Folio A final metadata verification and Folio B boundary

Exact final A source `c80516ff83222f1d8cc5087d5470bd3497c3fadf` passed [native/Pages](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52377815526) and [CodeQL](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52377815385). Actual live gallery and About displayed six/240; website, 16 topics, Discussions and auto-delete confirmed. Initial live native interactions and zero open alert lists were previously observed. Independent direct byte-wide HTTP verification remains deferred due environment access boundary, no bypass or exact byte/404 claim. Subsequent Folio B verified live evidence is recorded below.


## Folio B verified live evidence

At exact Folio B source revision `a95d76b60df195cc1f6366c9a9fa0e59e32f83bd`, [Pages and native verification](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52383390426) passed static checks, strict TypeScript and six actual Chrome viewport/motion jobs (930/390/320 CSS pixels × normal/reduced motion), with official Pages deployment. [CodeQL](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52383390317) passed. The [live gallery](https://brajesh31-dev.github.io/sashiko-thread-controls/) and deployed controls were observed in an actual browser. Motif Phase Register started phase7/align−7; keyboard End phase19/align1, native form phase19. Shift+1 wrapped to phase0/align0, Shift−1 wrapped to19/align1, Align returned phase0; actual independent linen strips and visible motifs aligned. Thread Color Splice began 8 indigo/8 linen/8 ochre, three segments conserving24; Split produced 4+4 indigo,8 linen,8 ochre, four segments conserving24; Merge next same tone restored three segments; Undo restored four; native reset restored three, with actual native form values matching state. Four actual open security alert lists were empty; main only, no open PRs or issues, 16 topics, website, Discussions and auto-delete verified. All twelve controls are implemented and verified live, fixed target240. Independent wide direct HTTP byte and custom404 verification remains deferred due environment host access boundary; no exact bytes or custom404 outcome is asserted. Actual hosted execution and separately observed live native interactions are distinct verified evidence. No license, release or public registry availability.


## Folio C original mechanisms

New models add actual chart traversal, transactional overlapping patch placement and removal, immutable symbol identity with many-to-one legend mapping, periodic sampling index selection, bounded nested symbol expansion, and editable row/column run inspection. [Folio C](docs/FOLIO-C.md) records exact native state and independent original material; [original crop ledger](provenance/folio-c/lineage.json), [runtime derivative evidence](provenance/folio-c/runtime-lineage.json).


## Folio B final metadata/cache verification and Folio C boundary

Exact cache-repaired final B source `999334e811724e5004997bd64804d64eef934e7d` passed [native/Pages](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52385755905) and [CodeQL](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52385755823). Actual settled live gallery dynamic text was twelve verified live / 240 fixed target, all 12/12 entries present; About12, website, 16 topics, Discussions and auto-delete confirmed. Direct byte-wide HTTP/404 remains explicitly deferred across host access boundary, no bypass or exact result claim. At that historical B checkpoint, Folio C was implemented and awaited verification.

## Folio C verified live source preview

At exact repaired Folio C source `4afd16e33800deac5bdf2ced783cec8c4c877d2b`, [Pages and native verification](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52392370359) passed static checks, strict TypeScript, six actual Chrome viewport/motion jobs (930/390/320 CSS pixels × normal/reduced motion) and official deployment. [CodeQL](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52392370279) passed. The actual public gallery displayed all 18/18 entries.

Independent live browser interaction: Chart Reading Shuttle default ordinal index5, serpentine, displayed row2/column3/B; straight traversal displayed row2/column2/A with unchanged index5; serpentine restored B. Next selected index6, displayed row2/column2/A; native reset restored index5/B. Darning Patch Planner began 0/7 repaired, 0 overlap. Place at row0/column0 produced 3/7, duplicate Place disabled. Select displayed row2/column2 (actual values1,1), Place produced 6/7, 1 overlapping cell; Cell6 showed two coverings, committed anchors [{row:0,col:0},{row:1,col:1}], duplicate Place disabled. Remove returned 3/7, 0 overlap; native reset restored 0, empty anchors and draft0,0.

All four actual open security alert lists were empty, only main remained, no open PRs/issues, 16 topics, website, Discussions and auto-delete confirmed. The status-only evidence revision changes the static and dynamic gallery label to 18 verified live / fixed target240 and uses the exact gallery.js SHA-256 short content version, with a hosted dynamic-label regression. Independent direct byte-wide HTTP and exact custom404 evidence remain deferred due host access boundary; no result is asserted. This is a source preview, with no licensing grant, public registry or release claim.

## Folio C final evidence and Folio D verified source preview

Exact final C evidence source `2290ef77e82920a72e97b0f857369c9506efa41c` passed [native/Pages](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52393563606) and [CodeQL](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52393563638). Actual public reload settled at 18 verified live / 240 fixed target · source preview, 18/18 entries; About18, website, 16 topics, Discussions and auto-delete confirmed. Independent wide direct HTTP byte and exact custom404 verification deferred due host access boundary; no result asserted.

Folio D adds six original native instruments, all 24 implemented and verified live, fixed target240. All 192 protected earlier component/source/art/demos/types/guide/provenance paths remain exact. 25 intended canonical routes. The actual local source-model oracle covers 10,851 independent D state combinations. Native browser/strict TypeScript and Pages/CodeQL verification passed. The preview has no distribution, license or registry claim. See [Folio D contracts](docs/FOLIO-D.md) and [original art lineage](provenance/folio-d/lineage.json).

## Folio D hosted and independent live evidence

At exact Folio D source `c032ea8221c8272a4e151750ac9e6971b4cd28dd`, [Pages and native verification](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52398037138) passed static checks, strict TypeScript, six actual Chrome viewport/motion jobs (930/390/320 CSS pixels × normal/reduced motion) and official Pages deployment. [CodeQL](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52398037072) passed. The actual public gallery displayed all 24/24 entries.

Independent live browser interaction: Corner Stitch Register default horizontal4/vertical3/index0 displayed 14 unique nodes, Top 1. Horizontal End8 gave 22 unique nodes, Top 1; vertical Home2 gave 20. Node End19 displayed 20 unique nodes, Left 20, Next disabled, canonical native form horizontal8/vertical2/index19. Native reset restored horizontal4/vertical3/index0 and 14 nodes. Motif Period Finder default exact period3/4 repeats; Slot1 Space Linen toggled the first bit only, actual native form first true and remaining bits unchanged, period12/1 repeat. Two-symbol example produced period2/6 repeats, alternating false/true. Native reset restored period3/4 repeats and exact defaults.

All four actual open security alert lists were empty, only main remained, no open PRs/issues, 16 topics, website, Discussions and auto-delete confirmed. The evidence-only revision sets the static and dynamic gallery count to 24 verified live / fixed target240 with the exact gallery.js content version and existing hosted dynamic-label regressions. Independent direct byte-wide HTTP and exact custom404 checks remain deferred due host access boundary; no result is asserted. No release, public registry or licensing grant.

## Folio D final evidence and Folio E verified source preview

Exact final D evidence source `a5ca3dc343c4ffec5d063d5fb9c7b4311e51e770` passed [native/Pages](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52399141729) and [CodeQL](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52399141783). Actual normal public reload settled at 24 verified live / 240 fixed target · source preview, 24/24 entries; About24, website, 16 topics, Discussions and auto-delete verified. Independent wide direct HTTP byte and exact custom404 checks remain deferred due host access boundary; no result asserted.

Folio E adds six original native instruments, all 30 implemented and verified live, fixed target240. All 262 protected earlier component/source/art/demos/types/guide/provenance paths remain exact. 31 intended canonical routes. The actual local source-model oracle covers 127,072 independent E state combinations. Native browser/strict TypeScript and Pages/CodeQL verification passed. The preview has no distribution, license or registry claim. See [Folio E contracts](docs/FOLIO-E.md) and [original art lineage](provenance/folio-e/lineage.json).

## Folio E hosted and independent live evidence

At exact repaired Folio E source `40d22bfcfbf56c9bc6d3e466609f68199d5a6c01`, [Pages and native verification](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52404894492) passed static checks, strict TypeScript, six actual Chrome viewport/motion jobs (930/390/320 CSS pixels × normal/reduced motion) and official Pages deployment. [CodeQL](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52404894409) passed. Actual independent deployed native interactions were observed.

Stitch Legend Cascade initially showed ochre/Cell, form tones [indigo,null,ochre] selected2. Clear produced indigo/Collection, [indigo,null,null] selected2. Choosing Panel Linen and then Cell produced linen/Panel, [indigo,linen,null] selected2. Choosing root returned indigo/Collection selected0, actual Inherit option and Clear disabled, native form valid. Window Census Ribbon initial 2/4, max3@3. Start End set start8, count2/4. Width End12 clamped start0, count6/12, max6@1 with canonical native form. Reset restored width4/start0, count2/4.

All four actual open security alert lists were empty. The evidence-only revision sets the static and dynamic gallery count to 30 verified live / fixed target240 with the exact gallery.js content version and existing hosted dynamic-label regressions. Independent direct byte-wide HTTP and exact custom404 checks remain deferred due host access boundary; no result is asserted. No release, public registry or licensing grant.

## Folio E final evidence and Folio F verified source preview

Exact final E evidence source `d3e9d18233f2e15faccd545e897efe481e391076` passed [native/Pages](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52406422073) and [CodeQL](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52406422050). Actual normal public reload settled at 30 verified live / 240 fixed target · source preview, 30/30 entries; About30, website, 16 topics, Discussions and auto-delete verified. Only main, no open PRs or issues. Independent wide direct HTTP byte and exact custom404 checks remain deferred due host access boundary; no result asserted.

Folio F adds six original native instruments, all 36 implemented and verified live, fixed target240. All 330 protected earlier component/source/art/demos/types/guide/provenance paths remain exact. 37 intended canonical routes. The actual local source-model oracle covers 108,926 independent F state combinations. Native browser/strict TypeScript and Pages/CodeQL verification passed. The preview has no distribution, license or registry claim. See [Folio F contracts](docs/FOLIO-F.md) and [original art lineage](provenance/folio-f/lineage.json).

## Folio F hosted and independent live evidence

At exact Folio F source `fe90b27124b72ffea06c61057b224afd4d925fbb`, [Pages and native verification](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52412825681) passed static checks, strict TypeScript, six actual Chrome viewport/motion jobs (930/390/320 CSS pixels × normal/reduced motion) and official Pages deployment. [CodeQL](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52412825732) passed. The actual public gallery showed all 36/36 controls.

Independent live browser interaction: Patch Boundary Register initial 3 cells/8 exposed edges. Cell6 Space produced 4 cells/8 exposed edges with canonical native marked cells; Mark all produced 16 cells/16 exposed edges; Clear produced 0/0; native reset restored 3/8. Fiber Allocation Exchange initial bins [6,2,4,0], source0/destination3/amount2, total12. Transfer produced [4,2,4,2], total12; Undo restored exact prior value. Selecting source D automatically swapped destination to A; amount2 from empty source rejected with insufficient tokens, bins unchanged, undo disabled, native form valid. Native reset restored source0/destination3/amount2 and original bins.

All four actual open security alert lists were empty; only main remained, no open PRs/issues, 16 topics, website, Discussions and auto-delete confirmed. The evidence-only revision sets static and dynamic gallery labels to 36 verified live / fixed target240 with exact gallery.js content version and existing hosted dynamic-label regressions. Independent direct byte-wide HTTP and exact custom404 checks remain deferred due host access boundary; no result asserted. No release, public registry or licensing grant.

## Folio F final evidence and Folio G verified live

Exact final F evidence source `d2d034866f763475adea62249e8ea5502612add0` passed [native/Pages](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52414383000) and [CodeQL](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52414383055). Actual normal public reload settled at 36 verified live / 240 fixed target · source preview, 36/36 entries; About36, website, 16 topics, Discussions and auto-delete verified. Only main, no open PRs or issues. Independent wide direct HTTP byte and exact custom404 checks remain deferred due host access boundary; no result asserted.

Folio G adds six original native instruments, all 42 implemented and verified live, fixed target240. All 399 protected earlier component/source/art/demos/types/guide/provenance paths remain exact. 43 intended canonical routes. The actual local source-model oracle covers 181,670 independent G state combinations. Hosted native browser, strict TypeScript, Pages and CodeQL verification passed. The preview has no distribution, license or registry claim. See [Folio G contracts](docs/FOLIO-G.md) and [original art lineage](provenance/folio-g/lineage.json).

At exact Folio G source `5d4b906ad627104bb6c9b04a6465ddf9457a12fc`, [Pages and native verification](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52420330802) passed static checks, strict TypeScript, six actual Chrome viewport/motion jobs (930/390/320 CSS pixels × normal/reduced motion) and official Pages deployment. [CodeQL](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52420330781) passed. Actual public gallery contained all 42/42 entries and 42 articles.

Independent live interaction: Patch Hole Census initially one enclosed hole of one cell, selected cell6. Inspect cell2, then toggle produced zero holes, cell6 outside; toggling back restored one hole. Clear all produced zero holes, and native form reset restored exact initial marked cells and selected index5; form valid throughout. Loom Pair Matching initially four pairs 1/3/2/4; D–4 Space reduced to three pairs 1/3/2/—. Allow all produced four pairs 1/2/3/4 with all16 true; Clear produced zero, all false. Native form reset restored exact initial matching, with valid form.

All four actual open security alert lists were empty; only main remained, no open PRs/issues, 16 topics, website, Discussions and auto-delete confirmed. The evidence-only revision sets static and dynamic gallery labels to 42 verified live / fixed target240, exact gallery.js content version and existing hosted dynamic-label regressions. Independent direct byte-wide HTTP and exact custom404 checks remain deferred due host access boundary; no result asserted. No release, public registry or licensing grant.

## Folio G final evidence and Folio H verified live

Exact final G evidence source `b1bf91e0db4e25f720d17ce8f5eb236c50276c43` passed [native/Pages](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52421637970) and [CodeQL](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52421637930). Actual settled static and dynamic gallery label 42 verified live / 240 fixed target, 42/42 articles and About42 confirmed. Independent direct byte-wide HTTP and custom404 checks remain deferred; no result asserted.

Folio H adds six original native instruments, all 48 implemented and verified live, fixed target240. All 489 protected earlier paths remain exact. 49 intended canonical routes. The actual local source-model oracle covers 123,263 independent H state combinations. Hosted native browser, strict TypeScript, Pages and CodeQL verification passed; this is not a distribution or release claim. [Folio H contracts](docs/FOLIO-H.md).

At exact Folio H source `f63c2238bc8ed8011ce6cf3ed283c296e2cf3c34`, [Pages and native verification](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52427549870) passed static checks, strict TypeScript, six actual Chrome viewport/motion jobs (930/390/320 CSS pixels × normal/reduced motion) and official Pages deployment. [CodeQL](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52427549867) passed. Actual public gallery contained all48 articles/link entries, and search returned 1/48.

Independent live interaction: Warp Rectangle Sum Board began sum8, area4. Space on cell16 produced sum11, area16, native second corner15; ArrowLeft changed selected value to0 and sum10. Swapping corners a15/b0 preserved sum10 and area16; native form reset restored sum8/area4. Spool Inversion Witness began nine inversions. Space on Exchange produced eight, with B:1 A:4 and native label order [1,0,2,3,4,5]; the next exchange unavailable. Native reset restored nine and original order.

All four actual open security alert lists were empty; main only, no open PR/issues, 16 topics, website, Discussions and auto-delete confirmed. This evidence-only revision settles static/dynamic gallery status and edition to 48 verified live / fixed target240, cloth study no.08, and corrects all six H standalone labels to Folio H · 43–48. The exact content-versioned gallery entrypoint and native status/edition checks prevent stale or incorrect labeling. Wide independent HTTP byte/custom404 verification remains deferred due host access boundary; no result asserted. No public release, registry or licensing grant.

## Folio H final evidence and Folio I verified live

Exact final H evidence source `f25456811fad9e9ed1470d18cb11ff3b4b08c048` passed [native/Pages](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52432893000) and [CodeQL](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52432893012). Actual settled public gallery48/48 and correct edition A–H/08, standalone headers43/46 and About48 independently confirmed. Independent direct byte-wide HTTP and custom404 checks remain deferred; no result asserted.

Folio I adds six original native instruments, all 54 implemented and verified live, fixed target240. All 561 protected earlier paths remain exact. 55 intended canonical routes. The actual local source-model oracle covers 100,047 independent I state combinations (657,251 cumulative). Hosted native browser, strict TypeScript, Pages and CodeQL verification passed; this is not a distribution or release claim. [Folio I contracts](docs/FOLIO-I.md).


## Folio I hosted and independent live evidence

At exact Folio I source `8f96828c8e1e10836377b59cbfea7303bfc74b80`, [Pages and native verification](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52438488851) passed static checks, strict TypeScript and six actual Chrome viewport/motion jobs (930/390/320 CSS pixels × normal/reduced motion), with official Pages deployment. [CodeQL](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52438488825) passed JavaScript/TypeScript, Python and Actions. Actual live gallery showed all 54 article and standalone-link entries, Folios A–I · cloth study no. 09, and search returned 1/54. Independent live browser interactions: Thread Weighted Quantile default 50% D rank4/8, form weights [1,2,0,3,1,1], selected2; End 100% F rank8/8; Clear all zero showed No quantile and valid native state; native reset restored defaults. Motif Subsequence Counter began four witnesses with 1/2/4 selected; Next showed 1/2/7, then editing first pattern token to C changed pattern to [2,1,2] with one witness 4/5/7; native reset restored defaults. Four actual open security alert lists were empty, main only, no open PRs or issues. This evidence-only revision settles current static/dynamic status to 54 verified live / fixed target240 and uses the exact gallery.js content version with hosted status regressions; independent direct byte-wide HTTP and exact custom404 remain deferred due host access boundary. No public release, registry or licensing grant.

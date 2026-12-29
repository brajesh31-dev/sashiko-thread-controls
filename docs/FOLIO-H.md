# Folio H — six original native contracts

Integrated source candidate. Six additional local controls bring the implemented count to 48, 42 previously verified live. Hosted verification pending. Fixed target240.

## [Warp Rectangle Sum Board](../controls/sashiko-warp-rectangle-sum-board/README.md)

Sixteen row-major integers −4 to4, corners a/b and selected index0–15, corner placement a or b. Inclusive bounds independent of corner order, exact coveredCells/rectangleArea/rectangleSum. Reset [1,2,0,-1,2,3,-2,0,1,0,4,-3,0,2,1,1], a0,b5,selected5,b.

Buttons place chosen corner and select cell; slider changes selected integer, Swap corners retains exact bounds and sum. Original indigo and flax inserts visually distinguish included samples; signed sum belongs only to toy chart, not fabric measurements.

## [Stitch Projection Ledger](../controls/sashiko-stitch-projection-ledger/README.md)

Sixteen Boolean marks; row/column targets four integers0–4 each, selected row and column0–3. Marginal counts and independently computed deltas actual minus target; crossingMarked returns actual selected cell. Reset marks0,1,5,6,10,15, targets all2, row1,column1.

Native row/column marginal buttons choose crossing, cell buttons toggle mark and update crossing. Two independent target sliders, Clear marks and reset. Original brass ring tracks intersection, rust highlights marked cells in excess rows or columns, not a repair solver.

## [Motif Multiset Coverage](../controls/sashiko-motif-multiset-coverage/README.md)

Two independent 6-element arrays of symbols0–2; selected side required/offered and index0–5. Count per symbol; overlap min, missing required minus overlap, surplus offered minus overlap; coverage sum. Reset required[0,0,1,1,2,2], offered[0,1,1,1,2,2], offered0.

Native tokens select side/index; symbol select changes only current token; Swap trays exchanges arrays. Real original symbol tiles lift for first covered occurrence in each tray per tone. Order does not affect multiplicities, no alignment or real use.

## [Spool Inversion Witness](../controls/sashiko-spool-inversion-witness/README.md)

Six labeled values0–5, permutation of label IDs0–5, selected position0–5 and witness ordinal clamped to current pair list. Strict inversion iff earlier value greater than later. Pairs index order; equal excluded; selectedPair null if none. Reset values[4,1,3,1,5,0], identity order, selected0,witness0.

Native spool selection, value slider, previous/next pair; Exchange adjacent pair enabled only for adjacent descending pair and swaps labeled identities, reducing count exactly one. Actual marker spans witness positions, lifted spools, no machinery or real textile sorting.

## [Thread Residue Rack](../controls/sashiko-thread-residue-rack/README.md)

Six integers −12..12, positive modulus2–6, selected0–5 and inspected residue clamped0..m−1. Euclidean nonnegative residues and grouped original indices. Reset [-7,-2,0,3,7,11], modulus4, selected0,group1.

Native spool buttons, value and modulus sliders, residue select disables unavailable options; actual group raster spools lift, marker tracks chosen position. Negative remainder normalized, no cryptographic or material claims.

## [Loom Run Histogram](../controls/sashiko-loom-run-histogram/README.md)

Twelve Boolean tone cells; selected run ordinal clamped to maximal runs. All maximal contiguous same-tone runs, no wrap, inclusive start/end, exact length-frequency array length13; reset [true,true,false,false,false,true,false,false,true,true,true,false], selected0.

Native cell buttons toggle tone; previous/next navigate witness, Invert tones preserves boundaries and histogram, Reset exact. Original pointer physically spans selected run and tile color follows state; not a craft instruction or period detector.

See [source model](../tests/model-h.mjs), [native browser fixture](../tests/browser-h.mjs) and [original lineage](../provenance/folio-h/lineage.json).

## Verification boundary

Folio H candidate adds six original native instruments, 48 implemented/42 previously verified live, fixed target240. All 489 protected earlier paths remain exact. 49 intended canonical routes. The actual local source-model oracle covers 123,263 independent H state combinations. Hosted native browser, strict TypeScript, Pages and CodeQL verification pending; this is not a distribution or release claim.

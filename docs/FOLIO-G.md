# Folio G — six original native contracts

Integrated source candidate. Six additional local controls bring the implemented collection to 42; thirty-six previously verified live. Hosted verification pending. Fixed target240.

## [Patch Hole Census](../controls/sashiko-patch-hole-census/README.md)

16 Boolean marked cells, row-major selected0–15, mode inspect/mark. False cells connect only by shared four-neighbor edges; every empty component touching border belongs to outside. Enclosed components labeled1 onward by smallest member, sorted cells and exact size; holes, outsideCells, holeCount, holeArea; selectedRegion marked/outside/hole-n. Reset marks0,1,2,4,6,8,9,10; selected5 inspect.

Native cell inspection or mark, Toggle selected, Clear marks; separate original cloth patch inserts for actual marks, brass ring moves to selected cell, exact hole labels and exterior contrast remain visible. No diagonal connectivity or real diagnosis.

## [Palette Cumulative Remap](../controls/sashiko-palette-cumulative-remap/README.md)

Six counts integers0–6, selected0–5. Cumulative counts are nondecreasing sums; totalPopulation sum. mappedLevels floor(5*cumulative/total) for every bin, null for total0; selectedLevel corresponding value. Reset [1,2,0,3,1,2], selected3.

Native slot chooses active count, slider modifies population; actual original linen swatch scales horizontally with count and changes graphic tone based on mapped level, independent brass marker tracks selected bin. Not image processing, calibrated colors, actual pigment or material science.

## [Loom Pair Matching](../controls/sashiko-loom-pair-matching/README.md)

16 compatibility flags row-major, mapping rows0–3 to columns0–3, each row at most one and each column at most one. Maximum cardinality, ties lexicographically smallest row assignment with null after every numeric column. assignment array, pairs row/col sorted by row, matchingSize. Reset compatible indexes0,1,4,6,9,10,15.

Native editable edge matrix, Clear compatibility, Allow all. Physical original brass tabs and actual SVG cords between matching endpoints only, matching edges highlighted. Not real job assignment, network routing or external allocation.

## [Spool Deficit Waterfall](../controls/sashiko-spool-deficit-waterfall/README.md)

Initial integer0–36; six increments integers−6..6; selected0–5. Prefix sums and levels include initial, minimumInitial=max(0,−min(0,prefix)), shortfall=max(0,minimumInitial−initial), firstDeficit earliest negative level or null. recoveredLevels uses max(initial,minimumInitial) without changing increments. Reset initial2 increments[-3,2,-4,6,-2,3], selected2.

Native selected spool slot and independent initial/increment sliders. Each actual spool moves vertically with signed running level; brass marker selected slot; Use required reserve sets initial to max(current,required) with no changes to increments. Not real cash, safety reserve, engineering or production.

## [Needle Transition Tally](../controls/sashiko-needle-transition-tally/README.md)

Six symbols0–2 representing A/B/C, selected source index0–5, from/to independently0–2. Directed transition matrix counts all six adjacent pairs including index5→index0. matchingSteps every zero-based matching source index; selectedCount exact. Reset [0,1,0,1,2,0], selected0/from0/to1.

Native source tile clicks + token select, native pair matrix buttons choose actual transition. Separate original geometric textile symbols and pointer, source hits outlined; exact current counts and witness indexes. No audio, real needlework or prediction.

## [Fiber Coupon Ledger](../controls/sashiko-fiber-coupon-ledger/README.md)

Six distinct labeled weights integers1–6, eligible Boolean flags, selected0–5, target0–36, witness ordinal clamped to existing witness count or0 empty. Enumerate each eligible subset exactly once by numeric bitmask, distribution37 exact counts; witnesses list sorted labeled indexes per mask; selectedWitness null absent and [] for empty subset. Reset weights1,2,2,3,4,5 all enabled selected0 target3 witness0.

Native coupon buttons toggle eligibility and select label; independent selected select, weight and target ranges; previous/next bounded witness navigation. Actual original cloth coupons physically lift into the witness area and derived label receipt; distinct equal-weight labels retain multiplicity. No cash coupon, purchase or financial planning.

See [source model](../tests/model-g.mjs), [native browser fixture](../tests/browser-g.mjs) and [original lineage](../provenance/folio-g/lineage.json).

## Verification boundary

Folio G candidate adds six original native instruments, 42 implemented/36 previously verified live, fixed target240. All 399 protected earlier component/source/art/demos/types/guide/provenance paths remain exact. 43 intended canonical routes. The actual local source-model oracle covers 181,670 independent G state combinations. Native browser/strict TypeScript and Pages/CodeQL verification for these six is pending. The preview has no distribution, license or registry claim.

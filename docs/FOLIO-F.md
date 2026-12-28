# Folio F — six original native contracts

Integrated source candidate. Six additional local controls bring the implemented collection to 36; thirty previously verified live. Hosted verification pending. Fixed target240.

## [Patch Boundary Register](../controls/sashiko-patch-boundary-register/README.md)

Exactly 16 Boolean cells, zero-based row-major. Area counts marks; boundaryEdges lists marked-cell exposed top/right/bottom/left sides in deterministic cell/side order; a shared side with another marked cell is excluded, including inner hole boundaries. Perimeter is count of unit exposed sides. Reset marks0,1,4.

Native cell buttons toggle original individual cloth patches and actual SVG segments trace the exposed unit edges; Mark all/Clear chart and native reset. Exact local shape only, no real measurement or fabrication.

## [Spool Suffix Reservations](../controls/sashiko-spool-suffix-reservations/README.md)

Exactly six capacities and six requests integers0–6. Request at i can draw capacity from same or later index only. suffixSlack[i] = sum capacities minus requests over i..5, feasible iff all suffixSlack nonnegative; minimumSlack numeric and constrainedSuffixes all tied minimizing indices. Process requests right to left, using available current/later capacity; unmetBySlot is actual later-first unmet request and totalUnmet sum. Selected0–5, reset capacities2,4,0,3,1,2 and requests1,1,2,1,2,2 selected4.

Select native physical slot and edit two independent ranges. The independent spool grows with actual capacity, readout each slot has capacity/request/slack, brass marker follows selected slot, short suffix labels show shortage. Unlike simple prefix sums, feasibility and priority allocation explicitly distinguish request constraints. Fictional local capacity only, no actual reservations, inventory or finance.

## [Motif Rotation Canonicalizer](../controls/sashiko-motif-rotation-canonicalizer/README.md)

Exactly six token values0–2 (A<B<C), offset0–5 and selected original token index0–5. Each cyclic rotation at offset i is tokens[i:] followed by tokens[:i]. Minimal lexicographic rotation and every tied offset computed; selectedRotation and isCanonical expose actual comparison. Reset tokens B A C B A C, offset0 selected0.

Native range changes offset; choose any physically repositioning original source tile to edit symbol with native select; Inspect first minimum sets offset without rewriting source. Three independent original symbol tile assets, actual source identities move in rank slots; brass pointer follows selected source index. No phase registration, period-only result or cultural artifact claim.

## [Stitch Orbit Partition](../controls/sashiko-stitch-orbit-partition/README.md)

16 Boolean tone cells; selected0–15; rotation turn1 (90° clockwise) or2 (180°), mode inspect/tone. Apply rotation until return to starting cell, label disjoint groups by smallest cell scan order, sorted members; uniform iff all same tone. Reset marked0,3,12,15,5; turn1 selected0 inspect.

Native cells inspect or toggle according to mode; native transform select changes actual orbit partition, detached frame follows selected cell and all orbit members visibly outlined. Read exact orbit membership and uniform flags; no mirror repair, real defect correction or identity claim.

## [Palette Graduated Threshold Tray](../controls/sashiko-palette-graduated-threshold-tray/README.md)

Ordered integer lower/upper cut points 0≤low<high≤100. Fixed numeric samples [0,12,24,36,48,60,72,84,100]. Class0 x<low, class1 low≤x<high, class2 x≥high; classes and classCounts exact. Selected sample0–8, reset low24 high72 selected2. UI ranges constrain each other, invalid assignment rejected.

Two independent native ranges actuate real brass tabs on cloth spectrum; colored zone widths and sample class flags update; the selected sample button exposes exact class. No ranking, continuous color science or real textile/material inference.

## [Fiber Allocation Exchange](../controls/sashiko-fiber-allocation-exchange/README.md)

Four integer bins0–12 with sum12, source/destination distinct zero-based, amount1–12. Transfer succeeds only if source has amount; otherwise returns false, updates rejection readout but leaves canonical state unchanged. One successful transfer snapshot contains exact bins and source/destination/amount plus visual token identities; undo restores exact pre-transfer state; valid programmatic assignment clears history. Source/destination selecting the other swaps identities; reset bins6,2,4,0 source0 destination3 amount2.

Native bin buttons choose source, native selects choose source/destination, range request and transfer/undo. Actual twelve independent original skeins move between bins; conservation, insufficient rejection and rollback visible. No real transfer, purchases, accounts, storage or booking.

See [source model](../tests/model-f.mjs), [native browser fixture](../tests/browser-f.mjs) and [original lineage](../provenance/folio-f/lineage.json).

## Verification boundary

Folio F candidate adds six original native instruments, 36 implemented/30 previously verified live, fixed target240. All 330 protected earlier component/source/art/demos/types/guide/provenance paths remain exact. 37 intended canonical routes. The actual local source-model oracle covers 108,926 independent F state combinations. Native browser/strict TypeScript and Pages/CodeQL verification for these six is pending. The preview has no distribution, license or registry claim.

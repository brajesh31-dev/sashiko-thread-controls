# Folio C — six original native contracts

Preparation only. Six additional distinct controls; integration and hosted verification pending. Fixed target240.

## [Chart Reading Shuttle](../controls/sashiko-chart-reading-shuttle/README.md)

Fixed sixteen abstract A/B/C cells in four rows. Mode straight rows or serpentine (odd zero-based rows reverse); ordinal integer0–15, coordinate exact zero-based row/col plus actual symbol, traversal complete ordered sequence. Reset serpentine/index5.

Native mode select, ordinal range, Previous/Next bounds, actual native chart buttons choose that cell’s exact inverse ordinal. Original shuttle pointer moves to the selected real chart cell; selected pressed state and accessible labels announce position. No actual textile notation or instructions.

## [Darning Patch Planner](../controls/sashiko-darning-patch-planner/README.md)

Fixed fictional defect cells [0,1,5,6,9,10,14] in 4×4. Canonical anchors max3 unique row/col0..2, draft row/col same bound. Each covers exact 2×2 cells, counts may overlap; repairedCount counts only distinct marked defects with coverage>0; overlapCount counts all cells with >1 patch. Reset no anchors/draft0,0.

Native draft selects move preview; Place commits a separate original raster patch, duplicate/limit rejected, Remove last reverses only latest anchor and leaves earlier coverage. Actual count grid remains readable atop raster layers, original patch images do not become painted static cards. No actual cloth repair or advice.

## [Motif Legend Key](../controls/sashiko-motif-legend-key/README.md)

Fixed 12 abstract symbol cells, each A/B/C. Mapping each independent enum dash/cross/dot permits same glyph for multiple symbols. selected A/B/C records last chosen map. glyphChart returns actual mapped cells, glyphCounts recomputes all three counts; original symbols never changed. Reset A dash/B cross/C dot, selected A.

Three native selects choose mapping and cause actual displayed glyphs and accessible labels to update. Original index marker follows edited symbol, and matching source-symbol cells highlighted even when glyphs match other symbols. No traditional or historical pattern claim.

## [Selvedge Sampling Rail](../controls/sashiko-selvedge-sampling-rail/README.md)

Twelve fixed abstract slots0–11; step integer1–6, offset integer0..step−1, selected sampled ordinal bounded. sampledIndices enumerates offset+n*step within12; selectedIndex obtains actual slot. Reset step3/offset1/selected0.

Native step/offset ranges reset selected ordinal; Previous/Next disabled at actual bounds. Selected index pin moves to actual sampled slot; accessible labels distinguish all, sampled and current. No real sampling or statistical inference protocol.

## [Nested Stitch Expansion Card](../controls/sashiko-nested-stitch-expansion-card/README.md)

Fixed groups AB and C. Integers first,second,outer1–3. blockLength=2*first+second; expanded repeats literal AB first times, C second times, then entire block outer times, max27. Reset first2/second1/outer2.

Three native ranges edit actual count of individual original token tiles, each glyph shown and first of each block marked, all unused tokens hidden. No arbitrary parser, dynamic execution or authentic textile instructions.

## [Colorwork Float Inspector](../controls/sashiko-colorwork-float-inspector/README.md)

Fixed initial 4×6 boolean chart, editable toggles of true linen/false indigo. Axis row or column, line integer bound by axis, threshold1–6. Runs are maximal contiguous equal-tone cells; longestRun maximum length, longestTies all exact longest runs incl first, flaggedRuns strictly longer than threshold. lineCells reports actual canonical indices. Reset initial chart/row0/threshold2.

Native editable chart buttons, axis select and line/threshold ranges update actual selected line, longest first run and flags; floating original marker aligns to the earliest longest run, orientation changes for column. Text readout gives longest/ties/flags and pressed/accessibility labels represent tone. No actual weaving guidance or real-world material claims.

See [source-model oracle](../tests/model-c.mjs), [native browser fixture](../tests/browser-c.mjs) and [original lineage](../provenance/folio-c/lineage.json).

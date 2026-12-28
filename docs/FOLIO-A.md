# Folio A — six original native contracts

Six implemented / fixed target240; actual hosted checks pending.

## [Running Stitch Seam](../controls/sashiko-running-stitch-seam/README.md)

Length and gap bounded integers3–15 and2–12. The literal SVG line runs from0 to100 and CSS stroke-dasharray uses length/gap; coverage is floor(100/(length+gap))*length plus the clipped final stitch, ignoring cosmetic round cap extension. Reset length8/gap5.

Two native range inputs support keyboard/touch and emit input/change. Actual SVG dash geometry changes; independent original needle position marks first stitch endpoint, not a decorative static icon. No real sewing procedure.

## [Pleat Fold Rack](../controls/sashiko-pleat-fold-rack/README.md)

Count integer1–6 and depth1–4. Fixed illustrative 60 toy units, takeUp=2*count*depth, remaining=60-takeUp; positive range12..58. Reset count3/depth2.

Native ranges modify real count and depth, exactly count separate fold layers visible. Actual pale folded strip width scales to remaining/60; moving edge marks remaining width. No real fabric measurements.

## [Weave Interlacer](../controls/sashiko-weave-interlacer/README.md)

Pattern plain/twill/basket, phase0..3. Matrix is 4×4 boolean; true vertical ribbon is above, false horizontal. Exact rules plain (r+c+phase)%2=0; twill (r+c+phase)%4<2; basket (floor(r/2)+floor(((c+phase)%4)/2))%2=0. Reset plain/0.

Native pattern select and phase range update actual CSS z-index for each crossing. Each cell announces row, column and top ribbon; distinct native model state. Fictional visual pattern rules, no claim of traditional textile practice.

## [Button Spacing Placket](../controls/sashiko-button-spacing-placket/README.md)

Count integer2–6 and end inset0–25 percent. Interval=(100-2*inset)/(count-1), exact position i=inset+i*interval. Reset count4/inset10.

Native ranges change actual count of individually rendered button layers and real positions along original vertical placket. Hidden unused buttons do not leave ghosts. No real garment fit or manufacturing guidance.

## [Embroidery Hoop Path](../controls/sashiko-embroidery-hoop-path/README.md)

Path array distinct zero-based eyelet IDs0–7, closed boolean. Closure requires at least3. points is copied real fixed normalized coordinates and explicit first point when closed. pathLength is successive Euclidean toy lengths. appendEyelet(i) rejects duplicate, invalid, disabled and closed; undo opens closed path first, else removes final point. Reset [0,2,4], open.

Direct native eyelet buttons and separate labeled selector/Append support touch and keyboard, close checkbox, Undo. Real SVG polyline runs through exact eyelet positions. All state local, no navigation/routing service.

## [Spool Winder](../controls/sashiko-spool-winder/README.md)

Turns integer0–48; fullLayers=floor(turns/12), remainder=turns%12. Reset0. Visual four layer bars reflect actual per-layer fraction. No auto timers or simulated progress.

Native range and Wind/Unwind buttons commit real reversible state, independent original spool rotates 30° per turn and layer bars fill; limits disable boundary actions. No motor, real equipment or physical instruction.

See [browser fixture](../tests/browser-a.mjs), [model oracle](../tests/model-a.mjs), [original exact artwork](../provenance/folio-a/lineage.json).

Native DOM method boundary: `append(...nodes)` remains the inherited HTMLElement method, for adding light-DOM Nodes or strings. `appendEyelet(i)` is the distinct numbered-eyelet action; native child insertion never mutates the path value. The native browser and strict TypeScript fixtures check this interface.

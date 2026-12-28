# Folio A — six original native contracts

Six implemented and verified live / fixed target240; actual hosted verification passed.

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


## Actual hosted and interactive verification

At exact repaired source revision `9ef663de3923ca094d82552c375f3eaa9033728a`, [Pages and native verification](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52372805648) passed static checks, strict TypeScript and all six actual Chrome viewport/motion jobs (930/390/320 CSS pixels × normal/reduced motion), including the repaired native HTMLElement.append/appendEyelet contract and official Pages deployment. [CodeQL](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52372805651) passed. The [live interactive gallery](https://brajesh31-dev.github.io/sashiko-thread-controls/) and deployed demos were independently opened in the actual browser. Running Stitch Seam default length8/gap5 displayed64 covered; keyboard End length15/gap5 displayed75; gap Home length15/gap2 displayed90 with actual native form `{length:15,gap:2}`; reset restored length8/gap5 and64. Embroidery Hoop Path default [0,2,4] displayed3 points/87.7; Eyelet6 append gave [0,2,4,5], 4 points/111.5; Close set true and168.8; Undo reopened with closed false and111.5; reset restored3 points/87.7. Four actual security alert lists were empty; main only, no open PRs or issues, 16 topics, Discussions, website and auto-delete setting confirmed. Six distinct controls are implemented and verified live, fixed target240. Independent byte-wide direct HTTP verification of all routes and exact custom404 is deferred due the environment's host access boundary; no exact HTTP byte/404 result is asserted. Actual hosted execution and independently observed interactive browser behavior are separate evidence. This is a verified source preview, not license, release or registry availability.

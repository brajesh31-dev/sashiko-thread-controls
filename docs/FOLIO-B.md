# Folio B — six independent original native contracts

Six additional controls integrated and verified live. Twelve implemented and verified live across both folios, fixed target240.

## [Motif Phase Register](../controls/sashiko-motif-phase-register/README.md)

Integer phase normalized modulo20 (negative inputs wrap). One fixed period20, nearest signed alignmentDelta is −phase for phase≤10, otherwise20−phase; zero returns zero, tie at10 returns−10. distance is its absolute value.

Native range, Shift−1/Shift+1 wrap and Align sets0. Lower separate raster fabric motion translates actual phase while vector motif moves through the same normalized offset; the upper strip remains fixed. No actual historical motif design or garment claim. Reset phase7.

## [Hem Allowance Profile](../controls/sashiko-hem-allowance-profile/README.md)

Four independent integer inset depths0–20 and selected index0–3. Four adjacent fixed25-unit slices of fictional 100×100 rectangle; removedArea=25*sum(depths), retainedArea=10000−removedArea. Defensive copied depths.

Four native range inputs update selected segment and actual stepped polygon. Separate original ring tracks each selected boundary; no real fabric cutting, measurement or preparation. Reset [5,10,15,5], selected1.

## [Thread Color Splice](../controls/sashiko-thread-color-splice/README.md)

Ordered 1–6 segments, each positive integer length and tone indigo/linen/ochre; lengths sum exactly24. selected valid zero-based; boundaries returns actual cumulative totals including0 and24. Split selected length floor/ceil; mergeNext only adjacent same tone; recolor maintains length and order; one previous edit snapshot for undo (not part of form). Programmatic accepted value clears transient history.

Native segment buttons or select choose actual segment, color select changes tone, Split/Merge/Undo commit the real sequence. Original independent guide follows midpoint and actual proportional CSS span width uses length/24. Illegal/no-op actions disabled or return false; native form retains canonical ordered segments. Reset 8/8/8 indigo/linen/ochre.

## [Notch Register Strips](../controls/sashiko-notch-register-strips/README.md)

Fixed marks first [10,35,60,85], second [15,35,65,90]. Offset integer−15..15, tolerance0–5; a match when |first−(second+offset)|≤tolerance. Actual distinct matched pairs include first/second index and signed delta. Wide mark spacing and low tolerance prevent duplicate exact candidate matches.

Native ranges update actual horizontal lower strip translation and highlighted native code notches, independent original raster strip on empty recess. Reset offset0/tolerance2. Local toy spacing only.

## [Miter Border Sampler](../controls/sashiko-miter-border-sampler/README.md)

Fictional outer rectangle100×80, inset0–25, corner miter/square. innerArea=(100−2*inset)*(80−2*inset), borderArea=8000−innerArea. Corner selection changes exact drawn path, not area.

Native range shifts four separately oriented original corner clamps and actual SVG border; select alternate diagonal/square seam path. Reset inset10/miter. No real tailoring procedure.

## [Thread Ply Twist](../controls/sashiko-thread-ply-twist/README.md)

Integer turns0–4, phase normalized0–359, direction left/right. Two graphic strands are sinusoids symmetric around y20; phase and signed rate determine actual internal crossing positions where angle=kπ, endpoints excluded. Zero turns has no discrete crossings.

Native ranges and direction select repaint literal SVG paths and markers; separate original knob rotates according to phase. No motor, real twisting, pressure or physics claim. Reset2 turns/phase0/right.

See [source model](../tests/model-b.mjs), [native browser fixture](../tests/browser-b.mjs) and [original lineage](../provenance/folio-b/lineage.json).


## Actual hosted and interactive verification

At exact Folio B source revision `a95d76b60df195cc1f6366c9a9fa0e59e32f83bd`, [Pages and native verification](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52383390426) passed static checks, strict TypeScript and six actual Chrome viewport/motion jobs (930/390/320 CSS pixels × normal/reduced motion), with official Pages deployment. [CodeQL](https://github.com/brajesh31-dev/sashiko-thread-controls/actions/runs/52383390317) passed. The [live gallery](https://brajesh31-dev.github.io/sashiko-thread-controls/) and deployed controls were observed in an actual browser. Motif Phase Register started phase7/align−7; keyboard End phase19/align1, native form phase19. Shift+1 wrapped to phase0/align0, Shift−1 wrapped to19/align1, Align returned phase0; actual independent linen strips and visible motifs aligned. Thread Color Splice began 8 indigo/8 linen/8 ochre, three segments conserving24; Split produced 4+4 indigo,8 linen,8 ochre, four segments conserving24; Merge next same tone restored three segments; Undo restored four; native reset restored three, with actual native form values matching state. Four actual open security alert lists were empty; main only, no open PRs or issues, 16 topics, website, Discussions and auto-delete verified. All twelve controls are implemented and verified live, fixed target240. Independent wide direct HTTP byte and custom404 verification remains deferred due environment host access boundary; no exact bytes or custom404 outcome is asserted. Actual hosted execution and separately observed live native interactions are distinct verified evidence. No license, release or public registry availability.

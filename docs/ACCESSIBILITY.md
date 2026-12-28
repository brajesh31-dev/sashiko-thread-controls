# Native accessibility and motion

Interaction is possible with physical-looking mechanisms and native labels, not visuals alone. Running stitch, pleat, button spacing and winding use native bounds and ranges. Weave uses a real select and phase range; every crossing exposes an accessible row/column and top ribbon. The hoop provides direct labeled native eyelet buttons and a labeled native select/Append alternative. Native reset, Undo and close-path semantics operate on canonical local state.

## Keyboard and pointer

Native range Home/End and arrows, select and button Enter/Space follow platform semantics. Direct hoop buttons receive focus and use actual native click, tap and key activation. Selected eyelets expose pressed state and are disabled for a second append; native alternative remains available for unselected points. The closed-path state disables appending, and Undo opens before removing. A native disabled fieldset disables the internal controls. Text readouts describe derived values, not merely color.

## Responsive and reduced motion

Labels and output wrap, parent flex/grid children use bounded sizing, original artwork scales without distorting the object. At narrow widths, the gallery uses one column and the standalone native form moves below the instrument. Decorative images have empty alt inside controls; the overview hero has descriptive alternate text. No audio or auto-play. All cosmetics honor prefers-reduced-motion; final values and geometry remain. The actual hosted matrix is prepared at 930, 390 and 320 × standard/reduced, and the verified live source passed all six hosted viewport/motion jobs.

## Verification boundary

See [browser fixture](../tests/browser-a.mjs), [source model](../tests/model-a.mjs) and [testing](TESTING.md). Automated checks supplement, not replace, actual visual and assistive-technology review.

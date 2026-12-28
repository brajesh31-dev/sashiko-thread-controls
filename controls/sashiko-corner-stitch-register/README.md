# Corner Stitch Register

Divide a fictional closed rectangular outline into horizontal and vertical intervals, with unique corner nodes and actual selected ordinal.

![Original fictional textile stage](../../assets/sashiko-d-corner-stitch-register.webp)

## Exact native contract

Horizontal and vertical interval counts integer2–8. Each side emits its start and interior nodes, not its end; total unique nodes2h+2v. Ordered path top left→right, right top→bottom, bottom right→left, left bottom→top; edges assign corners to outgoing side. selected zero-based index clamped to actual count. Reset h4/v3/index0.

Type: `{horizontal:number;vertical:number;index:number}`. Derived/action interface: `readonly perimeterPoints:{x:number;y:number;edge:"top"|"right"|"bottom"|"left"}[];readonly selectedPoint:{x:number;y:number;edge:"top"|"right"|"bottom"|"left"};`. Programmatic valid assignment updates visual and canonical FormData silently; actual user actions emit composed bubbling native input/change as appropriate. Canonical FormData JSON, no external service.

## Physical interaction

Native division and ordinal ranges, Previous/Next actual boundaries. Original detached pointer rotates to each edge with tip at the real selected node; SVG nodes and accessible readout reflect actual unique corners. Normalized local rectangle only, no physical measurement or craft instructions.

## Standalone and accessibility

Import [index.js](index.js) as native ES module and mount `<sashiko-corner-stitch-register name="sample"></sashiko-corner-stitch-register>` inside a native form. Labeled native inputs and buttons, visible keyboard focus, disabled fieldset callback, native reset, independent state and reduced motion. Decorative original images have empty alternate text; native labels and readout carry actual state. [Types](index.d.ts), [API](API.md), [standalone form demo](../../demos/sashiko-corner-stitch-register/index.html) after integration. No reuse/license/registry grant.

## Verification

[Independent source model](../../tests/model-d.mjs) checks actual class domain state, [native browser fixture](../../tests/browser-d.mjs) prepared for real width/motion interaction. Hosted execution pending, no live claim. [Original art lineage](../../provenance/folio-d/lineage.json) and [runtime derivative ledger](../../provenance/folio-d/runtime-lineage.json) preserve exact source and separately measured optimized artwork.

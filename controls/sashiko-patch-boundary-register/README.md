# Patch Boundary Register

Toggle local marked cells on a 4×4 cloth chart; exact exposed unit edges and perimeter including holes and shared edges.

![Original fictional textile stage](../../assets/sashiko-f-patch-boundary-register.webp)

## Exact native contract

Exactly 16 Boolean cells, zero-based row-major. Area counts marks; boundaryEdges lists marked-cell exposed top/right/bottom/left sides in deterministic cell/side order; a shared side with another marked cell is excluded, including inner hole boundaries. Perimeter is count of unit exposed sides. Reset marks0,1,4.

Type: `{cells:boolean[]}`. Derived/action interface: `readonly area:number;readonly boundaryEdges:{cell:number;side:"top"|"right"|"bottom"|"left"}[];readonly perimeter:number;toggleCell(i:number):boolean;`. Programmatic valid assignment updates visual and canonical FormData silently; actual user actions emit composed bubbling native input/change as appropriate. Canonical FormData JSON, no external service.

## Physical interaction

Native cell buttons toggle original individual cloth patches and actual SVG segments trace the exposed unit edges; Mark all/Clear chart and native reset. Exact local shape only, no real measurement or fabrication.

## Standalone and accessibility

Import [index.js](index.js) as native ES module and mount `<sashiko-patch-boundary-register name="sample"></sashiko-patch-boundary-register>` inside a native form. Labeled native inputs and buttons, visible keyboard focus, disabled fieldset callback, native reset, independent state and reduced motion. Decorative original images have empty alternate text; native labels and readout carry actual state. [Types](index.d.ts), [API](API.md), [standalone form demo](../../demos/sashiko-patch-boundary-register/index.html) after integration. No reuse/license/registry grant.

## Verification

[Independent source model](../../tests/model-f.mjs) checks actual class domain state, [native browser fixture](../../tests/browser-f.mjs) prepared for real width/motion interaction. Hosted execution pending, no live claim. [Original art lineage](../../provenance/folio-f/lineage.json) and [runtime derivative ledger](../../provenance/folio-f/runtime-lineage.json) preserve exact source and separately measured optimized artwork.

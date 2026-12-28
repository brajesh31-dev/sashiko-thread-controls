# Stitch Orbit Partition

Editable 4×4 local chart, quarter- or half-turn transformation orbits with actual membership and uniformity.

![Original fictional textile stage](../../assets/sashiko-f-stitch-orbit-partition.webp)

## Exact native contract

16 Boolean tone cells; selected0–15; rotation turn1 (90° clockwise) or2 (180°), mode inspect/tone. Apply rotation until return to starting cell, label disjoint groups by smallest cell scan order, sorted members; uniform iff all same tone. Reset marked0,3,12,15,5; turn1 selected0 inspect.

Type: `{cells:boolean[];turn:1|2;selected:number;mode:"inspect"|"tone"}`. Derived/action interface: `readonly orbits:{label:number;cells:number[];uniform:boolean}[];readonly selectedOrbit:{label:number;cells:number[];uniform:boolean};readonly uniformCount:number;toggleTone(i:number):boolean;`. Programmatic valid assignment updates visual and canonical FormData silently; actual user actions emit composed bubbling native input/change as appropriate. Canonical FormData JSON, no external service.

## Physical interaction

Native cells inspect or toggle according to mode; native transform select changes actual orbit partition, detached frame follows selected cell and all orbit members visibly outlined. Read exact orbit membership and uniform flags; no mirror repair, real defect correction or identity claim.

## Standalone and accessibility

Import [index.js](index.js) as native ES module and mount `<sashiko-stitch-orbit-partition name="sample"></sashiko-stitch-orbit-partition>` inside a native form. Labeled native inputs and buttons, visible keyboard focus, disabled fieldset callback, native reset, independent state and reduced motion. Decorative original images have empty alternate text; native labels and readout carry actual state. [Types](index.d.ts), [API](API.md), [standalone form demo](../../demos/sashiko-stitch-orbit-partition/index.html) after integration. No reuse/license/registry grant.

## Verification

[Independent source model](../../tests/model-f.mjs) checks actual class domain state, [native browser fixture](../../tests/browser-f.mjs) prepared for real width/motion interaction. Hosted execution pending, no live claim. [Original art lineage](../../provenance/folio-f/lineage.json) and [runtime derivative ledger](../../provenance/folio-f/runtime-lineage.json) preserve exact source and separately measured optimized artwork.

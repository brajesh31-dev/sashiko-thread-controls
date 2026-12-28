# Palette Graduated Threshold Tray

Two strictly ordered cut points classify fixed fictional tone samples into three exact intervals with boundary equality convention.

![Original fictional textile stage](../../assets/sashiko-f-palette-graduated-threshold-tray.webp)

## Exact native contract

Ordered integer lower/upper cut points 0≤low<high≤100. Fixed numeric samples [0,12,24,36,48,60,72,84,100]. Class0 x<low, class1 low≤x<high, class2 x≥high; classes and classCounts exact. Selected sample0–8, reset low24 high72 selected2. UI ranges constrain each other, invalid assignment rejected.

Type: `{low:number;high:number;selected:number}`. Derived/action interface: `readonly samples:number[];readonly classes:number[];readonly classCounts:number[];readonly selectedClass:number;`. Programmatic valid assignment updates visual and canonical FormData silently; actual user actions emit composed bubbling native input/change as appropriate. Canonical FormData JSON, no external service.

## Physical interaction

Two independent native ranges actuate real brass tabs on cloth spectrum; colored zone widths and sample class flags update; the selected sample button exposes exact class. No ranking, continuous color science or real textile/material inference.

## Standalone and accessibility

Import [index.js](index.js) as native ES module and mount `<sashiko-palette-graduated-threshold-tray name="sample"></sashiko-palette-graduated-threshold-tray>` inside a native form. Labeled native inputs and buttons, visible keyboard focus, disabled fieldset callback, native reset, independent state and reduced motion. Decorative original images have empty alternate text; native labels and readout carry actual state. [Types](index.d.ts), [API](API.md), [standalone form demo](../../demos/sashiko-palette-graduated-threshold-tray/index.html) after integration. No reuse/license/registry grant.

## Verification

[Independent source model](../../tests/model-f.mjs) checks actual class domain state, [native browser fixture](../../tests/browser-f.mjs) prepared for real width/motion interaction. Hosted execution pending, no live claim. [Original art lineage](../../provenance/folio-f/lineage.json) and [runtime derivative ledger](../../provenance/folio-f/runtime-lineage.json) preserve exact source and separately measured optimized artwork.

# Nearest Mark Field

Editable toy 4×4 marks, selected cell, exact Manhattan minimum and all tied nearest marks.

![Original fictional textile stage](../../assets/sashiko-e-nearest-mark-field.webp)

## Exact native contract

Boolean array16, selected0–15, mode inspect or mark. Minimum Manhattan distance between selected and every marked cell is nullable for empty, nearestCells lists every exact tied mark in ascending order. Toggle selects edited mark, reset marks0,2,12 selected1 inspect.

Type: `{cells:boolean[];selected:number;mode:"inspect"|"mark"}`. Derived/action interface: `readonly minimumDistance:number|null;readonly nearestCells:number[];toggleMark(i:number):boolean;`. Programmatic valid assignment updates visual and canonical FormData silently; actual user actions emit composed bubbling native input/change as appropriate. Canonical FormData JSON, no external service.

## Physical interaction

Native cell buttons inspect or toggle based on chosen mode, range selects cell, Toggle selected and Clear marks. Detached brass ring follows actual selected cell and ties remain visible. No real location, route, navigation, targeting, diagnosis or repair.

## Standalone and accessibility

Import [index.js](index.js) as native ES module and mount `<sashiko-nearest-mark-field name="sample"></sashiko-nearest-mark-field>` inside a native form. Labeled native inputs and buttons, visible keyboard focus, disabled fieldset callback, native reset, independent state and reduced motion. Decorative original images have empty alternate text; native labels and readout carry actual state. [Types](index.d.ts), [API](API.md), [standalone form demo](../../demos/sashiko-nearest-mark-field/index.html) after integration. No reuse/license/registry grant.

## Verification

[Independent source model](../../tests/model-e.mjs) checks actual class domain state, [native browser fixture](../../tests/browser-e.mjs) prepared for real width/motion interaction. Hosted execution pending, no live claim. [Original art lineage](../../provenance/folio-e/lineage.json) and [runtime derivative ledger](../../provenance/folio-e/runtime-lineage.json) preserve exact source and separately measured optimized artwork.

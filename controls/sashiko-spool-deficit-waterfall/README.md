# Spool Deficit Waterfall

Six signed fictional increments; exact running levels, minimum required initial reserve, first deficit and recovered path.

![Original fictional textile stage](../../assets/sashiko-g-spool-deficit-waterfall.webp)

## Exact native contract

Initial integer0–36; six increments integers−6..6; selected0–5. Prefix sums and levels include initial, minimumInitial=max(0,−min(0,prefix)), shortfall=max(0,minimumInitial−initial), firstDeficit earliest negative level or null. recoveredLevels uses max(initial,minimumInitial) without changing increments. Reset initial2 increments[-3,2,-4,6,-2,3], selected2.

Type: `{initial:number;increments:number[];selected:number}`. Derived/action interface: `readonly prefixIncrements:number[];readonly levels:number[];readonly minimumInitial:number;readonly shortfall:number;readonly firstDeficit:number|null;readonly recoveredLevels:number[];`. Programmatic valid assignment updates visual and canonical FormData silently; actual user actions emit composed bubbling native input/change as appropriate. Canonical FormData JSON, no external service.

## Physical interaction

Native selected spool slot and independent initial/increment sliders. Each actual spool moves vertically with signed running level; brass marker selected slot; Use required reserve sets initial to max(current,required) with no changes to increments. Not real cash, safety reserve, engineering or production.

## Standalone and accessibility

Import [index.js](index.js) as native ES module and mount `<sashiko-spool-deficit-waterfall name="sample"></sashiko-spool-deficit-waterfall>` inside a native form. Labeled native inputs and buttons, visible keyboard focus, disabled fieldset callback, native reset, independent state and reduced motion. Decorative original images have empty alternate text; native labels and readout carry actual state. [Types](index.d.ts), [API](API.md), [standalone form demo](../../demos/sashiko-spool-deficit-waterfall/index.html) after integration. No reuse/license/registry grant.

## Verification

[Independent source model](../../tests/model-g.mjs) checks actual class domain state, [native browser fixture](../../tests/browser-g.mjs) prepared for real width/motion interaction. Hosted execution pending, no live claim. [Original art lineage](../../provenance/folio-g/lineage.json) and [runtime derivative ledger](../../provenance/folio-g/runtime-lineage.json) preserve exact source and separately measured optimized artwork.

# Fiber Coupon Ledger

Six independent fictional coupon weights and eligibility flags; exact subset-sum multiplicity, witnesses and zero-target empty subset.

![Original fictional textile stage](../../assets/sashiko-g-fiber-coupon-ledger.webp)

## Exact native contract

Six distinct labeled weights integers1–6, eligible Boolean flags, selected0–5, target0–36, witness ordinal clamped to existing witness count or0 empty. Enumerate each eligible subset exactly once by numeric bitmask, distribution37 exact counts; witnesses list sorted labeled indexes per mask; selectedWitness null absent and [] for empty subset. Reset weights1,2,2,3,4,5 all enabled selected0 target3 witness0.

Type: `{weights:number[];enabled:boolean[];selected:number;target:number;witness:number}`. Derived/action interface: `readonly distribution:number[];readonly witnesses:number[][];readonly witnessCount:number;readonly selectedWitness:number[]|null;`. Programmatic valid assignment updates visual and canonical FormData silently; actual user actions emit composed bubbling native input/change as appropriate. Canonical FormData JSON, no external service.

## Physical interaction

Native coupon buttons toggle eligibility and select label; independent selected select, weight and target ranges; previous/next bounded witness navigation. Actual original cloth coupons physically lift into the witness area and derived label receipt; distinct equal-weight labels retain multiplicity. No cash coupon, purchase or financial planning.

## Standalone and accessibility

Import [index.js](index.js) as native ES module and mount `<sashiko-fiber-coupon-ledger name="sample"></sashiko-fiber-coupon-ledger>` inside a native form. Labeled native inputs and buttons, visible keyboard focus, disabled fieldset callback, native reset, independent state and reduced motion. Decorative original images have empty alternate text; native labels and readout carry actual state. [Types](index.d.ts), [API](API.md), [standalone form demo](../../demos/sashiko-fiber-coupon-ledger/index.html) after integration. No reuse/license/registry grant.

## Verification

[Independent source model](../../tests/model-g.mjs) checks actual class domain state, [native browser fixture](../../tests/browser-g.mjs) prepared for real width/motion interaction. Hosted execution pending, no live claim. [Original art lineage](../../provenance/folio-g/lineage.json) and [runtime derivative ledger](../../provenance/folio-g/runtime-lineage.json) preserve exact source and separately measured optimized artwork.

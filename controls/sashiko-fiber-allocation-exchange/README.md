# Fiber Allocation Exchange

Four local token bins, distinct source/destination and bounded transfer request, exact conservation, rejection and one undo.

![Original fictional textile stage](../../assets/sashiko-f-fiber-allocation-exchange.webp)

## Exact native contract

Four integer bins0–12 with sum12, source/destination distinct zero-based, amount1–12. Transfer succeeds only if source has amount; otherwise returns false, updates rejection readout but leaves canonical state unchanged. One successful transfer snapshot contains exact bins and source/destination/amount plus visual token identities; undo restores exact pre-transfer state; valid programmatic assignment clears history. Source/destination selecting the other swaps identities; reset bins6,2,4,0 source0 destination3 amount2.

Type: `{bins:number[];source:number;destination:number;amount:number}`. Derived/action interface: `readonly total:number;readonly canTransfer:boolean;readonly canUndo:boolean;readonly lastResult:string;transferSelected():boolean;undoTransfer():boolean;`. Programmatic valid assignment updates visual and canonical FormData silently; actual user actions emit composed bubbling native input/change as appropriate. Canonical FormData JSON, no external service.

## Physical interaction

Native bin buttons choose source, native selects choose source/destination, range request and transfer/undo. Actual twelve independent original skeins move between bins; conservation, insufficient rejection and rollback visible. No real transfer, purchases, accounts, storage or booking.

## Standalone and accessibility

Import [index.js](index.js) as native ES module and mount `<sashiko-fiber-allocation-exchange name="sample"></sashiko-fiber-allocation-exchange>` inside a native form. Labeled native inputs and buttons, visible keyboard focus, disabled fieldset callback, native reset, independent state and reduced motion. Decorative original images have empty alternate text; native labels and readout carry actual state. [Types](index.d.ts), [API](API.md), [standalone form demo](../../demos/sashiko-fiber-allocation-exchange/index.html) after integration. No reuse/license/registry grant.

## Verification

[Independent source model](../../tests/model-f.mjs) checks actual class domain state, [native browser fixture](../../tests/browser-f.mjs) prepared for real width/motion interaction. Hosted execution pending, no live claim. [Original art lineage](../../provenance/folio-f/lineage.json) and [runtime derivative ledger](../../provenance/folio-f/runtime-lineage.json) preserve exact source and separately measured optimized artwork.

// Type-only native contract; standalone JS registers the independent element.
export interface SashikoFiberCouponLedgerElement extends HTMLElement { value:{weights:number[];enabled:boolean[];selected:number;target:number;witness:number}; readonly distribution:number[];readonly witnesses:number[][];readonly witnessCount:number;readonly selectedWitness:number[]|null; }
declare global {interface HTMLElementTagNameMap { "sashiko-fiber-coupon-ledger":SashikoFiberCouponLedgerElement; }}

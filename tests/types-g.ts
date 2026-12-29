import type {SashikoPatchHoleCensusElement} from "../controls/sashiko-patch-hole-census/index.js";
const e0:SashikoPatchHoleCensusElement=document.createElement("sashiko-patch-hole-census");
e0.matches("sashiko-patch-hole-census");
e0.append(document.createElement("span"),"native text");
import type {SashikoPaletteCumulativeRemapElement} from "../controls/sashiko-palette-cumulative-remap/index.js";
const e1:SashikoPaletteCumulativeRemapElement=document.createElement("sashiko-palette-cumulative-remap");
e1.matches("sashiko-palette-cumulative-remap");
e1.append(document.createElement("span"),"native text");
import type {SashikoLoomPairMatchingElement} from "../controls/sashiko-loom-pair-matching/index.js";
const e2:SashikoLoomPairMatchingElement=document.createElement("sashiko-loom-pair-matching");
e2.matches("sashiko-loom-pair-matching");
e2.append(document.createElement("span"),"native text");
import type {SashikoSpoolDeficitWaterfallElement} from "../controls/sashiko-spool-deficit-waterfall/index.js";
const e3:SashikoSpoolDeficitWaterfallElement=document.createElement("sashiko-spool-deficit-waterfall");
e3.matches("sashiko-spool-deficit-waterfall");
e3.append(document.createElement("span"),"native text");
import type {SashikoNeedleTransitionTallyElement} from "../controls/sashiko-needle-transition-tally/index.js";
const e4:SashikoNeedleTransitionTallyElement=document.createElement("sashiko-needle-transition-tally");
e4.matches("sashiko-needle-transition-tally");
e4.append(document.createElement("span"),"native text");
import type {SashikoFiberCouponLedgerElement} from "../controls/sashiko-fiber-coupon-ledger/index.js";
const e5:SashikoFiberCouponLedgerElement=document.createElement("sashiko-fiber-coupon-ledger");
e5.matches("sashiko-fiber-coupon-ledger");
e5.append(document.createElement("span"),"native text");
e0.value={cells:Array(16).fill(false),selected:0,mode:"inspect"};const h:number=e0.holeCount;e0.toggleCell(1);
e1.value={counts:[0,1,2,3,4,5],selected:2};const level:number|null=e1.selectedLevel;
e2.value={cells:Array(16).fill(true)};const pairs:{row:number;col:number}[]=e2.pairs;e2.toggleEdge(1,1);
e3.value={initial:0,increments:[-1,2,0,3,-4,5],selected:2};const first:number|null=e3.firstDeficit;
e4.value={tokens:[0,1,2,0,1,2],selected:0,from:0,to:1};const matrix:number[][]=e4.transitionMatrix;
e5.value={weights:[1,2,3,4,5,6],enabled:[true,false,true,false,true,true],target:3,witness:0,selected:1};const witness:number[]|null=e5.selectedWitness;
// @ts-expect-error readonly derived hole count
e0.holeCount=4;
// @ts-expect-error invalid mode
e0.value={cells:[true],selected:0,mode:"repair"};
// @ts-expect-error numeric target
e5.value={weights:[1],enabled:[true],target:"three",witness:0,selected:0};

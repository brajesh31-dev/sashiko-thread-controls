import type {SashikoStitchLegendCascadeElement} from "../controls/sashiko-stitch-legend-cascade/index.js";
const e0:SashikoStitchLegendCascadeElement=document.createElement("sashiko-stitch-legend-cascade");
e0.matches("sashiko-stitch-legend-cascade");
e0.append(document.createElement("span"),"native text");
import type {SashikoWindowCensusRibbonElement} from "../controls/sashiko-window-census-ribbon/index.js";
const e1:SashikoWindowCensusRibbonElement=document.createElement("sashiko-window-census-ribbon");
e1.matches("sashiko-window-census-ribbon");
e1.append(document.createElement("span"),"native text");
import type {SashikoSeamDependencyTicketsElement} from "../controls/sashiko-seam-dependency-tickets/index.js";
const e2:SashikoSeamDependencyTicketsElement=document.createElement("sashiko-seam-dependency-tickets");
e2.matches("sashiko-seam-dependency-tickets");
e2.append(document.createElement("span"),"native text");
import type {SashikoCrossStitchPairLedgerElement} from "../controls/sashiko-cross-stitch-pair-ledger/index.js";
const e3:SashikoCrossStitchPairLedgerElement=document.createElement("sashiko-cross-stitch-pair-ledger");
e3.matches("sashiko-cross-stitch-pair-ledger");
e3.append(document.createElement("span"),"native text");
import type {SashikoMotifPermutationRankElement} from "../controls/sashiko-motif-permutation-rank/index.js";
const e4:SashikoMotifPermutationRankElement=document.createElement("sashiko-motif-permutation-rank");
e4.matches("sashiko-motif-permutation-rank");
e4.append(document.createElement("span"),"native text");
import type {SashikoNearestMarkFieldElement} from "../controls/sashiko-nearest-mark-field/index.js";
const e5:SashikoNearestMarkFieldElement=document.createElement("sashiko-nearest-mark-field");
e5.matches("sashiko-nearest-mark-field");
e5.append(document.createElement("span"),"native text");
e0.value={tones:["indigo",null,"ochre"],selected:2};const token:string=e0.effectiveTone;
e1.value={cells:Array(12).fill(false),width:3,start:0};const counts:number[]=e1.windowCounts;
e2.value={completed:[false,false,false,false],selected:1};e2.completeSelected();const ready:number[]=e2.readyTickets;
e3.value={cells:Array(16).fill(0),diagonal:1,selected:4};e3.toggleDiagonal(4);
e4.value={order:[3,2,1,0],selected:0};const rank:number=e4.rank;e4.seekRank(2);
e5.value={cells:Array(16).fill(false),selected:3,mode:"inspect"};const distance:number|null=e5.minimumDistance;
// @ts-expect-error root cannot inherit
e0.value={tones:[null,null,null],selected:0};
// @ts-expect-error derived result readonly
e4.rank=12;
// @ts-expect-error invalid diagonal
e3.value={cells:[0],diagonal:3,selected:0};

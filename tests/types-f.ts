import type {SashikoPatchBoundaryRegisterElement} from "../controls/sashiko-patch-boundary-register/index.js";
const e0:SashikoPatchBoundaryRegisterElement=document.createElement("sashiko-patch-boundary-register");
e0.matches("sashiko-patch-boundary-register");
e0.append(document.createElement("span"),"native text");
import type {SashikoSpoolSuffixReservationsElement} from "../controls/sashiko-spool-suffix-reservations/index.js";
const e1:SashikoSpoolSuffixReservationsElement=document.createElement("sashiko-spool-suffix-reservations");
e1.matches("sashiko-spool-suffix-reservations");
e1.append(document.createElement("span"),"native text");
import type {SashikoMotifRotationCanonicalizerElement} from "../controls/sashiko-motif-rotation-canonicalizer/index.js";
const e2:SashikoMotifRotationCanonicalizerElement=document.createElement("sashiko-motif-rotation-canonicalizer");
e2.matches("sashiko-motif-rotation-canonicalizer");
e2.append(document.createElement("span"),"native text");
import type {SashikoStitchOrbitPartitionElement} from "../controls/sashiko-stitch-orbit-partition/index.js";
const e3:SashikoStitchOrbitPartitionElement=document.createElement("sashiko-stitch-orbit-partition");
e3.matches("sashiko-stitch-orbit-partition");
e3.append(document.createElement("span"),"native text");
import type {SashikoPaletteGraduatedThresholdTrayElement} from "../controls/sashiko-palette-graduated-threshold-tray/index.js";
const e4:SashikoPaletteGraduatedThresholdTrayElement=document.createElement("sashiko-palette-graduated-threshold-tray");
e4.matches("sashiko-palette-graduated-threshold-tray");
e4.append(document.createElement("span"),"native text");
import type {SashikoFiberAllocationExchangeElement} from "../controls/sashiko-fiber-allocation-exchange/index.js";
const e5:SashikoFiberAllocationExchangeElement=document.createElement("sashiko-fiber-allocation-exchange");
e5.matches("sashiko-fiber-allocation-exchange");
e5.append(document.createElement("span"),"native text");
e0.value={cells:Array(16).fill(false)};const per:number=e0.perimeter;e0.toggleCell(1);
e1.value={capacities:[0,1,2,3,4,5],requests:[0,0,0,1,1,2],selected:3};const feasible:boolean=e1.feasible;
e2.value={tokens:[0,1,2,0,1,2],offset:1,selected:1};const offsets:number[]=e2.canonicalOffsets;
e3.value={cells:Array(16).fill(false),turn:2,selected:0,mode:"inspect"};e3.toggleTone(3);
e4.value={low:12,high:60,selected:2};const counts:number[]=e4.classCounts;
e5.value={bins:[6,2,4,0],source:0,destination:3,amount:2};e5.transferSelected();e5.undoTransfer();
// @ts-expect-error derived perimeter readonly
e0.perimeter=2;
// @ts-expect-error invalid orbit rotation
e3.value={cells:[true],turn:3,selected:0,mode:"inspect"};
// @ts-expect-error numeric amount
e5.value={bins:[6,2,4,0],source:0,destination:3,amount:"two"};

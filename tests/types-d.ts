import type {SashikoCornerStitchRegisterElement} from "../controls/sashiko-corner-stitch-register/index.js";
const e0:SashikoCornerStitchRegisterElement=document.createElement("sashiko-corner-stitch-register");
e0.matches("sashiko-corner-stitch-register");
e0.append(document.createElement("span"),"native text");
import type {SashikoPatchEdgeMatchTrayElement} from "../controls/sashiko-patch-edge-match-tray/index.js";
const e1:SashikoPatchEdgeMatchTrayElement=document.createElement("sashiko-patch-edge-match-tray");
e1.matches("sashiko-patch-edge-match-tray");
e1.append(document.createElement("span"),"native text");
import type {SashikoBlockMajorityProofElement} from "../controls/sashiko-block-majority-proof/index.js";
const e2:SashikoBlockMajorityProofElement=document.createElement("sashiko-block-majority-proof");
e2.matches("sashiko-block-majority-proof");
e2.append(document.createElement("span"),"native text");
import type {SashikoParityChartProofElement} from "../controls/sashiko-parity-chart-proof/index.js";
const e3:SashikoParityChartProofElement=document.createElement("sashiko-parity-chart-proof");
e3.matches("sashiko-parity-chart-proof");
e3.append(document.createElement("span"),"native text");
import type {SashikoMotifPeriodFinderElement} from "../controls/sashiko-motif-period-finder/index.js";
const e4:SashikoMotifPeriodFinderElement=document.createElement("sashiko-motif-period-finder");
e4.matches("sashiko-motif-period-finder");
e4.append(document.createElement("span"),"native text");
import type {SashikoDefectRegionInspectorElement} from "../controls/sashiko-defect-region-inspector/index.js";
const e5:SashikoDefectRegionInspectorElement=document.createElement("sashiko-defect-region-inspector");
e5.matches("sashiko-defect-region-inspector");
e5.append(document.createElement("span"),"native text");
e0.value={horizontal:2,vertical:3,index:4};const edge:"top"|"right"|"bottom"|"left"=e0.selectedPoint.edge;
e1.value={turns:[0,1,2,3],selected:1};const n:number=e1.matchCount;
e2.value={cells:Array(36).fill(false),tie:true,block:4};const b:boolean=e2.outputGrid[0];
e3.value={cells:Array(16).fill(false)};e3.toggleCell(2);const candidate:{row:number;col:number}|null=e3.candidate;
e4.value={cells:Array(12).fill(false)};const period:number=e4.period;
e5.value={cells:Array(16).fill(false),selected:null};const regions:number[]=e5.largestTies;
// @ts-expect-error invalid selected index type
e1.value={turns:[0,1,2,3],selected:"first"};
// @ts-expect-error derived result readonly
e4.period=4;
// @ts-expect-error invalid parity cells type
e3.value={cells:["odd"]};

import type {SashikoChartReadingShuttleElement} from "../controls/sashiko-chart-reading-shuttle/index.js";
const e0:SashikoChartReadingShuttleElement=document.createElement("sashiko-chart-reading-shuttle");
e0.matches("sashiko-chart-reading-shuttle");
e0.append(document.createElement("span"),"native text");
import type {SashikoDarningPatchPlannerElement} from "../controls/sashiko-darning-patch-planner/index.js";
const e1:SashikoDarningPatchPlannerElement=document.createElement("sashiko-darning-patch-planner");
e1.matches("sashiko-darning-patch-planner");
e1.append(document.createElement("span"),"native text");
import type {SashikoMotifLegendKeyElement} from "../controls/sashiko-motif-legend-key/index.js";
const e2:SashikoMotifLegendKeyElement=document.createElement("sashiko-motif-legend-key");
e2.matches("sashiko-motif-legend-key");
e2.append(document.createElement("span"),"native text");
import type {SashikoSelvedgeSamplingRailElement} from "../controls/sashiko-selvedge-sampling-rail/index.js";
const e3:SashikoSelvedgeSamplingRailElement=document.createElement("sashiko-selvedge-sampling-rail");
e3.matches("sashiko-selvedge-sampling-rail");
e3.append(document.createElement("span"),"native text");
import type {SashikoNestedStitchExpansionCardElement} from "../controls/sashiko-nested-stitch-expansion-card/index.js";
const e4:SashikoNestedStitchExpansionCardElement=document.createElement("sashiko-nested-stitch-expansion-card");
e4.matches("sashiko-nested-stitch-expansion-card");
e4.append(document.createElement("span"),"native text");
import type {SashikoColorworkFloatInspectorElement} from "../controls/sashiko-colorwork-float-inspector/index.js";
const e5:SashikoColorworkFloatInspectorElement=document.createElement("sashiko-colorwork-float-inspector");
e5.matches("sashiko-colorwork-float-inspector");
e5.append(document.createElement("span"),"native text");
e0.value={mode:"serpentine",index:5};const coord:number=e0.coordinate.col;
e1.value={anchors:[{row:1,col:1}],draft:{row:2,col:2}};e1.placePatch();e1.removeLastPatch();const coverage:number[]=e1.coverageCounts;
e2.value={mapping:{A:"dot",B:"cross",C:"dot"},selected:"B"};const counts:number=e2.glyphCounts.dot;
e3.value={step:3,offset:2,selected:0};const sampled:number[]=e3.sampledIndices;
e4.value={first:2,second:3,outer:1};const expanded:string[]=e4.expanded;
e5.value={cells:Array(24).fill(false),axis:"column",line:5,threshold:3};e5.toggleCell(0);const longest:number=e5.longestRun;
// @ts-expect-error unsupported traversal mode
e0.value={mode:"diagonal",index:0};
// @ts-expect-error readonly coverage
e1.repairedCount=0;
// @ts-expect-error unsupported axis
e5.value={cells:[],axis:"diagonal",line:0,threshold:1};

import type {SashikoRunningStitchSeamElement} from "../controls/sashiko-running-stitch-seam/index.js";
const e0:SashikoRunningStitchSeamElement=document.createElement("sashiko-running-stitch-seam");
e0.matches("sashiko-running-stitch-seam");
import type {SashikoPleatFoldRackElement} from "../controls/sashiko-pleat-fold-rack/index.js";
const e1:SashikoPleatFoldRackElement=document.createElement("sashiko-pleat-fold-rack");
e1.matches("sashiko-pleat-fold-rack");
import type {SashikoWeaveInterlacerElement} from "../controls/sashiko-weave-interlacer/index.js";
const e2:SashikoWeaveInterlacerElement=document.createElement("sashiko-weave-interlacer");
e2.matches("sashiko-weave-interlacer");
import type {SashikoButtonSpacingPlacketElement} from "../controls/sashiko-button-spacing-placket/index.js";
const e3:SashikoButtonSpacingPlacketElement=document.createElement("sashiko-button-spacing-placket");
e3.matches("sashiko-button-spacing-placket");
import type {SashikoEmbroideryHoopPathElement} from "../controls/sashiko-embroidery-hoop-path/index.js";
const e4:SashikoEmbroideryHoopPathElement=document.createElement("sashiko-embroidery-hoop-path");
e4.matches("sashiko-embroidery-hoop-path");
import type {SashikoSpoolWinderElement} from "../controls/sashiko-spool-winder/index.js";
const e5:SashikoSpoolWinderElement=document.createElement("sashiko-spool-winder");
e5.matches("sashiko-spool-winder");
e0.value={length:8,gap:5};const coverage:number=e0.coverage;
e1.value={count:4,depth:3};const remaining:number=e1.remaining;
e2.value={pattern:"basket",phase:2};const matrix:boolean[][]=e2.matrix;
e3.value={count:6,inset:15};const positions:number[]=e3.positions;
e4.value={path:[0,1,2],closed:true};const length:number=e4.pathLength;e4.undo();e4.appendEyelet(5);
const nativeAppendResult:void=e4.append(document.createElement("span"),"native text");
// @ts-expect-error native append takes Nodes or strings, not numeric eyelet IDs
e4.append(5);
e5.value={turns:24};const layers:number=e5.fullLayers;
// @ts-expect-error unsupported weave rule
e2.value={pattern:"other",phase:0};
// @ts-expect-error readonly output
e0.coverage=3;
// @ts-expect-error invalid path type
e4.value={path:["A"],closed:false};

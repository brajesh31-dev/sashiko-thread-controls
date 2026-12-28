import type {SashikoMotifPhaseRegisterElement} from "../controls/sashiko-motif-phase-register/index.js";
const e0:SashikoMotifPhaseRegisterElement=document.createElement("sashiko-motif-phase-register");
e0.matches("sashiko-motif-phase-register");
e0.append(document.createElement("span"),"native text");
import type {SashikoHemAllowanceProfileElement} from "../controls/sashiko-hem-allowance-profile/index.js";
const e1:SashikoHemAllowanceProfileElement=document.createElement("sashiko-hem-allowance-profile");
e1.matches("sashiko-hem-allowance-profile");
e1.append(document.createElement("span"),"native text");
import type {SashikoThreadColorSpliceElement} from "../controls/sashiko-thread-color-splice/index.js";
const e2:SashikoThreadColorSpliceElement=document.createElement("sashiko-thread-color-splice");
e2.matches("sashiko-thread-color-splice");
e2.append(document.createElement("span"),"native text");
import type {SashikoNotchRegisterStripsElement} from "../controls/sashiko-notch-register-strips/index.js";
const e3:SashikoNotchRegisterStripsElement=document.createElement("sashiko-notch-register-strips");
e3.matches("sashiko-notch-register-strips");
e3.append(document.createElement("span"),"native text");
import type {SashikoMiterBorderSamplerElement} from "../controls/sashiko-miter-border-sampler/index.js";
const e4:SashikoMiterBorderSamplerElement=document.createElement("sashiko-miter-border-sampler");
e4.matches("sashiko-miter-border-sampler");
e4.append(document.createElement("span"),"native text");
import type {SashikoThreadPlyTwistElement} from "../controls/sashiko-thread-ply-twist/index.js";
const e5:SashikoThreadPlyTwistElement=document.createElement("sashiko-thread-ply-twist");
e5.matches("sashiko-thread-ply-twist");
e5.append(document.createElement("span"),"native text");
e0.value={phase:19};const d:number=e0.alignmentDelta;
e1.value={depths:[1,2,3,4],selected:2};const area:number=e1.retainedArea;
e2.value={segments:[{length:24,tone:"indigo"}],selected:0};e2.splitSelected();e2.mergeNext();e2.recolorSelected("linen");e2.undoSplice();
e3.value={offset:-5,tolerance:2};const pairs:number=e3.matchingNotches.length;
e4.value={inset:25,corner:"miter"};const border:number=e4.borderArea;
e5.value={turns:4,phase:15,direction:"left"};const xs:number[]=e5.crossingPositions;
// @ts-expect-error unsupported tone
e2.recolorSelected("other");
// @ts-expect-error derived area is readonly
e1.retainedArea=1;
// @ts-expect-error unsupported direction
e5.value={turns:1,phase:1,direction:"up"};

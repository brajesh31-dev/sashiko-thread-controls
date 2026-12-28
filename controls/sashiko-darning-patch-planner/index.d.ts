// Type-only contract; native index.js registers the independent element.
export interface SashikoDarningPatchPlannerElement extends HTMLElement { value:{anchors:{row:number;col:number}[];draft:{row:number;col:number}}; readonly coverageCounts:number[];readonly repairedCount:number;readonly overlapCount:number;placePatch():boolean;removeLastPatch():boolean; }
declare global {interface HTMLElementTagNameMap { "sashiko-darning-patch-planner":SashikoDarningPatchPlannerElement; }}

// Type-only native contract; standalone JS registers the independent element.
export interface SashikoMotifRotationCanonicalizerElement extends HTMLElement { value:{tokens:number[];offset:number;selected:number}; readonly rotations:number[][];readonly canonicalRotation:number[];readonly canonicalOffsets:number[];readonly selectedRotation:number[];readonly isCanonical:boolean; }
declare global {interface HTMLElementTagNameMap { "sashiko-motif-rotation-canonicalizer":SashikoMotifRotationCanonicalizerElement; }}

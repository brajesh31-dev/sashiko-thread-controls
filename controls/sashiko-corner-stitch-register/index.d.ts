// Type-only native contract; standalone JS registers the independent element.
export interface SashikoCornerStitchRegisterElement extends HTMLElement { value:{horizontal:number;vertical:number;index:number}; readonly perimeterPoints:{x:number;y:number;edge:"top"|"right"|"bottom"|"left"}[];readonly selectedPoint:{x:number;y:number;edge:"top"|"right"|"bottom"|"left"}; }
declare global {interface HTMLElementTagNameMap { "sashiko-corner-stitch-register":SashikoCornerStitchRegisterElement; }}

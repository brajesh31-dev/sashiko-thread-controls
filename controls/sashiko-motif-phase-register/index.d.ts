// Type-only contract; native index.js registers the independent element.
export interface SashikoMotifPhaseRegisterElement extends HTMLElement { value:{phase:number}; readonly alignmentDelta:number;readonly distance:number; }
declare global {interface HTMLElementTagNameMap { "sashiko-motif-phase-register":SashikoMotifPhaseRegisterElement; }}

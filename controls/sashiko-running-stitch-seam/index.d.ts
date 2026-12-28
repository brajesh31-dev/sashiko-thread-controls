// Type-only native element contract; runtime index.js registers the tag.
export interface SashikoRunningStitchSeamElement extends HTMLElement { value:{length:number;gap:number}; readonly coverage:number; }
declare global {interface HTMLElementTagNameMap { "sashiko-running-stitch-seam":SashikoRunningStitchSeamElement; }}

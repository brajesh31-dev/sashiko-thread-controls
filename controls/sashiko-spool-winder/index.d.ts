// Type-only native element contract; runtime index.js registers the tag.
export interface SashikoSpoolWinderElement extends HTMLElement { value:{turns:number}; readonly fullLayers:number;readonly remainder:number; }
declare global {interface HTMLElementTagNameMap { "sashiko-spool-winder":SashikoSpoolWinderElement; }}

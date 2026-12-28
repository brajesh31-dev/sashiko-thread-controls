// Type-only native element contract; runtime index.js registers the tag.
export interface SashikoPleatFoldRackElement extends HTMLElement { value:{count:number;depth:number}; readonly remaining:number;readonly takeUp:number; }
declare global {interface HTMLElementTagNameMap { "sashiko-pleat-fold-rack":SashikoPleatFoldRackElement; }}

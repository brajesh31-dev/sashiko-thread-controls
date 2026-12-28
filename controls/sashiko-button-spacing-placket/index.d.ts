// Type-only native element contract; runtime index.js registers the tag.
export interface SashikoButtonSpacingPlacketElement extends HTMLElement { value:{count:number;inset:number}; readonly spacing:number;readonly positions:number[]; }
declare global {interface HTMLElementTagNameMap { "sashiko-button-spacing-placket":SashikoButtonSpacingPlacketElement; }}

// Type-only native element contract; runtime index.js registers the tag.
export interface SashikoWeaveInterlacerElement extends HTMLElement { value:{pattern:"plain"|"twill"|"basket";phase:number}; readonly matrix:boolean[][]; }
declare global {interface HTMLElementTagNameMap { "sashiko-weave-interlacer":SashikoWeaveInterlacerElement; }}

// Type-only contract; native index.js registers the independent element.
export interface SashikoThreadColorSpliceElement extends HTMLElement { value:{segments:{length:number;tone:"indigo"|"linen"|"ochre"}[];selected:number}; readonly canUndo:boolean;readonly boundaries:number[];splitSelected():boolean;mergeNext():boolean;recolorSelected(tone:"indigo"|"linen"|"ochre"):boolean;undoSplice():boolean; }
declare global {interface HTMLElementTagNameMap { "sashiko-thread-color-splice":SashikoThreadColorSpliceElement; }}

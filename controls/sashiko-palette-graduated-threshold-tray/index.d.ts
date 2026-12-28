// Type-only native contract; standalone JS registers the independent element.
export interface SashikoPaletteGraduatedThresholdTrayElement extends HTMLElement { value:{low:number;high:number;selected:number}; readonly samples:number[];readonly classes:number[];readonly classCounts:number[];readonly selectedClass:number; }
declare global {interface HTMLElementTagNameMap { "sashiko-palette-graduated-threshold-tray":SashikoPaletteGraduatedThresholdTrayElement; }}

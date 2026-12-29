// Type-only native contract; standalone JS registers the independent element.
export interface SashikoPaletteCumulativeRemapElement extends HTMLElement { value:{counts:number[];selected:number}; readonly totalPopulation:number;readonly cumulativeCounts:number[];readonly mappedLevels:(number|null)[];readonly selectedLevel:number|null; }
declare global {interface HTMLElementTagNameMap { "sashiko-palette-cumulative-remap":SashikoPaletteCumulativeRemapElement; }}

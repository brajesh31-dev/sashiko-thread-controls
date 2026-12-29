// Type-only native contract; standalone JS registers the independent element.
export interface SashikoStitchPrefixFailureBoardElement extends HTMLElement { value:{tokens:number[];selected:number}; readonly failureLengths:number[];readonly selectedBorder:number;readonly failureChain:number[]; }
declare global {interface HTMLElementTagNameMap { "sashiko-stitch-prefix-failure-board":SashikoStitchPrefixFailureBoardElement; }}

// Type-only native contract; standalone JS registers the independent element.
export interface SashikoLoomMissingLinkCertificateElement extends HTMLElement { value:{arcs:number[][];enabled:boolean[];selected:number}; readonly activeCount:number;readonly degreeBalance:number[];readonly trail:number[]|null;readonly hasTrail:boolean; }
declare global {interface HTMLElementTagNameMap { "sashiko-loom-missing-link-certificate":SashikoLoomMissingLinkCertificateElement; }}

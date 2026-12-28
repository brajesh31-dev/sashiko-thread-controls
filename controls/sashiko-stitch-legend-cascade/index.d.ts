// Type-only native contract; standalone JS registers the independent element.
export interface SashikoStitchLegendCascadeElement extends HTMLElement { value:{tones:["indigo"|"linen"|"ochre","indigo"|"linen"|"ochre"|null,"indigo"|"linen"|"ochre"|null];selected:number}; readonly resolvedTones:("indigo"|"linen"|"ochre")[];readonly originLevel:number;readonly effectiveTone:"indigo"|"linen"|"ochre";clearOverride():boolean; }
declare global {interface HTMLElementTagNameMap { "sashiko-stitch-legend-cascade":SashikoStitchLegendCascadeElement; }}

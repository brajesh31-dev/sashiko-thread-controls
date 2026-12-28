// Type-only contract; native index.js registers the independent element.
export interface SashikoMiterBorderSamplerElement extends HTMLElement { value:{inset:number;corner:"miter"|"square"}; readonly innerArea:number;readonly borderArea:number; }
declare global {interface HTMLElementTagNameMap { "sashiko-miter-border-sampler":SashikoMiterBorderSamplerElement; }}

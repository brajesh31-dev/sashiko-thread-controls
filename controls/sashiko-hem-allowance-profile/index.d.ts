// Type-only contract; native index.js registers the independent element.
export interface SashikoHemAllowanceProfileElement extends HTMLElement { value:{depths:number[];selected:number}; readonly removedArea:number;readonly retainedArea:number; }
declare global {interface HTMLElementTagNameMap { "sashiko-hem-allowance-profile":SashikoHemAllowanceProfileElement; }}

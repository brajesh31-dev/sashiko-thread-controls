// Type-only contract; native index.js registers the independent element.
export interface SashikoNotchRegisterStripsElement extends HTMLElement { value:{offset:number;tolerance:number}; readonly matchingNotches:{first:number;second:number;delta:number}[]; }
declare global {interface HTMLElementTagNameMap { "sashiko-notch-register-strips":SashikoNotchRegisterStripsElement; }}

// Type-only native contract; standalone JS registers the independent element.
export interface SashikoThreadResidueRackElement extends HTMLElement { value:{values:number[];modulus:number;selected:number;group:number}; readonly residues:number[];readonly residueGroups:number[][];readonly selectedGroup:number[]; }
declare global {interface HTMLElementTagNameMap { "sashiko-thread-residue-rack":SashikoThreadResidueRackElement; }}

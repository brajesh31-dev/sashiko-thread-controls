// Type-only native contract; standalone JS registers the independent element.
export interface SashikoSeamDependencyTicketsElement extends HTMLElement { value:{completed:boolean[];selected:number}; readonly ticketStates:("done"|"ready"|"blocked")[];readonly readyTickets:number[];completeSelected():boolean;revokeSelected():boolean; }
declare global {interface HTMLElementTagNameMap { "sashiko-seam-dependency-tickets":SashikoSeamDependencyTicketsElement; }}

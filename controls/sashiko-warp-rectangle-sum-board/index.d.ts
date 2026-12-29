// Type-only native contract; standalone JS registers the independent element.
export interface SashikoWarpRectangleSumBoardElement extends HTMLElement { value:{cells:number[];a:number;b:number;selected:number;corner:"a"|"b"}; readonly rectangle:{top:number;bottom:number;left:number;right:number;width:number;height:number};readonly coveredCells:number[];readonly rectangleArea:number;readonly rectangleSum:number; }
declare global {interface HTMLElementTagNameMap { "sashiko-warp-rectangle-sum-board":SashikoWarpRectangleSumBoardElement; }}

import { tools } from "./tools.config";
type Input = Record<string, unknown>;
const num=(input:Input,key:string)=>{const value=Number(input[key]);if(!Number.isFinite(value)||value<0)throw new Error(`${key} must be a non-negative number.`);return value;};
const bool=(input:Input,key:string)=>input[key]===true||input[key]==="true"||input[key]===1;
const clamp=(v:number,min:number,max:number)=>Math.min(max,Math.max(min,v));
const round=(v:number,digits=2)=>Number(v.toFixed(digits));
const pct=(a:number,b:number)=>b===0?0:round(a/b*100,1);
const scale=(input:Input,key:string)=>{const v=num(input,key);if(v<1||v>5)throw new Error(`${key} must be between 1 and 5.`);return v;};
export function runDomainTool(key:string,input:Input){
  if(!tools.some(tool=>tool.key===key))throw new Error("Unknown tool.");
  switch(key){
    case "cod_reconciliation": {
      const expected=num(input,"expectedCash"); const collected=num(input,"collectedCash"); const expenses=num(input,"expenses"); const assigned=num(input,"assignedDeliveries"); const delivered=num(input,"deliveredCount");
      if(delivered>assigned) throw new Error("Delivered count cannot exceed assigned deliveries.");
      return {expectedCash:expected,collectedCash:collected,cashVariance:round(collected-expected),shortfall:Math.max(0,round(expected-collected)),netRiderRemittance:round(collected-expenses),deliveryCompletionPct:pct(delivered,assigned),reconciliationStatus:collected>=expected?"Balanced":"Investigate variance"};
    }
    default: throw new Error("Tool is not implemented.");
  }
}

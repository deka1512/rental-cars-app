export type Currency='USD'|'CDF'
export type DataRow={id:number;[key:string]:any}
export type Field={name:string;label:string;type?:'text'|'number'|'date'|'select'|'textarea'|'toggle';required?:boolean;options?:{label:string;value:string}[];hint?:string}
export type Column={name:string;label:string;field:string;format?:(v:any,row:DataRow)=>string}
export type ModuleConfig={key:string;title:string;singular:string;description:string;icon:string;endpoint:string;columns:Column[];fields:Field[]}
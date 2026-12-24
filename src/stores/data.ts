import {defineStore} from 'pinia'
import {ref} from 'vue'
import type {DataRow} from '../types'
import {api} from '../services/api'
const seed:Record<string,DataRow[]> = {
vehicles:[
{id:1,registration:'BC 4821 AB',name:'Toyota Land Cruiser Prado',category:'SUV',transmission:'Automatique',daily_rate:120,status:'Disponible'},
{id:2,registration:'BC 1930 CD',name:'Toyota Corolla',category:'Berline',transmission:'Automatique',daily_rate:55,status:'En location'},
{id:3,registration:'BC 7740 EF',name:'Mitsubishi Pajero',category:'4x4',transmission:'Automatique',daily_rate:95,status:'Disponible'},
{id:4,registration:'BC 6002 GH',name:'Hyundai Tucson',category:'SUV',transmission:'Manuelle',daily_rate:75,status:'Maintenance'},
{id:5,registration:'BC 1109 JK',name:'Toyota Hiace',category:'Minibus',transmission:'Manuelle',daily_rate:110,status:'Réservé'}],
tariffs:[{id:1,vehicle:'Land Cruiser Prado',hourly_rate:20,daily_rate:120,weekly_rate:720,monthly_rate:2400,with_driver:true},{id:2,vehicle:'Toyota Corolla',hourly_rate:10,daily_rate:55,weekly_rate:330,monthly_rate:1100,with_driver:false}],
bookings:[{id:1,reference:'RES-2026-0018',customer:'Société Congo Logistics',vehicle:'Land Cruiser Prado',start_date:'2026-12-24',end_date:'2026-12-28',total:480,status:'Confirmée'},{id:2,reference:'RES-2026-0017',customer:'Patrick Mbuyi',vehicle:'Toyota Corolla',start_date:'2026-12-23',end_date:'2026-12-25',total:110,status:'En cours'},{id:3,reference:'RES-2026-0016',customer:'ONG Santé Plus',vehicle:'Mitsubishi Pajero',start_date:'2026-12-26',end_date:'2026-12-29',total:285,status:'Demande'}],
customers:[{id:1,name:'Société Congo Logistics',phone:'+243 812 000 111',email:'contact@congologistics.cd',type:'Entreprise',rentals:8},{id:2,name:'Patrick Mbuyi',phone:'+243 990 111 222',email:'patrick@example.com',type:'Particulier',rentals:3},{id:3,name:'ONG Santé Plus',phone:'+243 840 222 333',email:'info@santeplus.org',type:'Entreprise',rentals:5}],
drivers:[{id:1,name:'Jean-Pierre Kabeya',phone:'+243 812 345 678',license:'A-009812',category:'B',status:'Actif'},{id:2,name:'David Ilunga',phone:'+243 899 123 456',license:'A-008721',category:'B,C',status:'Actif'}],
contracts:[{id:1,number:'CTR-2026-0011',customer:'Société Congo Logistics',vehicle:'Land Cruiser Prado',start_date:'2026-12-24',end_date:'2026-12-28',status:'Signé'}],
handovers:[{id:1,reference:'ETL-0012',vehicle:'Toyota Corolla',customer:'Patrick Mbuyi',type:'Départ',date:'2026-12-23',odometer:48200,fuel:'80%'}],
payments:[{id:1,reference:'PAY-2026-0091',customer:'Société Congo Logistics',booking:'RES-2026-0018',amount:240,currency:'USD',method:'M-Pesa',date:'2026-12-24'},{id:2,reference:'PAY-2026-0090',customer:'Patrick Mbuyi',booking:'RES-2026-0017',amount:110,currency:'USD',method:'Espèces',date:'2026-12-23'}],
invoices:[{id:1,number:'FAC-2026-0041',customer:'Société Congo Logistics',date:'2026-12-24',due_date:'2026-12-28',total:480,status:'Envoyée'}],
expenses:[{id:1,label:'Carburant — Prado',category:'Carburant',date:'2026-12-23',amount:85,currency:'USD',vehicle:'Land Cruiser Prado'},{id:2,label:'Vidange Tucson',category:'Entretien',date:'2026-12-22',amount:65,currency:'USD',vehicle:'Hyundai Tucson'}],
maintenance:[{id:1,vehicle:'Hyundai Tucson',type:'Révision périodique',provider:'Garage Central',date:'2026-12-24',cost:120,status:'En cours'}],
users:[{id:1,name:'Administrateur',email:'admin@rentalcars.cd',role:'Administrateur',status:'Actif'},{id:2,name:'Agent Réservation',email:'reservation@rentalcars.cd',role:'Agent réservation',status:'Actif'}]
}
export const useDataStore=defineStore('data',()=>{
 const records=ref<Record<string,DataRow[]>>(JSON.parse(JSON.stringify(seed)))
 const loading=ref(false)
 const demo=ref(import.meta.env.VITE_DEMO_MODE!=='false'||!import.meta.env.VITE_API_BASE_URL)
 async function load(key:string,endpoint:string){if(demo.value)return records.value[key]||[];loading.value=true;try{const {data}=await api.get(endpoint);records.value[key]=Array.isArray(data)?data:(data.data??[]);return records.value[key]}finally{loading.value=false}}
 async function save(key:string,endpoint:string,row:DataRow){if(demo.value){const rows=records.value[key]||[];if(row.id){const i=rows.findIndex(x=>x.id===row.id);if(i>=0)rows[i]={...row}}else rows.unshift({...row,id:Math.max(0,...rows.map(x=>x.id))+1});return}if(row.id)await api.put(endpoint+'/'+row.id,row);else await api.post(endpoint,row);await load(key,endpoint)}
 async function remove(key:string,endpoint:string,id:number){if(demo.value)records.value[key]=(records.value[key]||[]).filter(x=>x.id!==id);else{await api.delete(endpoint+'/'+id);await load(key,endpoint)}}
 return{records,loading,demo,load,save,remove}
})
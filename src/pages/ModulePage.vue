<template><q-page padding class="q-pa-lg">
 <div class="row items-start justify-between q-mb-lg"><div><div class="row items-center q-gutter-sm"><q-icon :name="mod.icon" size="25px" color="primary"/><div class="page-title">{{mod.title}}</div></div><div class="page-subtitle q-mt-xs">{{mod.description}}</div></div><q-btn unelevated color="primary" icon="add" :label="'Ajouter '+mod.singular.toLowerCase()" @click="openCreate"/></div>
 <q-card flat bordered class="table-card"><div class="row items-center q-pa-md q-col-gutter-sm"><div class="col-12 col-md-5"><q-input v-model="search" dense outlined clearable placeholder="Rechercher dans la liste..." debounce="250"><template #prepend><q-icon name="search"/></template></q-input></div><div class="col"/><div class="col-auto"><q-btn outline color="grey-7" icon="file_download" label="Exporter" no-caps @click="exportCsv"/></div><div class="col-auto"><q-btn flat round dense icon="refresh" @click="reload"/></div></div><q-separator/>
 <q-table flat :rows="filtered" :columns="tableColumns" row-key="id" :loading="store.loading" :pagination="{rowsPerPage:10}" no-data-label="Aucune donnée pour le moment">
 <template #body-cell-status="p"><q-td :props="p"><span class="status-pill" :class="['Disponible','Confirmée','Actif','Signé','Payée','Terminée'].includes(String(p.value))?'status-green':['Demande','Réservé','Planifiée'].includes(String(p.value))?'status-orange':['Maintenance','Annulé','Inactif','En retard'].includes(String(p.value))?'status-red':''">{{p.value}}</span></q-td></template>
 <template #body-cell-actions="p"><q-td :props="p" auto-width><q-btn flat round dense size="sm" icon="edit" color="primary" @click="openEdit(p.row)"/><q-btn flat round dense size="sm" icon="delete_outline" color="negative" @click="confirmDelete(p.row)"/></q-td></template>
 <template #no-data><div class="full-width row flex-center text-grey-6 q-gutter-sm q-pa-xl"><q-icon name="inbox" size="30px"/>Aucun enregistrement. Commencez par en ajouter un.</div></template>
 </q-table></q-card>
 <q-dialog v-model="dialog" persistent><q-card style="width:620px;max-width:95vw"><q-card-section class="row items-center"><div><div class="text-h6 text-weight-bold">{{editing?'Modifier':'Nouvel élément'}} — {{mod.singular}}</div><div class="text-caption text-grey-6">Les champs marqués * sont obligatoires.</div></div><q-space/><q-btn flat round dense icon="close" v-close-popup/></q-card-section><q-separator/><q-card-section class="q-pt-md"><q-form @submit="submit" class="row q-col-gutter-md">
 <div v-for="f in mod.fields" :key="f.name" class="col-12" :class="f.type==='textarea'?'':'col-sm-6'">
  <q-toggle v-if="f.type==='toggle'" v-model="form[f.name]" :label="f.label" color="primary"/>
  <q-select v-else-if="f.type==='select'" v-model="form[f.name]" :options="f.options" emit-value map-options outlined dense :label="f.label+(f.required?' *':'')" :rules="f.required?[v=>!!v||'Champ obligatoire']:[]"/>
  <q-input v-else v-model="form[f.name]" outlined dense :type="f.type==='textarea'?'textarea':f.type==='number'?'number':f.type==='date'?'date':'text'" :label="f.label+(f.required?' *':'')" :rules="f.required?[v=>String(v??'').trim().length>0||'Champ obligatoire']:[]" :hint="f.hint"/>
 </div>
 <div class="col-12 row justify-end q-gutter-sm q-mt-sm"><q-btn flat label="Annuler" v-close-popup/><q-btn unelevated color="primary" type="submit" :label="editing?'Enregistrer':'Créer'"/></div>
 </q-form></q-card-section></q-card></q-dialog>
</q-page></template>
<script setup lang="ts">
import {computed,reactive,ref,watch} from 'vue'
import {useRoute} from 'vue-router'
import {useQuasar} from 'quasar'
import {getModule} from '../config/modules'
import {useDataStore} from '../stores/data'
import type {DataRow} from '../types'
const route=useRoute(),$q=useQuasar(),store=useDataStore()
const mod=computed(()=>getModule(String(route.params.module))||getModule('vehicles')!)
const rows=computed(()=>store.records[mod.value.key]||[])
const search=ref(''),dialog=ref(false),editing=ref(false),form=reactive<Record<string,any>>({})
const filtered=computed(()=>rows.value.filter(r=>Object.values(r).some(v=>String(v??'').toLowerCase().includes(search.value.toLowerCase()))))
const tableColumns=computed(()=>[...mod.value.columns,{name:'actions',label:'Actions',field:'id',align:'right'}])
watch(()=>route.params.module,()=>{search.value='';reload()})
function reload(){void store.load(mod.value.key,mod.value.endpoint)}
function openCreate(){editing.value=false;Object.keys(form).forEach(k=>delete form[k]);mod.value.fields.forEach(f=>form[f.name]=f.type==='toggle'?false:'');dialog.value=true}
function openEdit(row:DataRow){editing.value=true;Object.keys(form).forEach(k=>delete form[k]);Object.assign(form,JSON.parse(JSON.stringify(row)));dialog.value=true}
async function submit(){try{await store.save(mod.value.key,mod.value.endpoint,{...form});dialog.value=false;$q.notify({type:'positive',message:editing.value?'Enregistrement mis à jour':'Enregistrement créé'})}catch(e:any){$q.notify({type:'negative',message:e.response?.data?.message||'Une erreur est survenue'})}}
function confirmDelete(row:DataRow){$q.dialog({title:'Supprimer cet élément ?',message:'Cette action ne peut pas être annulée.',cancel:true,persistent:true}).onOk(async()=>{try{await store.remove(mod.value.key,mod.value.endpoint,row.id);$q.notify({type:'positive',message:'Élément supprimé'})}catch{$q.notify({type:'negative',message:'Suppression impossible'})}})}
function exportCsv(){const cols=mod.value.columns;const lines=[cols.map(c=>c.label),...filtered.value.map(r=>cols.map(c=>String(r[c.field]??'')))];const csv=lines.map(line=>line.map(v=>'"'+v.replaceAll('"','""')+'"').join(';')).join('\n');const blob=new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8;'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=mod.value.key+'.csv';a.click();URL.revokeObjectURL(a.href)}
reload()
</script>
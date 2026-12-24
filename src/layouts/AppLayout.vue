<template>
<q-layout view="hHh Lpr fFf">
 <q-header class="bg-white text-dark" bordered height-hint="64"><q-toolbar class="q-px-lg" style="height:66px">
  <q-btn flat round dense icon="menu" class="q-mr-md" @click="drawer=!drawer"/>
  <div class="row items-center no-wrap"><div class="brand-mark q-mr-sm"><q-icon name="directions_car" size="22px" color="white"/></div><div><div class="text-weight-bolder" style="font-family:Manrope;font-size:16px">RENTAL CARS</div><div class="text-caption text-grey-6" style="font-size:10px;letter-spacing:1px">FLEET MANAGEMENT</div></div></div>
  <q-space/><q-badge color="orange-1" text-color="orange-9" class="q-pa-sm q-mr-md" v-if="store.demo"><q-icon name="science" class="q-mr-xs"/> MODE DÉMO</q-badge>
  <q-btn flat round icon="notifications_none"><q-badge floating color="negative" rounded>2</q-badge></q-btn><q-avatar size="34px" color="blue-1" text-color="primary" class="q-ml-md">AD</q-avatar><div class="q-ml-sm gt-xs"><div class="text-weight-bold text-caption">Administrateur</div><div class="text-caption text-grey-6" style="font-size:10px">Direction</div></div>
 </q-toolbar></q-header>
 <q-drawer v-model="drawer" show-if-above :width="252" bordered class="bg-white">
  <div class="q-pa-md"><div class="text-caption text-grey-6">ESPACE DE TRAVAIL</div><div class="text-weight-bold q-mt-xs">Agence Kinshasa</div><div class="text-caption text-grey-6">Gestion de flotte automobile</div></div><q-separator/>
  <q-list padding>
   <div class="nav-caption">PILOTAGE</div><q-item clickable v-ripple to="/" exact active-class="nav-active"><q-item-section avatar><q-icon name="space_dashboard"/></q-item-section><q-item-section>Tableau de bord</q-item></q-item>
   <div class="nav-caption">OPÉRATIONS</div><q-item v-for="m in operational" :key="m.key" clickable v-ripple :to="'/'+m.key" active-class="nav-active"><q-item-section avatar><q-icon :name="m.icon"/></q-item-section><q-item-section>{{m.title}}</q-item-section></q-item>
   <div class="nav-caption">FINANCES</div><q-item v-for="m in finance" :key="m.key" clickable v-ripple :to="'/'+m.key" active-class="nav-active"><q-item-section avatar><q-icon :name="m.icon"/></q-item-section><q-item-section>{{m.title}}</q-item-section></q-item>
   <div class="nav-caption">ADMINISTRATION</div><q-item v-for="m in admin" :key="m.key" clickable v-ripple :to="'/'+m.key" active-class="nav-active"><q-item-section avatar><q-icon :name="m.icon"/></q-item-section><q-item-section>{{m.title}}</q-item-section></q-item>
  </q-list><div class="q-pa-md"><div class="soft-panel q-pa-sm"><div class="row items-center"><q-icon name="support_agent" color="primary" size="20px" class="q-mr-sm"/><b class="text-caption">Besoin d'aide ?</b></div><div class="text-caption text-grey-7 q-mt-xs">Contactez le support de votre agence.</div></div></div>
 </q-drawer>
 <q-page-container><router-view/></q-page-container>
</q-layout></template>
<script setup lang="ts">
import {ref,computed} from 'vue'
import {modules} from '../config/modules'
import {useDataStore} from '../stores/data'
const drawer=ref(true),store=useDataStore()
const operational=computed(()=>modules.filter(m=>['vehicles','tariffs','bookings','customers','drivers','contracts','handovers'].includes(m.key)))
const finance=computed(()=>modules.filter(m=>['payments','invoices','expenses'].includes(m.key)))
const admin=computed(()=>modules.filter(m=>['maintenance','users'].includes(m.key)))
</script>
<style scoped>.brand-mark{width:34px;height:34px;border-radius:10px;background:#173b63;display:grid;place-items:center}.nav-active{background:#edf3f8;color:#173b63;font-weight:700;border-right:3px solid #173b63}.q-item{min-height:42px;margin:2px 9px;border-radius:8px;font-size:13px}</style>
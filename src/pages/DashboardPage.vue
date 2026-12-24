<template><q-page padding><div class="page-wrap"><div class="row items-center q-mb-lg"><div><div class="page-title">Vue d’ensemble</div><div class="text-grey-6">Le résumé de votre activité.</div></div><q-space/><q-btn outline color="primary" icon="refresh" label="Actualiser" @click="load" :loading="loading"/></div><q-banner v-if="error" class="bg-orange-1 text-orange-10 q-mb-md">{{error}}</q-banner><div class="row q-col-gutter-md"><div v-for="s in stats" :key="s.label" class="col-12 col-sm-6 col-lg-3"><q-card flat class="table-card"><q-card-section><div class="row justify-between"><span class="text-grey-6 text-caption">{{s.label}}</span><q-avatar :color="s.color+'-1'" :text-color="s.color" size="38px"><q-icon :name="s.icon"/></q-avatar></div><div class="stat-value q-mt-sm">{{s.value}}</div><div class="text-caption text-grey-6">{{s.note}}</div></q-card-section></q-card></div></div><div class="row q-col-gutter-md q-mt-sm"><div class="col-12 col-lg-8"><q-card flat class="table-card"><q-card-section class="row items-center"><b>Réservations récentes</b><q-space/><q-btn flat color="primary" label="Tout voir" to="/reservations"/></q-card-section><q-table flat :rows="recent" :columns="columns" row-key="id" :loading="loading"><template #no-data><div class="empty-state full-width">Aucune réservation à afficher</div></template></q-table></q-card></div><div class="col-12 col-lg-4"><q-card flat class="table-card"><q-card-section><b>Accès rapides</b></q-card-section><q-list separator><q-item v-for="i in quick" :key="i.to" clickable :to="i.to"><q-item-section avatar><q-icon :name="i.icon" color="primary"/></q-item-section><q-item-section>{{i.label}}</q-item-section><q-item-section side><q-icon name="chevron_right"/></q-item-section></q-item></q-list></q-card></div></div></div></q-page></template><script setup lang="ts">\nimport { ref, onMounted } from 'vue'
import { api } from 'src/boot/axios'

const loading = ref(false)
const error = ref('')
const recent = ref<any[]>([])
const stats = ref([
  { label: 'Véhicules', value: '—', note: 'Parc enregistré', icon: 'directions_car', color: 'blue' },
  { label: 'Réservations actives', value: '—', note: 'Locations en cours', icon: 'event_available', color: 'green' },
  { label: 'Clients', value: '—', note: 'Clients enregistrés', icon: 'groups', color: 'purple' },
  { label: 'En attente', value: '—', note: 'Demandes à traiter', icon: 'pending_actions', color: 'orange' }
])
const columns: any[] = [
  { name: 'reference', label: 'Référence', field: (row: any) => row.reference || '#' + row.id, align: 'left' },
  { name: 'customer', label: 'Client', field: (row: any) => [row.customer?.first_name, row.customer?.last_name].filter(Boolean).join(' ') || '—', align: 'left' },
  { name: 'vehicle', label: 'Véhicule', field: (row: any) => row.vehicles?.[0]?.vehicle?.registration_number || '—', align: 'left' },
  { name: 'status', label: 'Statut', field: 'status' }
]
const quick = [
  { label: 'Nouvelle réservation', icon: 'add_circle', to: '/reservations' },
  { label: 'Gérer la flotte', icon: 'directions_car', to: '/fleet' },
  { label: 'Ajouter un client', icon: 'person_add', to: '/customers' },
  { label: 'Suivre les paiements', icon: 'payments', to: '/payments' }
]
async function load() {
  loading.value = true
  error.value = ''
  try {
    const response = await api.get('/dashboard')
    const data = response.data.data ?? response.data
    const fleet = data.fleet ?? {}
    const reservations = data.reservations ?? {}
    const customers = data.customers ?? {}
    stats.value[0].value = String(fleet.total ?? '—')
    stats.value[1].value = String(reservations.active ?? '—')
    stats.value[2].value = String(customers.total ?? '—')
    stats.value[3].value = String(reservations.pending ?? '—')
    const list = await api.get('/reservations?per_page=6')
    recent.value = list.data.data?.data ?? list.data.data ?? []
  } catch (cause: any) {
    error.value = cause.response?.data?.message || 'Indicateurs indisponibles. Vérifiez la permission dashboard.view.'
  } finally {
    loading.value = false
  }
}
onMounted(load)\n</script>
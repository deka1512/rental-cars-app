<template><q-page padding><div class="page-wrap"><div class="row items-center q-mb-lg"><div><div class="page-title">Réservations</div><div class="text-grey-6">Demandes, locations confirmées et suivi opérationnel.</div></div><q-space/><q-btn color="primary" unelevated icon="add" label="Nouvelle réservation" @click="dialog=true"/></div><q-banner v-if="notice" dense class="bg-orange-1 text-orange-10 q-mb-md">{{notice}}</q-banner><q-card flat class="table-card"><q-card-section class="row items-center q-gutter-sm"><q-input v-model="search" dense outlined placeholder="Rechercher..." clearable/><q-select v-model="status" dense outlined clearable label="Statut" :options="statuses"/><q-space/><q-btn flat round icon="refresh" @click="load" :loading="loading"/></q-card-section><q-table flat :rows="filtered" :columns="columns" row-key="id" :loading="loading" :pagination="{rowsPerPage:12}"><template #body-cell-status="p"><q-td :props="p"><q-badge :color="colors[p.value]||'blue-grey'">{{labels[p.value]||p.value}}</q-badge></q-td></template><template #body-cell-actions="p"><q-td :props="p"><q-btn flat round dense icon="more_horiz"><q-menu><q-list dense><q-item clickable v-close-popup @click="changeStatus(p.row,'confirmed')">Confirmer</q-item><q-item clickable v-close-popup @click="changeStatus(p.row,'completed')">Terminer</q-item><q-item clickable v-close-popup @click="changeStatus(p.row,'cancelled')" class="text-negative">Annuler</q-item></q-list></q-menu></q-btn></q-td></template><template #no-data><div class="empty-state full-width">Aucune réservation</div></template></q-table></q-card><q-dialog v-model="dialog" persistent><q-card style="width:650px;max-width:95vw"><q-card-section class="row items-center"><b>Créer une réservation</b><q-space/><q-btn flat round icon="close" v-close-popup/></q-card-section><q-separator/><q-card-section><q-form @submit.prevent="create" class="row q-col-gutter-md"><div class="col-6"><q-input v-model.number="form.customer_id" type="number" outlined dense label="ID client" required/></div><div class="col-6"><q-input v-model.number="form.vehicle_id" type="number" outlined dense label="ID véhicule" required/></div><div class="col-6"><q-input v-model="form.starts_at" type="datetime-local" outlined dense label="Début" required/></div><div class="col-6"><q-input v-model="form.ends_at" type="datetime-local" outlined dense label="Fin" required/></div><div class="col-6"><q-select v-model="form.rental_mode" outlined dense label="Mode" :options="[{label:'Avec chauffeur',value:'with_driver'},{label:'Sans chauffeur',value:'self_drive'}]" emit-value map-options/></div><div class="col-6"><q-select v-model="form.booking_source" outlined dense label="Canal" :options="['backoffice','phone','whatsapp'].map(x=>({label:x,value:x}))" emit-value map-options/></div><div class="col-12"><q-input v-model="form.pickup_location" outlined dense label="Lieu de prise en charge" required/></div><div class="col-12"><q-input v-model="form.return_location" outlined dense label="Lieu de retour"/></div><div class="col-12"><q-input v-model="form.customer_notes" type="textarea" outlined dense label="Notes"/></div><div class="col-12 text-caption text-grey-6">Le serveur recalcule le devis et vérifie la disponibilité. La création ne vaut pas confirmation de location.</div><div class="col-12 row justify-end q-gutter-sm"><q-btn flat label="Annuler" v-close-popup/><q-btn type="submit" color="primary" unelevated label="Créer la demande" :loading="saving"/></div></q-form></q-card-section></q-card></q-dialog></div></q-page></template><script setup lang="ts">\nimport { ref, computed, onMounted } from 'vue'
import { api } from 'src/boot/axios'
import { useQuasar } from 'quasar'

const $q = useQuasar()
const rows = ref<any[]>([])
const loading = ref(false)
const saving = ref(false)
const dialog = ref(false)
const notice = ref('')
const search = ref('')
const status = ref<string | null>(null)
const form = ref<any>({ rental_mode: 'self_drive', booking_source: 'backoffice' })
const statuses = ['request_received', 'quoted', 'awaiting_deposit', 'confirmed', 'in_progress', 'completed', 'cancelled', 'rejected']
const labels: Record<string, string> = { request_received: 'Reçue', quoted: 'Devis envoyé', awaiting_deposit: 'Acompte attendu', confirmed: 'Confirmée', in_progress: 'En cours', completed: 'Terminée', cancelled: 'Annulée', rejected: 'Refusée' }
const colors: Record<string, string> = { request_received: 'orange', quoted: 'blue', awaiting_deposit: 'warning', confirmed: 'positive', in_progress: 'green', completed: 'grey', cancelled: 'negative', rejected: 'red' }
const columns: any[] = [
  { name: 'reference', label: 'Référence', field: (row: any) => row.reference || '#' + row.id, align: 'left' },
  { name: 'customer', label: 'Client', field: (row: any) => [row.customer?.first_name, row.customer?.last_name].filter(Boolean).join(' ') || '—', align: 'left' },
  { name: 'vehicle', label: 'Véhicule', field: (row: any) => row.vehicles?.[0]?.vehicle?.registration_number || '—', align: 'left' },
  { name: 'starts_at', label: 'Début', field: 'starts_at', format: (value: any) => value ? new Date(value).toLocaleString('fr-FR') : '—' },
  { name: 'ends_at', label: 'Fin', field: 'ends_at', format: (value: any) => value ? new Date(value).toLocaleString('fr-FR') : '—' },
  { name: 'status', label: 'Statut', field: 'status' },
  { name: 'actions', label: '', field: 'id' }
]
const filtered = computed(() => rows.value.filter(row =>
  (!status.value || row.status === status.value) &&
  JSON.stringify(row).toLowerCase().includes(search.value.toLowerCase())
))
async function load() {
  loading.value = true
  try {
    const response = await api.get('/reservations')
    rows.value = response.data.data?.data ?? response.data.data ?? []
  } catch (cause: any) {
    notice.value = cause.response?.data?.message || 'Chargement impossible'
    rows.value = []
  } finally {
    loading.value = false
  }
}
async function create() {
  saving.value = true
  try {
    const payload = {
      ...form.value,
      starts_at: new Date(form.value.starts_at).toISOString(),
      ends_at: new Date(form.value.ends_at).toISOString()
    }
    await api.post('/reservations', payload)
    dialog.value = false
    $q.notify({ type: 'positive', message: 'Demande créée' })
    form.value = { rental_mode: 'self_drive', booking_source: 'backoffice' }
    await load()
  } catch (cause: any) {
    $q.notify({ type: 'negative', message: cause.response?.data?.message || 'Création impossible', caption: JSON.stringify(cause.response?.data?.errors || {}) })
  } finally {
    saving.value = false
  }
}
async function changeStatus(row: any, nextStatus: string) {
  try {
    await api.post('/reservations/' + row.id + '/status', { status: nextStatus })
    $q.notify({ type: 'positive', message: 'Statut mis à jour' })
    await load()
  } catch (cause: any) {
    $q.notify({ type: 'negative', message: cause.response?.data?.message || 'Transition non autorisée' })
  }
}
onMounted(load)\n</script>
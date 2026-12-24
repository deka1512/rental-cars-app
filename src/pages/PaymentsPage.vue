<template><q-page padding><div class="page-wrap"><div class="row items-center q-mb-lg"><div><div class="page-title">Paiements</div><div class="text-grey-6">Encaissements, acomptes et soldes des réservations.</div></div><q-space/><q-btn color="primary" unelevated icon="add" label="Enregistrer un paiement" @click="dialog=true"/></div><q-banner v-if="notice" class="bg-orange-1 text-orange-10 q-mb-md">{{notice}}</q-banner><q-card flat class="table-card"><q-card-section class="row items-center"><b>Historique des paiements</b><q-space/><q-btn flat round icon="refresh" @click="load" :loading="loading"/></q-card-section><q-table flat :rows="rows" :columns="columns" row-key="id" :loading="loading" :pagination="{rowsPerPage:12}"><template #body-cell-amount="p"><q-td :props="p" class="text-weight-bold">{{money(p.value,p.row.currency_code)}}</q-td></template><template #body-cell-status="p"><q-td :props="p"><q-badge :color="p.value==='paid'?'positive':p.value==='failed'?'negative':'warning'">{{p.value}}</q-badge></q-td></template><template #no-data><div class="empty-state full-width">Aucun paiement enregistré</div></template></q-table></q-card><q-dialog v-model="dialog" persistent><q-card style="width:560px;max-width:95vw"><q-card-section class="row items-center"><b>Enregistrer un encaissement</b><q-space/><q-btn flat round icon="close" v-close-popup/></q-card-section><q-separator/><q-card-section><q-form @submit.prevent="create" class="row q-col-gutter-md"><div class="col-12"><q-input v-model.number="form.reservation_id" type="number" outlined dense label="ID de la réservation" required/></div><div class="col-6"><q-input v-model="form.amount" type="number" step="0.01" min="0.01" outlined dense label="Montant" required/></div><div class="col-6"><q-select v-model="form.currency_code" outlined dense label="Devise" :options="['USD','CDF']" required/></div><div class="col-12"><q-select v-model="form.payment_method" outlined dense label="Moyen de paiement" :options="[{label:'Espèces',value:'cash'},{label:'Mobile Money',value:'mobile_money'},{label:'Virement bancaire',value:'bank_transfer'},{label:'Carte / TPE',value:'card'},{label:'Autre',value:'other'}]" emit-value map-options required/></div><div class="col-12"><q-input v-model="form.transaction_reference" outlined dense label="Référence de transaction (facultatif)"/></div><div class="col-12"><q-input v-model="form.notes" type="textarea" outlined dense label="Notes"/></div><div class="col-12 text-caption text-grey-6">Vérifiez le montant et la réservation avant validation. Un paiement enregistré est une opération financière auditée.</div><div class="col-12 row justify-end q-gutter-sm"><q-btn flat label="Annuler" v-close-popup/><q-btn type="submit" color="primary" unelevated label="Enregistrer le paiement" :loading="saving"/></div></q-form></q-card-section></q-card></q-dialog></div></q-page></template><script setup lang="ts">\nimport { ref, onMounted } from 'vue'
import { api } from 'src/boot/axios'
import { useQuasar } from 'quasar'

const $q = useQuasar()
const rows = ref<any[]>([])
const loading = ref(false)
const saving = ref(false)
const dialog = ref(false)
const notice = ref('')
const form = ref<any>({ currency_code: 'USD', payment_method: 'cash' })
const columns: any[] = [
  { name: 'reference', label: 'Référence', field: (row: any) => row.reference || '#' + row.id, align: 'left' },
  { name: 'reservation', label: 'Réservation', field: (row: any) => row.reservation?.reference || row.reservation_id || '—' },
  { name: 'customer', label: 'Client', field: (row: any) => [row.reservation?.customer?.first_name, row.reservation?.customer?.last_name].filter(Boolean).join(' ') || '—' },
  { name: 'amount', label: 'Montant', field: 'amount' },
  { name: 'currency_code', label: 'Devise', field: 'currency_code' },
  { name: 'payment_method', label: 'Moyen', field: 'payment_method' },
  { name: 'status', label: 'Statut', field: 'status' },
  { name: 'paid_at', label: 'Date', field: 'paid_at' }
]
function money(value: any, currency = 'USD') {
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: currency || 'USD' }).format(Number(value || 0))
}
async function load() {
  loading.value = true
  try {
    const response = await api.get('/payments')
    rows.value = response.data.data?.data ?? response.data.data ?? []
  } catch (cause: any) {
    notice.value = cause.response?.data?.message || 'Module de paiements indisponible.'
  } finally {
    loading.value = false
  }
}
async function create() {
  saving.value = true
  try {
    const reservationId = form.value.reservation_id
    if (!reservationId) throw new Error('Indiquez une réservation valide.')
    const { reservation_id: _reservationId, ...payload } = form.value
    await api.post('/reservations/' + reservationId + '/payments', payload)
    dialog.value = false
    form.value = { currency_code: 'USD', payment_method: 'cash' }
    $q.notify({ type: 'positive', message: 'Paiement enregistré' })
    await load()
  } catch (cause: any) {
    $q.notify({ type: 'negative', message: cause.response?.data?.message || cause.message || 'Enregistrement impossible', caption: JSON.stringify(cause.response?.data?.errors || {}) })
  } finally {
    saving.value = false
  }
}
onMounted(load)\n</script>
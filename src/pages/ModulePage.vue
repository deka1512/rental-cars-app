<template><q-page padding><div class="page-wrap"><div class="row items-center q-mb-lg"><div><div class="page-title">{{title}}</div><div class="text-grey-6">{{description}}</div></div><q-space/><q-badge color="orange" text-color="dark">À connecter à l’API</q-badge></div><q-card flat class="table-card"><q-card-section class="q-pa-xl text-center"><q-avatar size="72px" color="blue-1" text-color="primary" icon="construction"/><div class="text-h6 text-weight-bold q-mt-md">Espace préparé</div><div class="text-grey-6 q-mt-sm" style="max-width:560px;margin:auto">La navigation est en place. Ce module nécessite encore ses endpoints métier, ses règles de validation et ses tests côté API avant d’enregistrer des opérations réelles. Aucun faux stockage n’est utilisé.</div><q-separator class="q-my-lg"/><div class="row justify-center q-gutter-sm"><q-btn outline color="primary" label="Parc automobile" to="/fleet"/><q-btn outline color="primary" label="Réservations" to="/reservations"/></div></q-card-section></q-card></div></q-page></template><script setup lang="ts">\nimport { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const names: Record<string, string[]> = {
  contracts: ['Contrats', 'Préparation, signature et suivi des contrats.'],
  inspections: ['États des lieux', 'Contrôles de départ et retour, photos et dommages.'],
  maintenance: ['Maintenance', 'Entretiens préventifs, réparations et immobilisations.'],
  expenses: ['Dépenses', 'Carburant, entretien, assurance, taxes et charges.'],
  invoices: ['Facturation', 'Factures, reçus, avoirs et suivi des règlements.'],
  reports: ['Rapports', 'Performance commerciale, occupation et rentabilité.'],
  settings: ['Paramètres', 'Identité agence, devises, taux USD/CDF et préférences.']
}
const moduleName = String(route.meta.module ?? '')
const title = computed(() => names[moduleName]?.[0] ?? 'Module')
const description = computed(() => names[moduleName]?.[1] ?? 'Gestion de votre activité.')\n</script>
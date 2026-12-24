# Rental Cars — Application de gestion Quasar

Back-office de location de véhicules : flotte, réservations, clients, chauffeurs, tarification, paiements et espaces opérationnels complémentaires.

## Stack
Quasar 2, Vue 3, TypeScript, Pinia, Vue Router, Axios, PWA.

## Démarrage
```bash
npm install
Copy-Item .env.example .env
npm run dev
```
Configurer `VITE_API_BASE_URL` avec l'URL de l'API Laravel, suffixe `/api/v1` inclus. L'API doit autoriser l'origine du front (CORS).

## Intégration API
Dashboard, flotte, clients, chauffeurs, tarification, réservations et paiements consomment les routes présentes dans la première version de `rental-cars-api`. Contrats, inspections, maintenance, dépenses, facturation, rapports avancés et paramètres sont des espaces préparés : leurs endpoints métier ne sont pas encore présents dans l'API actuelle. Aucun faux stockage local ne simule des écritures serveur.

## Sécurité
Le token Sanctum est conservé en localStorage pour ce client SPA. HTTPS est requis en production. Les autorisations doivent être appliquées et vérifiées par l'API, pas seulement masquées dans l'interface.

Scripts : `npm run dev`, `npm run build`, `npm run typecheck`.

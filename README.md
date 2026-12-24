# Rental Cars — Gestion d'agence automobile

Application d'administration pour une agence de location de véhicules à Kinshasa (30 à 100 véhicules).

## Stack
- Quasar 2 / Vue 3 / TypeScript
- Pinia pour l'état métier
- Vue Router
- Axios pour l'API Laravel

## Modules
Tableau de bord, véhicules, tarification personnalisée, réservations, clients, chauffeurs, contrats, états des lieux départ/retour, paiements, facturation, dépenses, maintenance, utilisateurs et rôles.

## Démarrage
```bash
cp .env.example .env
npm install
npm run dev
```
Application locale : http://localhost:9000

Build de production :
```bash
npm run build
```

## Configuration API
Configurer `VITE_API_BASE_URL` (ex. `http://localhost:8000/api/v1`) et `VITE_DEMO_MODE=false` dans `.env`.
Le client Axios envoie le token Bearer stocké sous `rental_access_token`. Les ressources utilisent les routes REST conventionnelles `/vehicles`, `/bookings`, etc.

En mode démo (par défaut), les modules sont alimentés par un jeu de données local et les opérations CRUD restent disponibles en mémoire. Ce mode sert à valider les écrans et les parcours, pas à conserver des données métier en production.

## Contrat backend à implémenter
- Authentification : `POST /auth/login`, `POST /auth/logout`, `GET /auth/me`.
- Ressources REST : `GET/POST /{resource}`, `GET/PUT/DELETE /{resource}/{id}`.
- Réponses de liste acceptées : tableau JSON ou enveloppe `{ data: [...] }`.
- Prévoir permissions serveur, validation, audit, pagination, filtres, devise et taux de change historisés, conflits de disponibilité et idempotence des opérations de location.

## Important
Le dépôt API Laravel est vide à ce stade. L'authentification réelle, les règles de disponibilité, le calcul tarifaire serveur, les paiements Mobile Money, la génération de contrats/PDF et les permissions ne sont donc pas encore opérationnels. Le frontend ne doit pas être considéré comme une application de production avant intégration et tests du backend.

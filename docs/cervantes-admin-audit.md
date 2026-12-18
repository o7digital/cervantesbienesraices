# Cervantes Full Admin — audit

## Situation initiale

Le 17 décembre 2026, `origin/main` et `origin/dev` désignaient le commit `52b8221`. Fusion et push de `dev` effectués, aucune divergence. Le travail Full Admin part de `dev` sur `feat/cervantes-full-admin`.

Le site utilise Astro 7 en SSR, l'adaptateur Vercel et les composants React hérités de Next.js. `src/pages` est le routage effectif. `src/app` contient des composants réemployés ainsi que des routes historiques. Le README Next.js et l'ancien `railway.json` ne décrivaient plus la situation réelle.

Railway disposait d'un environnement historique `confident-solace / Cervantes Inmobiliaria`. Son service `LC-admin-backend` était arrêté après échec, et le service PostgreSQL n'avait pas de déploiement actif. Les données et volumes historiques ont été conservés. Pour tester la migration sans toucher à cet environnement, création du projet `cervantes-cms-dev`, environnement `dev`, Directus 12.6.1 et PostgreSQL 18 avec volumes persistants.

## Références o7 réellement consultées et réutilisées

| Dépôt / chemin | Réutilisation Cervantes |
|---|---|
| `~/nathalie-pena-comas/cms/bootstrap.mjs`, `cms/compose.yaml` | Provisionnement additif, politiques Directus, stockage PostgreSQL + volume, version Directus. |
| `~/nathalie-pena-comas/cms/studio/public/visual-editor.js`, `visual-editor.css`, `preview.mjs` | Édition dans un iframe du site réel, inspecteur, dimensions d'écran, brouillons, codes couleurs adaptés. Ici le site Astro est capable de rendre directement la version autorisée. |
| `~/lc-inmo/lc-inmobiliaria/src/components/studio/SiteContent.tsx`, `src/lib/studio/server.ts` | Provider React et champs nommés, jeton Directus sous cookie chiffré HttpOnly, proxy et contrôle d'origine. |
| `~/nathalie-pena-comas/cms/studio/server.mjs` | Mécanisme `crmIdentity` / `crmTokenFor` adapté à une session CRM personnelle, avec vérification systématique de l'UUID du tenant. |
| `~/crm-pulse-mindmaps/frontend/src/components/mindmap/{Editor,Workspace,AccessGate}.tsx`, `mindmap.css` | Moteur de carte interactive repris dans `src/components/studio/mindmap`, sans données d'un autre tenant. | 
| `~/crm-pulse-mindmaps/api/src/editorial/editorial.module.ts`, `api/src/clients/clients.controller.ts`, `api/src/tenant/tenant.controller.ts` | Contrats réellement utilisés par le proxy CRM. Les suppressions de cartes et brouillons sont retirées de cette preview. |
| `~/crm-suitesmine/frontend/src/app/admin/mail/page.tsx`, `CampaignTools.tsx`, `frontend/src/lib/campaignWorkspace.ts`, `api/src/tenant/buffer-sync.service.ts` | Structure des campagnes mensuelles, aperçu HTML, événements, modèle de connecteur Buffer. L'adaptation immobilière n'importe aucun calendrier, campagne, identifiant ou credential Suites Mine. |
| `~/suitesmine-bot/config/clients.js`, `app/inbox/page.js`, `app/api/conversations/route.js`, `config/adminAccess.js` | Le client Olivia `cervantesbienesraices` existe. L'inbox est un module existant avec sa propre authentification Clerk. Le site présente un lien profond filtré. Aucun jeton administratif partagé n'est transféré. |
| `~/crm-pulse-connect-current/api/src/olivia-integration/olivia-integration.service.ts` | Contrat d'opportunité idempotent basé sur `sourceMailbox` + `sourceMessageId` identifié. Le rattachement serveur réel doit être confirmé avant de brancher les formulaires. La résolution peut tomber sur un tenant par défaut si le mapping manque. |

## Sources de données

- EasyBroker : `src/pages/api/properties.ts`, `src/pages/api/property/[id].ts` et fiches existantes. Le catalogue et les prix restent dans EasyBroker. Le code utilisé par la page d'accueil ES récupère les annonces publiées et les trie. Des composants historiques multilingues `PropertyListingOne*` référencent un ancien catalogue Directus et ne sont pas hydratés par les routes Astro correspondantes. Cette anomalie préexistante est à vérifier lors de la recette du catalogue multilingue.
- Directus : révisions par chemin de page (`cervantes_revisions`) et demandes d'accès (`cervantes_access_requests`). Les valeurs originales restent dans les composants. Le lecteur serveur ne retourne que `published`. Directus 12 Core autorise les politiques à l'échelle d'une collection et refuse les permissions personnalisées par champ. Le jeton de lecture est donc gardé strictement côté serveur. Aucun accès anonyme aux collections ou médias.
- PulseCRM : contacts, cartes, brouillons éditoriaux et campagnes dans le tenant existant, via le proxy qui vérifie `/auth/me` sur chaque requête. Aucun nouveau tenant, contact, paiement ou abonnement créé.
- Olivia : widget existant, conversations et paramètres dans le service Olivia. Le lien accès utilise la session Clerk du service Olivia. Un accès administrateur intégré au site reste conditionné par une autorisation Cervantes validée.
- Buffer : consultation des canaux à travers le connecteur CRM existant et vérification de `/social/access`. La programmation et le rapprochement des posts nécessitent l'accès réel au module et une version CRM avec les endpoints de synchronisation confirmés. Aucun post envoyé.

## Formulaires et migration

Les formulaires actifs `send-contact-email`, `send-mortgage-email` et `send-appraisal-email` utilisent SMTP ForwardMail. Les demandes immobilières incluent l'identifiant de la fiche dans le formulaire de contact. L'API `contact-requests` EasyBroker n'est pas appelée par les routes actives constatées. Le widget Olivia utilise déjà le service o7-lead. Le mapping CRM doit être confirmé avant d'ajouter une écriture de prospect, pour éviter les doublons et le rattachement à un autre tenant.

Le CMS stocke uniquement des surcharges par page et conserve les textes sources. La clé nommée des champs et le registre figurent dans `src/lib/studio/fields.json`. Le contenu est éditable dans les six langues, chacun avec une révision indépendante. Les fiches d'annonces, identifiants, prix et métadonnées EasyBroker restent gérés par le connecteur existant. L'import initial est implicite par fallback et ne remplace aucune donnée.

Le lien de rattachement fourni par Olivier identifie le tenant Cervantes. La session CRM est confrontée à cet UUID à chaque appel. Les contrats CRM permettent de préparer et enregistrer des campagnes avec un fournisseur `NONE`, mais la sauvegarde marketing dépend des autorisations CRM. Le contrat actuel de sauvegarde des paramètres ne fournit pas de mise à jour conditionnelle atomique : le proxy détecte les changements connus avant de fusionner une campagne, mais des écritures CRM externes simultanées nécessitent une future API de révision. Les tests et la migration de production sont soumis à validation.

# Full Admin Cervantes — prévisualisation

## Environnement et routes

- Dépôt : `o7digital/cervantesbienesraices`, branche `feat/cervantes-full-admin`, issue de `dev`.
- Railway dev : [Directus](https://directus-dev-cbb6ab19.up.railway.app/admin/) · [projet Railway](https://railway.com/project/a8400652-10f6-4317-b296-f5f5c4238827). PostgreSQL et Directus disposent de volumes persistants. Le Dockerfile prépare les droits du volume puis lance Directus sans privilèges root.
- `/admin` : écran de connexion, demande d'accès verte, tableau Full Admin, catalogue EasyBroker, modules CRM, Mailing, calendrier et liens Olivia.
- `/api/studio/{status,session,login,logout,request,revision,history,draft,publish,restore,upload}` : passerelle CMS. Les écritures exigent un compte autorisé et la même origine.
- `/api/studio/media/{id}?page=…` : média public uniquement si référencé dans la version publiée de cette page, ou accès privé éditeur.
- `/api/studio/crm/…` : passerelle PulseCRM avec délégation serveur pour le propriétaire et le rôle CRM autorisé, ou login personnel pour les autres éditeurs. Le tenant est fixé côté serveur. `/auth/me` est vérifié à chaque lecture ou écriture.
- `?studio-preview=1` sur une route éditable : aperçu privé sans indexation. Aucun brouillon ni contrôle visuel pour les visiteurs. Le parent éditeur utilise un iframe sandboxé sans scripts.

## Accès et configuration

Variables dans `.env.local.example`. Les cinq variables STUDIO CMS sont configurées exclusivement sur la branche de preview Vercel. Les credentials du compte administrateur Directus sont dans les variables Railway du service `directus`. Compte éditeur synthétique **uniquement pour la recette dev** : `editor-preview@example.com` ; mot de passe conservé dans la variable Railway `STUDIO_PREVIEW_EDITOR_PASSWORD`.

Les demandes d'accès sont enregistrées dans `cervantes_access_requests`. L'administrateur vérifie l'identité, invite l'utilisateur nominatif dans Directus avec le rôle `Cervantes — Full Admin`, puis marque la demande traitée. Javier et Julio n'ont pas été créés ou invités automatiquement. Le rôle Directus `Cervantes — Full Admin + CRM` doit être attribué aux collaborateurs dont le rattachement au CRM a été vérifié. L'éditeur de recette conserve le rôle CMS uniquement.

`STUDIO_CRM_TENANT_ID` est renseigné à partir du lien de rattachement Cervantes fourni par Olivier. Le tenant est vérifié par `/auth/me`, après authentification du connecteur technique dédié. Le propriétaire de Full Admin dispose d'un accès direct aux données du tenant. Les droits Mindmap, Pulse Social, le fournisseur d'envoi et l'organisation Buffer sont lus depuis les services réels. Valider les permissions de l'inbox Olivia du client `cervantesbienesraices` et le mapping des leads o7. Aucun secret d'autres clients n'est utilisé. L'intégration des formulaires nécessitera une clé et une confirmation du mapping dans le service CRM, puis des tests dans un tenant de test autorisé.

## Utilisation de l'éditeur

Sélectionner une page et un format d'écran. Cliquer sur les champs bleus pour les textes et médias, les champs rouges pour les headings SEO. Les métadonnées SEO sont dans l'inspecteur. Une vidéo institutionnelle facultative est disponible sur les pages d'accueil, avec URL HTTPS, poster et légende. Les photos JPEG/PNG/WebP/AVIF jusqu'à 3,5 Mo peuvent être téléversées. Les données EasyBroker sont affichées en lecture seule.

Les changements restent privés jusqu'à publication explicite. Les révisions sont append-only et leur identifiant unique chemin/version refuse une sauvegarde concurrente. Le retour à une révision restaure un brouillon, la publication reste une action explicite. Les champs retournés au contenu d'origine utilisent le fallback du dépôt. Le texte personnalisé est rendu comme texte React échappé ; la mise en forme riche existante reste sur les valeurs d'origine.

## Recette effectuée

- Build Astro initial et build avec Full Admin réussis. Astro check sans erreur. Quatre tests unitaires (`node --test cms/model.test.mjs`) réussis, dont sécurité des URL et conversion horaire Mexico City été/hiver.
- Directus Railway `/server/ping` répond `pong` ; PostgreSQL et stockage médias persistants.
- Appels réels sur le CMS dev via le site : connexion éditeur, rejet sans session (401), requête d'origine étrangère (403), brouillon isolé, publication sur la preview, conflit version (409), retour au contenu d'origine et historique de 3 révisions QA.
- Téléversement PNG et lecture privée confirmés ; accès anonyme à l'image non publiée rejeté (404). La première tentative a détecté les droits du volume ; corrigés dans le Dockerfile et vérifiés après redéploiement.
- Durant la recette initiale, aucun email, lead réel, post Buffer, tenant ou compte CRM ajouté. Le compte éditeur synthétique et ses révisions de test sont uniquement dans le CMS dev.

## Étapes restantes et rollback

Le module CRM est implémenté et la carte mentale réutilise le moteur Pulse. Les lectures/écritures réelles passent par une session PulseCRM autorisée dans le tenant configuré, déléguée automatiquement pour le propriétaire et les collaborateurs CRM désignés. L'éditeur Mailing offre édition, aperçu et export HTML avec persistance par le CRM disponible après connexion. Le calendrier affiche les événements des campagnes et utilise le fuseau America/Mexico_City. La programmation, synchronisation distante des posts Buffer, intégration d'Inbox/Admin IA directement dans le site et qualification des formulaires ne sont pas validées opérationnellement. Les liens vers les services existants et états de connexion permettent de poursuivre sans fausses confirmations. L'éditeur vidéo est limité aux URL, l'upload binaire aux images dans cette version.

Avant la production, valider la preview avec Olivier, tester chaque rôle nominatif, la connexion tenant et les parcours marketing sur données de test, préparer le CMS production (sauvegarde des anciens volumes, migration additive et import des surcharges validées), puis déployer seulement sur accord. Le rollback du code est un retour au commit de site précédant Full Admin ; les révisions, collections et fichiers restent conservés pour la reprise. Le rollback éditorial s'effectue depuis l'historique, suivi d'une publication explicite.

## Résultats de la vérification Vercel

La preview déployée est protégée par Vercel SSO. La vérification de la version `2dafcab` confirme HTTP 200 sur l'accueil dans les six langues, `/admin`, `/servicios`, `/listing_06`, et l'API EasyBroker (deux annonces demandées, fiche de détail HTTP 200). Les endpoints de brouillon et d'aperçu privé retournent 401 sans compte autorisé.

Le test Firefox sur le déploiement confirme l'initialisation et la sélection des champs dans la page réelle, l'inspecteur SEO, le passage au format mobile et la navigation dans les modules. Le navigateur ne remonte aucune exception JavaScript sur ces vérifications. Les captures dans `docs/cervantes-preview/` montrent l'accès, l'éditeur, les propriétés, le mailing et le calendrier. Les captures CRM, Olivia, Mapa mental et Buffer montrent les écrans d'accès aux services existants ; elles ne contiennent pas de données client privées et ne constituent pas une validation des droits du compte Javier.

Test complémentaire sur la preview Vercel : ajout d'une URL vidéo de test en brouillon, confirmation que la page publique reste inchangée, publication sur la preview et restauration du contenu d'origine (HTTP 200). Le test de recette mobile a également identifié un titre trop large sur écran étroit ; le responsive du hero a été corrigé par une taille adaptative.

Preview finale vérifiée : [Full Admin Cervantes](https://cervantesbienesraices-iujnwxc5r-olivier-steineur.vercel.app/admin). Le navigateur Firefox confirme le login interactif et la largeur du titre mobile (366 px, sans débordement). Toutes les routes de la recette retournent 200, et le brouillon sans session retourne 401. Le tenant transmis par Olivier est configuré ; le test `/api/studio/crm/status` dans une session Full Admin retourne `configured: true`. La recette des données PulseCRM reste liée à l'authentification du compte autorisé. Captures finales dans `docs/cervantes-preview/`.

## Compte super-administrateur et identité visuelle

Le compte nominatif d’Olivier possède le rôle d'administrateur dans le Directus de développement. `STUDIO_OWNER_USER_ID` autorise uniquement cet identifiant administratif à entrer dans Full Admin. Les autres administrateurs Directus continuent à utiliser l'interface native ; les éditeurs ordinaires continuent à utiliser leur rôle dédié. Le contrôle de session et la liaison au tenant PulseCRM restent appliqués. Olivier dispose d'un lien « Administrar accesos » vers Directus depuis le Full Admin.

Le logo de l'accueil public, `public/images/logo.png`, est utilisé dans l'écran de connexion et la navigation Full Admin ; le nom et le logo du projet Directus ont aussi été configurés. Le fichier image est identique à l'asset de la production publique. Les identifiants personnels ont été remis dans un fichier local protégé, en dehors du dépôt. [Preview avec logo et accès super-administrateur](https://cervantesbienesraices-f8r92hswg-olivier-steineur.vercel.app/admin). Recette Firefox réussie : logo chargé, super-administrateur connecté, administrateur non désigné refusé (403), éditeur ordinaire connecté avec son propre rôle.

## Intégration CRM du Full Admin

Le tenant existant Cervantes dispose d'un abonnement actif de trois places. La vérification a établi qu'il était vide (aucun utilisateur inscrit, contact, pipeline ou opportunité). Un connecteur technique limité à ce tenant a été provisionné, ainsi que son pipeline par défaut « Oportunidades inmobiliarias » avec sept étapes. Aucun contact fictif ni opportunité fictive n'a été créé. Les credentials du connecteur sont des variables serveur sensibles de la preview. Le propriétaire et les utilisateurs du rôle CRM autorisé accèdent au même tenant depuis leur session Full Admin. Le serveur vérifie leur session CMS et l'identité tenant PulseCRM avant chaque opération.

Le module CRM expose les contacts, opportunités, tâches et étapes réelles. Le catalogue EasyBroker permet de préremplir la référence d'un bien dans un prospect. Le module Mailing permet de composer un document riche, de gérer les campagnes mensuelles et les événements, d'exporter le HTML et de consulter le calendrier mensuel, hebdomadaire ou en liste. Les brouillons sont conservés dans les paramètres du tenant PulseCRM. Les connexions Mailchimp et Buffer peuvent être vérifiées et enregistrées par le propriétaire à l'aide des clés de la propre organisation Cervantes. Les brouillons sociaux passent par l'API Pulse Social.

Au contrôle initial, Mindmap était verrouillé, Pulse Social inactif et aucun fournisseur d'envoi ni organisation Buffer configuré. Le lien Olivia pointe vers le client Cervantes existant. Le raccordement automatique des formulaires et de l'inbox Olivia reste à valider.

Recette de la nouvelle preview : [CRM Cervantes](https://cervantesbienesraices-mhheisapd-olivier-steineur.vercel.app/admin?module=crm). Connexion du compte propriétaire vérifiée dans Firefox, lecture du tenant CERVANTES BIENES RAICES, 1 pipeline et 7 étapes, 0 contact/opportunité/tâche au moment du contrôle. Éditeur riche utilisable, calendrier hebdomadaire à sept jours, configuration marketing accessible et rôle de recette non habilité refusé (401). Aucun brouillon, contact ou post de test enregistré dans le CRM. Accueil et catalogue de la preview HTTP 200, site public HTTP 200, Directus `pong`. Build réussi, Astro check sans erreur, 5 tests réussis.

## Inbox Olivia et administration IA intégrées

Le module Olivia est rendu dans le Full Admin à `/admin?module=olivia`. Le propriétaire et les utilisateurs du rôle CRM autorisé ont accès au code client `cervantesbienesraices` par une passerelle serveur dédiée. Elle utilise le stockage de conversations d'Olivia AI existant, avec un secret indépendant et un acteur issu de la session Directus. Le client Olivia est imposé dans la passerelle, et l'identifiant d'une conversation est vérifié avant chaque consultation ou action. L'interface contient la liste des conversations, les filtres, l'historique, les coordonnées autorisées, la prise en charge manuelle, le retour à Olivia, la résolution, les réponses, le profil IA et les connexions réelles des canaux. L'action CRM reprend uniquement les coordonnées soumises pour un suivi par le visiteur.

Le code de la passerelle est isolé sur `feat/cervantes-studio-inbox` du dépôt `o7digital/suitesmine-bot`, basé sur la version déployée d'Olivia. Les actions partagées et le moteur d'analyse sont réutilisés. Le preview de cette branche est réservé à la passerelle Cervantes via un contrôle serveur. Les credentials techniques sont stockés uniquement dans les variables sensibles Vercel. Les instructions IA affichées proviennent de la configuration du service existant. Les fournisseurs externes sont affichés selon la connexion du client. Les comptes de recette CMS dépourvus du rôle CRM sont refusés.

Recette Olivia : [Full Admin · Olivia IA](https://cervantesbienesraices-l9lub82dj-olivier-steineur.vercel.app/admin?module=olivia). Le stockage réel Olivia contient 3 conversations et 26 messages (3 conversations en contrôle manuel). La passerelle refuse les appels anonymes (401), les identifiants d'un autre client (404) et les autres routes du preview (404). Le tableau, l'historique, les filtres, la fiche et les actions opérateur sont intégrés dans le site. Le copilote Cervantes utilise le fournisseur OpenAI existant (`gpt-4o-mini`), vérifié sur un texte de test sans données personnelles après l'erreur de quota Hugging Face. Le build de la passerelle et ses deux tests ciblés réussissent, ainsi que le build du site, Astro check et ses cinq tests. Les réponses et modifications d'état n'ont pas été exécutées sur des conversations réelles pendant la recette.

## Activation du Mapa mental

À la demande d'Olivier, le droit éditorial du tenant existant CERVANTES BIENES RAICES a été passé de `LOCKED` à `INCLUDED` dans PulseCRM. Le rattachement à l'abonnement actif et l'identité du propriétaire gestionnaire ont été vérifiés avant l'activation. Le droit est inclus sans référence de paiement. Les appels réels `/editorial/access`, `/editorial/maps` et `/editorial/drafts` répondent 200. L'accès se fait depuis le Full Admin. Les six thèmes proposés sont répartis autour du nœud principal pour être immédiatement sélectionnables.

Recette Firefox réussie sur le [Mapa mental activé](https://cervantesbienesraices-68xjf0822-olivier-steineur.vercel.app/admin?module=mindmap). Le premier mapa Cervantes a été sauvegardé dans PulseCRM (nœud central, six thèmes et six connexions), puis rechargé depuis le serveur et une idée a été sélectionnée. Les brouillons éditoriaux sont accessibles. Aucun message ni post de test envoyé. Build et Astro check réussis, cinq tests réussis, accueil et catalogue de la preview HTTP 200.

## Gestion des utilisateurs dans Full Admin

L'onglet « Usuarios y accesos » est réservé au compte propriétaire. Il liste les comptes nominatifs Directus du site, permet leur création, le choix du rôle CMS ou CMS + CRM/Olivia, leur suspension et réactivation, le renouvellement de leur mot de passe et le traitement des demandes d'accès. Les mots de passe générés sont affichés uniquement au moment de leur création ou renouvellement et peuvent être remis au titulaire dans un fichier individuel. Aucune notification externe automatique n'est envoyée.

Les comptes Javier et Julio Cervantes ont été provisionnés avec le rôle API `Cervantes — Full Admin + CRM`, dans le Directus de développement, à partir des adresses existantes du site. Cette configuration utilise les comptes applicatifs Directus sans sièges Data Studio supplémentaires. Le rôle conserve les permissions CMS existantes et autorise les passerelles déjà limitées au tenant CRM et au client Olivia Cervantes. Le compte propriétaire garde seul l'administration des utilisateurs.

La collection applicative `cervantes_user_access` contient les identifiants, rôles autorisés, états d'accès et générations de session (aucun mot de passe). Directus reste la source d'authentification. Le serveur vérifie l'autorisation et la génération à chaque session Full Admin. Lors d'une suspension, d'un changement de rôle ou d'un renouvellement de mot de passe, l'accès Full Admin est révoqué avant la modification du compte. Les comptes API sont volontairement distincts des sièges du Data Studio Directus. Le propriétaire peut renouveler les identifiants depuis l'onglet.

Recette du [Full Admin · Usuarios y accesos](https://cervantesbienesraices-c5s1ve8us-olivier-steineur.vercel.app/admin?module=users) : trois comptes actifs (propriétaire, Javier, Julio). En Firefox, les deux collaborateurs se sont connectés avec leur mot de passe individuel et le lien privé de la branche, sans session Vercel. Les lectures PulseCRM, Olivia et Mapa mental sont confirmées pour chaque collaborateur. L'API utilisateurs leur renvoie 403. La suspension et le renouvellement de mot de passe révoquent immédiatement une session Full Admin déjà ouverte (recette sur le compte CMS de test, restauré ensuite). La création d'un doublon et la suspension du propriétaire sont refusées. Le lien de partage Vercel de la branche est limité à la prévisualisation et stocké dans la variable sensible `STUDIO_TEAM_ACCESS_URL`. Les fichiers individuels ont été remis à Olivier en dehors du dépôt. Build et Astro check réussis, cinq tests réussis.

Dernière recette : [gestion des utilisateurs](https://cervantesbienesraices-lgmzhotj7-olivier-steineur.vercel.app/admin?module=users). La demande synthétique historique de recette a été refusée via le véritable workflow d'approbation. Les identifiants à clé texte des demandes existantes sont pris en charge. Les accès personnels Javier et Julio ont été revérifiés sur le lien privé de branche : CMS, CRM, Mailing, Olivia et Mapa mental répondent 200 ; l'administration des autres utilisateurs répond 403.

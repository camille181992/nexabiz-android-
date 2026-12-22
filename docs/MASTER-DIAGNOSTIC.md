NEXIABIZ — MASTER DIAGNOSTIC

Date : 22 décembre 2026

Statut : Développement en cours.

1. Identité du projet

- Logiciel : NexiaBiz.
- Plateforme professionnelle multisectorielle.
- Première entreprise de test : BENCIA MULTI SERVICES.
- Frontend : GitHub Pages.
- Backend : Supabase.
- Architecture multientreprise, multiactivité et multisite.
- Une seule application évolutive.

2. Travaux déjà réalisés

- Création de la base Supabase.
- Création de 12 tables.
- Activation des politiques RLS.
- Protection des comptes administrateurs.
- Protection des identifiants des entreprises.
- Gestion des rôles.
- Journalisation des opérations.
- Déploiement de la fonction nexiabiz-login-.
- Connexion et déconnexion administrateur.
- Déplacement de la gestion des employés dans Administrateur.
- Menu principal rétractable.
- Première version du tableau de bord.
- Création du registre technique.
- Création du registre de base de données.
- Création du registre des migrations.
- Création du registre des dépendances.
- Configuration de GitHub Actions.
- Premier test automatique réussi.

Ces réalisations ne constituent pas encore une validation fonctionnelle et sécuritaire complète.

3. Inventaire des tables existantes

1. organizations
2. memberships
3. businesses
4. business_members
5. branches
6. employees
7. products
8. sales
9. audit_logs
10. business_sectors
11. business_categories
12. business_activities

Ne pas recréer ces tables sans justification technique.

4. Registre des anomalies et corrections

Identifiant| Problème| Priorité
HTML-001| Balise main dupliquée| Haute
CSS-001| Règles responsive répétées| Moyenne
AUTH-001| Navigation sans contrôle complet des permissions| Critique
AUTH-002| Restauration de session incomplète| Critique
AUTH-003| Gestion du changement de mot de passe incomplète| Haute
AUTH-004| Connexion incompatible avec plusieurs entreprises par utilisateur| Haute
AUTH-005| Nettoyage incomplet après déconnexion| Haute
AUTH-006| Fonction Edge non intégrée au frontend| Haute
AUTH-007| Session potentiellement conservée après échec de récupération du rôle| Haute
EMP-001| Conflit entre employés Supabase et localStorage| Critique
EMP-002| Attribution des codes employés incomplète| Haute
EMP-003| Liste des rôles incomplète| Haute
EMP-004| Contrôle frontend des autorisations incomplet| Critique
EMP-005| Affichage des codes employés absent| Haute
EMP-006| Activation des comptes employés incomplète| Haute
PAY-001| Module salaire dépendant des employés locaux| Haute
DATA-001| Produits enregistrés localement| Critique
DATA-002| Ventes enregistrées localement| Critique
DATA-003| Services enregistrés localement| Haute
DATA-004| Absence d'isolation du stockage local par entreprise| Critique
DATA-005| Identité BENCIA intégrée directement au code| Haute
DATA-006| Risque de collision des codes produits| Moyenne
DATA-007| Validation et rendu des données à renforcer| Haute
SALE-001| Identification manuelle du caissier| Haute
SALE-002| Vente et diminution du stock non atomiques| Critique
SALE-003| Validation du paiement incomplète| Haute
SALE-004| Génération professionnelle des reçus absente| Haute
DASH-001| Classement chronologique des dates non fiable| Haute
DASH-002| Statistiques dépendantes des données locales| Haute
LANG-001| Traductions incomplètes| Moyenne
BACK-001| Export sans restauration complète| Haute
BACK-002| Réinitialisation locale destructive| Haute
OFF-001| Synchronisation hors ligne absente| Critique
UI-001| Identité graphique à finaliser| Moyenne
UI-002| Informations administrateurs statiques| Haute
JS-001| Directive use strict mal positionnée| Moyenne
TEST-001| Tests fonctionnels et sécuritaires insuffisants| Critique

Toutes les anomalies restent ouvertes jusqu'à correction et validation.

5. Architecture cible

Super Administrateur NexiaBiz

- Organisations clientes.
- Entreprises.
- Secteurs.
- Catégories.
- Activités.
- Succursales.
- Départements.
- Modules.
- Employés.
- Rôles et permissions.
- Abonnements.

Supabase constitue la source centrale des données.

Chaque entreprise doit disposer de ses propres données, paramètres, utilisateurs et modules autorisés.

6. Secteurs économiques prévus

1. Commerce.
2. Restauration et alimentation.
3. Hôtellerie et hébergement.
4. Immobilier.
5. Location de véhicules.
6. Transport et logistique.
7. Services de paiement.
8. Santé et pharmacie.
9. Éducation et formation.
10. Agriculture et élevage.
11. Industrie et production.
12. Construction et ingénierie.
13. Services professionnels.
14. Services personnels et maintenance.
15. Divertissement et événementiel.
16. Assurance et services juridiques.
17. Énergie et services publics.
18. Organisations et institutions.
19. Commerce spécialisé.
20. Administration et gestion d'entreprise.

Les catégories et activités doivent être organisées dans un catalogue central évolutif.

Une entreprise peut exercer plusieurs activités.

7. Modules fonctionnels prévus

- Tableau de bord professionnel.
- Produits et stocks.
- Caisse et ventes.
- Factures et reçus.
- Ouverture et fermeture journalière de caisse.
- Clients.
- Fournisseurs.
- Enregistrement des opérations MonCash et NatCash.
- Comptes de services associés aux agents responsables.
- Gestion des employés.
- Gestion des salaires.
- Présences et retards.
- Espace personnel des employés.
- Rapports et statistiques.
- Gestion des succursales.
- Gestion des départements.
- Abonnements.
- Activation des modules.
- Notifications.
- Sauvegarde et restauration.
- Journal d'audit.

Les modules doivent être indépendants lorsque possible et respecter leurs dépendances techniques.

8. Sécurité et permissions

Rôles principaux :

- Super Administrateur NexiaBiz.
- Administrateur entreprise.
- Manager.
- Responsable de stock.
- Caissier.
- Employé.

Principes obligatoires :

- Isolation des données entre entreprises.
- Autorisations vérifiées côté serveur.
- Protection du dernier administrateur.
- Protection des comptes administrateurs contre les modifications non autorisées.
- Modification des codes employés réservée aux administrateurs autorisés.
- Identification automatique des agents responsables.
- Journalisation des opérations avec identité, code employé, date et heure.
- Accès limité aux fonctions nécessaires à chaque employé.
- Aucune clé secrète dans le frontend.
- Protection contre les accès et utilisations non autorisés.
- Conservation des politiques RLS et des protections existantes.

La sécurité ne doit jamais dépendre uniquement du masquage des boutons.

9. Gestion des employés

Fonctionnalités prévues :

- Identifiant unique.
- Code employé.
- Informations professionnelles.
- Poste.
- Département.
- Succursale.
- Rôle.
- Autorisations.
- Activation ou désactivation du compte.
- Historique des activités.

Préfixes de codes envisagés :

- ADM : Administrateur.
- MGR : Manager.
- STK : Responsable de stock.
- KSY : Caissier.
- EMP : Employé.

Conserver les codes administrateurs existants sans modification non autorisée.

10. Gestion des salaires

- Salaire de base.
- Période salariale.
- Avances.
- Déductions.
- Primes.
- Montant payé.
- Solde restant.
- Date de paiement.
- Mode de paiement.
- Historique.
- Bulletin de salaire.
- Présences et retards.
- Consultation des informations personnelles par chaque employé.

Les règles salariales devront être vérifiées conformément à la législation applicable.

11. Abonnements

Paramètres actuellement retenus :

- Tarif provisoire : 1 500 HTG.
- Essai gratuit : 7 jours.
- Enregistrement du mode de paiement pendant l'inscription.
- Modes envisagés : MonCash, NatCash et espèces.
- Validation des paiements par l'administration NexiaBiz.
- Activation, renouvellement et suspension.
- Délai de grâce hors ligne : 1 jour après expiration.
- Reconnexion obligatoire après ce délai.
- Activation des modules selon les besoins de l'entreprise.
- Frais supplémentaires sur les reçus uniquement lorsqu'ils sont convenus.

Les paiements automatiques réels ne sont pas encore opérationnels.

12. Fonctionnement en ligne et hors ligne

Objectifs :

- Utilisation avec ou sans connexion Internet.
- Stockage local isolé par entreprise.
- File d'attente des opérations non synchronisées.
- Synchronisation avec Supabase.
- Prévention des doublons.
- Gestion des conflits.
- Récupération après interruption.
- Protection des données locales.
- Vérification des droits et de la validité des abonnements.

13. Identité graphique

Palette actuellement utilisée :

- Bleu marine : #142D4E
- Bleu : #1769AA
- Turquoise : #16A6A1
- Fond clair : #F3F6FA

Travaux prévus :

- Logo officiel.
- En-tête professionnel.
- Menu principal.
- Icônes et illustrations.
- Cartes statistiques.
- Graphiques.
- Interface responsive.
- Adaptation téléphone, tablette et ordinateur.
- Personnalisation de l'identité des entreprises.
- Reçus et rapports professionnels.
- Correction orthographique.
- Traductions créole, français et anglais.

14. Ordre proposé de développement

1. Finaliser le diagnostic général.
2. Renforcer les tests automatiques.
3. Corriger la structure HTML.
4. Sécuriser les sessions et permissions.
5. Compléter le catalogue des secteurs, catégories et activités.
6. Créer le catalogue des modules et dépendances.
7. Développer l'inscription sécurisée des entreprises.
8. Développer les abonnements.
9. Connecter progressivement les modules à Supabase.
10. Développer la synchronisation hors ligne.
11. Finaliser l'interface graphique.
12. Effectuer les tests fonctionnels, sécuritaires et de performance.
13. Organiser les essais pilotes.

15. Procédure obligatoire de modification

Pour chaque correction :

1. Identifier l'anomalie.
2. Examiner les dépendances.
3. Évaluer les conséquences sur la sécurité.
4. Préparer la correction.
5. Appliquer la modification.
6. Effectuer les tests.
7. Vérifier les régressions.
8. Mettre à jour les registres.
9. Enregistrer le statut de validation.

Ne pas recommencer les travaux déjà validés sans preuve d'une anomalie.

16. Documents de référence

- TECHNICAL-REGISTRY.md
- DATABASE-REGISTRY.md
- MIGRATION-LEDGER.md
- FEATURE-DEPENDENCY-REGISTRY.md
- MASTER-DIAGNOSTIC.md

17. Point d'arrêt

Diagnostic général du frontend effectué à partir du fichier index.txt correspondant à index.html.

GitHub Actions : premier contrôle réussi.

Les tests actuels vérifient uniquement la présence des fichiers essentiels et la configuration du script de test.

Les tests complets de sécurité, de permissions, de synchronisation et de fonctionnement multientreprise restent à réaliser.

Aucune correction du code applicatif n'est considérée comme effectuée par la création de ce document.

Prochaine étape : validation du diagnostic et préparation des corrections prioritaires.

# ETAT.md — Journal de bord SOS Chauffage Reims

## 01/12/2026 : BLOC 1 PARTOUT EN LIGNE (GO Rémy « ok go »), main fddd2ae

- Kickoff Rémy du 30/11, branche `bloc1-partout` fusionnée en avance rapide. Bloc 1 de l'accueil (photo plein cadre de la prestation, formulaire inchangé) sur les 12 communes, 9 prestations et /tarifs ; 22 photos sans doublon, agrandies sur le Mac (0 €). URL, titles, descriptions, H1 inchangés, aucune page coupée.
- Texte ouvert partout, une seule FAQ en bas ; 2 blocs de texte d'affilée au plus ; fonds alternés ; 48 px entre blocs au téléphone.
- Retouches de Rémy du 01/12 : logo « SOS Chauffage / Reims » sans « Marne » ; description de l'accueil « Dépannage chaudière 24 h/24 et 7 j/7, prix annoncé avant de commencer. » ; la carte des communes (`CarteCommunes`, supprimée) remplacée par la vraie carte des 40 km de l'accueil (`components/sections/CarteSecteur.tsx`, commune de la page en couleur) sur les 12 pages de communes.
- Preuves : production READY, curl 200 sur www avec le vrai titre, « 7 j/7 » et la nouvelle carte servis, robots index ; audit-design accueil CODE 0 « AUCUN DÉFAUT » (fddd2ae3) ; check-fin-de-site CODE 0 « OK : contrôle SEO et GEO complet, aucun défaut » (fddd2ae).
- Acceptés et dits à Rémy : voile 0,86 du bloc 1 identique à l'accueil ; vitesse +0,1 à 0,3 s ; photos du bloc 1 aussi présentes ailleurs sur le site (~15 photos à payer pour les rendre uniques) ; 2 phrases de brouillons identiques au brouillon 188 de Metz (antérieures au chantier).
- Rank OS (cockpit 56aec8d) : travaux du 01/12 (3 cases), capture, tâche `U-bloc1-partout-sos-chauffage-reims` cochée, Indexation = /services/depannage-climatisation seule (les autres pages sont indexées). Remesure le 15/12.

## 22/11/2026 : ATELIER ET NOTE GOOGLE EN LIGNE (GO Rémy « Ok GO »), main b9d17aa
- Atelier « rue Joseph Cugnot, Tinqueux » (sans numéro ni nom) : carte des zones (point lumineux), contact, pied de page. Tout lit `siteConfig.atelier`.
- Note « 5,0/5 sur Google · 20 avis » en encadré blanc au bloc 1 ; seuils 4,5 et 15 avis contrôlés dans `components/ui/Atelier.tsx` ; aucun lien, aucune date, aucune donnée structurée d'avis.
- Accroche du bloc 1 : « Dépannage chaudière 24 h/24, prix annoncé avant de commencer. » Carte 40 km sans gris, communes en deux colonnes alignées à gauche. Retirés : descriptions sous les titres, « Agrandir la carte », phrase au-dessus du formulaire, description du pied de page (#L774). Formulaire non touché.
- Article MaPrimeRénov' : description sans « réseau de » (défaut voix d'annuaire de check-fin-de-site).
- Contrôles : audit-design CODE 0 et check-texte CODE 0 (c59f272) ; check-fin-de-site CODE 0 « OK : contrôle SEO et GEO complet, aucun défaut » (b9d17aa). Vitesse mobile aperçu 92 contre production 93.
- Erreur : b9d17aa poussé sur main avant le verdict anti-copie (le mode rapide ne voit pas une description d'article, code 2) ; passe complète lancée ensuite.
- Rank OS : travaux du 22/11, notes, accueil dans Indexation (reindexer).

## 15/11/2026 : PAGES PROCHES DE LA PAGE 1, /zones/cormontreuil NON TRAITÉE (kickoff portefeuille 14-15/11)
- Mission : « ramonage cormontreuil » (76 vues, 13e place) sur /zones/cormontreuil, à faire SEULEMENT si le partenaire fait le ramonage.
- Vérifié : FG Service (Franck Gay, en collaboration, essai jusqu'au 28/11) ne fait pas de ramonage : fiche Rank OS sans le mot, et aucune mention de ramonage, poêle, conduit ni fumisterie sur les 17 pages de fg-service.net (lues au curl le 15/11).
- Décision : rien changé sur la page (titre, texte, liens), rien ajouté à l'indexation, pas d'entrée travaux. Une demande de ramonage envoyée à FG Service serait une demande qu'il ne peut pas traiter.
- Suite (GO Rémy « ok vas y ») : une phrase ajoutée après l'introduction des 2 articles ramonage (ramonage-chaudiere-obligatoire-gaz-fioul, certificat-ramonage-assurance) : « nous ne ramonons pas », lien vers /services/entretien-chaudiere-annuel. Rien retiré, titres inchangés (451db5d). footprint-rapide CODE 0 « OK : aucun copier-coller ni paraphrase proche détectés » ; en ligne vérifié au curl (200, phrases et liens présents) ; check-fin-de-site www CODE 0 « OK : contrôle SEO et GEO complet, aucun défaut ». Pas d'indexation forcée : retouche pour les demandes, pas pour le classement.

## 05/11/2026 : ARTICLES À 7 PAR SEMAINE (kickoff portefeuille, Rémy 05/11, #R82)
- Données AVANT : Search Console 28 j 34 clics, 1 766 impressions, position 14,6 (articles 24 clics, position 8,7) ; 69 pages indexées sur 90 ; volumes Planificateur (chauffagiste 90 500, éco-PTZ 22 200, monoxyde 14 800, robinet thermostatique 12 100). DataForSEO non utilisé (solde 0).
- Livré (ebfd463, ff0f75a) : 93 brouillons 101-193 (06/11/2026 au 06/02/2027, propriétaires d'abord pour FG Service), 37 anciens brouillons repris ou retirés, doublon 114/191 fusionné (191 = équilibrage des radiateurs), 2 articles de ville supprimés et redirigés vers leur prestation (2 gardés car indexés), robot à 1 article par jour (cron 38 5 * * *, npm ci), script qui refuse un brouillon hors limites (scripts/verifier-brouillon.mjs), tableaux d'articles affichés (remark-gfm, ils ne s'affichaient pas).
- Contrôles : vérificateur CODE 0 « OK : 93 brouillon(s) conformes » ; test du refus CODE 0 (ff0f75a) ; footprint CODE 0 « OK : aucun copier-coller ni paraphrase proche détectés » (ff0f75a, après 4 phrases réécrites en 123, 127, 173, 181) ; audit-visuels CODE 0 (61 publiés OK) ; check-fin-de-site www CODE 0 « OK : contrôle SEO et GEO complet, aucun défaut » (809d704). Relecture complète des 93, relecture à froid de 10 : 0 défaut.
- Publication manuelle 05/11 (run 42089221894, CODE 0) : location-chaudiere-comment-ca-marche en ligne (200), couverture et image de corps vues, propres.
- Rank OS (cockpit 9c87108a3) : 7/semaine, releveLe 2026-11-05, autoblogEndsAt 2027-02-06, travaux « Articles à 7 par semaine », tâche A7 cochée.

## 30/10/2026 : MISE À JOUR COMPLÈTE EN LIGNE (GO Rémy « oui met en ligne »), note 4 -> 8,5/10
- Kickoff portefeuille du 29/10 (site jugé « vraiment dégueulasse »), plan validé « ok go vas y ». Note AVANT 4/10 (relecture à froid 5/10).
- Livré (be69251, 0f273b8) : bloc 1 scrollytelling (chaudière qui se déshabille, 5 étapes), bloc 3 « le circuit remis en chauffe » (radiateurs froids, purge, boue chassée, pression, pièces qui chauffent) ; accueil réordonné : prestations en cartes photo (l'ancien bloc « situations » fusionné), symptômes, FAQ, pourquoi nous, zones en bloc 7 (carte légendée 5 km / 10 km, titre « Reims et son agglomération »), formulaire final, bandeau ; horaires justes (urgences 24 h/24, le reste 8 h - 19 h 30) ; paragraphes courts ; angles droits ; en-tête opaque ; photo gaz remplacée (chaudière entière) ; icône thermomètre froid.
- Intouchés : logique du formulaire (propriétaire/locataire, champ « probleme »), répondeur 09.
- Contrôles sur 0f273b8 : design « AUCUN DÉFAUT », blocs-pages OK 21 pages, navigation OK 12 contrôles, visuels OK, texte OK 687/800 mots ; vitesse mobile médiane aperçu 91 contre production 93 (-2) ; #R68 A : 0 recherche perdue (45 expressions) ; check-fin-de-site www CODE 0 « OK : contrôle SEO et GEO complet, aucun défaut ».
- Footprint CODE 0 « OK : aucun copier-coller ni paraphrase proche détectés » et check-serie CODE 0 sur 306a934 (deux phrases reformulées, espaces insécables avant « : ; ! ? »).
- Aucun envoi de test du formulaire (il partirait chez Franck Gay).
- MISE EN LIGNE 30/10 : main avancée sur 306a934, production READY, curl 200 sur www avec le title « Chauffagiste Reims, dépannage chaudière d'urgence 7j/7 », robots index. check-fin-de-site sur la production : 1 défaut, /zones/bezannes sans le métier dans le title, corrigé (« Bezannes : chauffagiste des PAC et planchers chauffants »), puis série et fin de site relancées sur ce commit (journaux ../tasks/.controles/sos-chauffage-reims.fr/).
- Rank OS : entrée travaux 30/10, capture refaite, Indexation = accueil (depuis 2026-10-30) + /services/depannage-climatisation (« Détectée, actuellement non indexée »). Les 20 autres pages non indexées sont des articles ou /zones seule : exclues par la règle.
- Captures : https://claude.ai/artifact/AGjzTPemqpJ9eSE1Tt9UVq

## 29/10/2026 : urgences 24 h/24, dépannage 8 h - 19 h 30 (Rémy, avec Mr Gay de FG Service)
- Formulaire (ba41887) : « Fuite ou dégât des eaux » et « Ballon qui fuit » en tête, marqués 24 h/24 ; propriétaire ou locataire demandé à TOUS ; hors 8 h - 19 h 30 (heure de Paris), une demande non urgente affiche « nos techniciens reprennent demain à partir de 8 h » et la demande le dit au partenaire.
- Répondeur (cockpit 9dc0c842, Rémy 30/10 « trop long ») : de 8 h à 19 h 30 AUCUN menu, ça sonne direct chez Mr Gay. La nuit : « Pour une urgence, tapez 1. Pour une autre demande, tapez 2. » ; 1 ou rien tapé = sonne ; 2 = « un technicien vous rappelle demain dès 8 heures », demande enregistrée et SMS à Mr Gay. Plus de question propriétaire/locataire au téléphone (reste au formulaire), un appel de locataire est facturé.

## 26/09/2026 : MISE À JOUR EN LIGNE (GO Rémy), note 0 -> 10/10
- Règle suivie : ../tasks/regle-mise-a-jour-site.md. Branche `maj-25-09` fusionnée sur main (d9a67b0), production READY, curl 200 sur www avec le vrai title, 404 propre (noindex).
- Requête d'argent mesurée (DataForSEO, 25/09) : « chauffagiste reims » 390/mois, CPC 5,83 € (CLAUDE.md §0). H1 accueil « Chauffagiste d'urgence à Reims, on remonte à la cause. » (décision Rémy).
- Livré : /tarifs (18 lignes sourcées et datées, 3 cas, JSON-LD sans prix, reliée par pied de page, prestations, communes, articles) ; pilier /services/urgence-depannage-chauffage-chaudiere (10 H2 sur requêtes réelles, FAQ d'urgence, schémas) ; 9 prestations et 12 communes réécrites (fait INSEE 2023 sourcé, carte des communes, bloc prix, voisines) ; accueil : zones en bloc 8, schéma symptôme -> prestation, menus Prestations et Zones déroulants, Process en fond clair (GO Rémy), personne fictive « Aurélien Godart » retirée partout, promesses de délai retirées ; mobile centré, pied de page en volets ; 83 photos neuves (42 pages, 41 articles), générateur d'images d'articles réparé (consigne courte anglaise) ; 33 articles : seoTitle, descriptions, liens Tarifs et pilier, H1 = seoTitle ; autoblog lundi-vendredi 05:38 UTC, 67 brouillons, fin de stock 29/12/2026.
- Contrôles : série des 5 + check-serie CODE 0 sur d85327d3 (« OK : série complète ») ; check-fin-de-site CODE 0 « OK : contrôle SEO et GEO complet, aucun défaut sur sos-chauffage-reims.fr » (26/09) ; relecture critique à froid : 19 points corrigés. Preuves : ../tasks/.maj-reims/.
- Rank OS (cockpit 4386fba) : travaux, cadence 5/semaine, autoblogEndsAt 2026-12-29, 12 pages dans Tâches › Indexation, 5 tâches cochées ; vus à l'écran. Protection Vercel remise (all_except_custom_domains, GET vérifié).
- Reste à Rémy : demander l'indexation des 12 pages (Rank OS › Tâches › Indexation). Budget GitHub Actions relevé par Rémy (10 $) : publication manuelle du 26/09 passée (article 020 location/appoint en ligne, images du générateur réparé propres).
- Captures avant/après : branche GitHub `captures-maj-25-09` et page https://claude.ai/artifact/NiYMfg92VUTeXG29ZVC5aW

## 17/09/2026 : numéro 09 Twilio posé
- Faux numéro de démo 03 53 01 00 51 retiré, remplacé par le vrai numéro 09 39 20 00 17 (décision Rémy, site avec clics).
- Il sonne sur le téléphone de Rémy via renvoi Twilio.
- Commit : fdd0c4e

> Mémoire du projet. Chaque session lit ce fichier en arrivant et le met à jour avant de finir.
> Dernière mise à jour : 2026-07-28 (CEO : MISE EN LIGNE du site).

---

## 🔖 POINT DE REPRISE (état exact au 28/07/2026 au soir, à lire en premier)

**LE SITE EST EN LIGNE** : https://www.sos-chauffage-reims.fr (depuis le 27/07 au soir),
GSC validée + sitemap soumis, Bing importé (11 propriétés), 10 articles publiés + 78 en
réservoir (publication auto lun/mer/ven, chargée jusqu'à fin janvier 2027), 88 couvertures
d'articles en place, passe de direction artistique photos faite (décors habités).

**EN ATTENTE D'AUDIT CEO À LA REPRISE** : la 9e prestation CLIMATISATION livrée par le
Builder (commit 876199e, spec = section 7 du plan SEO commitée juste après). Points ouverts
du compte-rendu Builder à traiter pendant l'audit :
1. DÉCISION À PRENDRE : ajouter « climatisation » au formulaire de qualification de
   l'accueil (LeadForm, grille passerait de 8 à 9 choix, arbitrage design) ;
2. lien croisé PAC→clim TEXTUEL non cliquable (asymétrie de maillage, le Builder propose
   de le rendre actif si autorisé à toucher le relatedServices de la page PAC) ;
3. second lien clim sur la zone Bezannes (prévu en 7.3, pas encore fait) ;
4. sous-titre du bloc prestations « Quatre logiques différentes... » antérieur à la clim ;
5. retouche de la cover 002 (mur lépreux) : LIVRÉE dans le même commit, à contrôler.
Bonus Builder à contrôler aussi : llms.txt corrigé (l'exclusion clim contradictoire retirée).

**VEILLES ACTIVES** : premier run planifié du cron de publication (mercredi 29/07 ~05:00 UTC,
sentinelle posée en session, à re-vérifier à la reprise via gh run list) ; achat auto du 09
Twilio (watcher portefeuille, stock fermé au 28/07) ; calendrier v3 clim/sortie d'hiver (SEO,
vers novembre) ; identité locataire (Rémy) ; favicon GSC (délai de crawl).

---

## 🔖 ANCIEN POINT DE REPRISE (27/07/2026, avant lancement)

**Site n°5 du portefeuille** (métier : dépannage chauffage/chaudière, ville : Reims, 51). Rien
n'est en ligne : dossier créé par duplication de **`sos-debouchage-metz.fr`** (socle design
PROTEC-DARD + process éprouvés), contenu Metz nettoyé, git initialisé.

**⏰ IMPÉRATIF CALENDAIRE : ce site doit être EN LIGNE avant fin septembre 2026.** Le pic de
demande chauffage/chaudière démarre en octobre (première vague de froid) : un site mis en ligne
fin septembre a 4-6 semaines pour être indexé et commencer à monter avant le pic. Chaque semaine
de retard = des appels perdus pendant LA saison qui justifie ce site. Décision de Rémy : Reims
passe AVANT Clermont-Ferrand précisément pour ça.

**Opportunité validée** par le benchmark vague 2 (détail : `RENT & RANK/docs/BENCHMARK.md`) :
verdict 🟡 Jouable, n°5 du top 5 mais LE PLUS GROS VOLUME du groupe (~250-500 recherches/mois
estimées, CPC 6-12 €). Page 1 : 1 annuaire, 3 plateformes dont IZI by EDF (le concurrent le plus
sérieux : plateforme nationale adossée à EDF, PAS un artisan local), 4 artisans locaux faibles,
2 corrects (La Maison du Chauffage, Coutiez SAS). Aucun artisan local vraiment premium : la
fenêtre est là. Saisonnalité assumée : pic octobre-février, creux été (documenté, c'est le prix
du gros volume hivernal).

**Domaine pressenti : `sos-chauffage-reims.fr`** (vérifié DISPONIBLE à l'AFNIC le 27/07/2026,
ACHETÉ le 27/07/2026 (validation registrar en cours) ; 8 candidats libres dont chauffagiste-reims.fr, voir conversation
CEO-portefeuille). Numéro 09 dédié à prévoir (règle du portefeuille).

---

## ⚠️ DESIGN : MÊME ADN QUE METZ/DIJON, IDENTITÉ DISTINCTE (voir CLAUDE.md section 2)

- Socle hérité de Metz = système PROTEC-DARD (Inter + Fraunces, Framer Motion) : le GARDER.
- À créer pour Reims : palette propre au métier chauffage (chaleur maîtrisée, différente
  d'Angers, Annecy, Metz prune/cuivre/carmin de Dijon), images 100 % nouvelles (décors champenois),
  variations de compositions, textes entièrement réécrits.
- Règles permanentes : 1 image de tête UNIQUE par page commune (`public/zones/<slug>.jpg`),
  jamais de pool partagé ; codes postaux vérifiés sur geo.api.gouv.fr ; aucun lien entre les
  sites du portefeuille.
- Référence originelle en lecture seule :
  `/Users/zaouiremy/Desktop/Claude code/Template siteweb/Prospects/Deratisation/PROTEC-DARD/`

---

## 1. CE QU'ON SAIT (acquis)

- Socle technique et visuel hérité de Metz : Next.js, autoblog + GitHub Action
  `publish-article.yml` (à réactiver), couche design PROTEC-DARD.
- `config/site.config.ts`, `content/services/*.json`, `content/zones/*.json`,
  `content/legal.json`, logo : encore ceux de Metz (débouchage), MODÈLES de structure à
  réécrire intégralement pour chauffage/Reims.
- Leçon Dijon à répliquer : le SEO écrit son plan AVANT que le Builder ne touche au contenu
  (le plan SEO est la référence unique des pages à créer).
- Nouvelle étape standard du portefeuille (27/07/2026) : soumission Bing Webmaster Tools
  après la mise en ligne (levier SEO + GEO, ChatGPT s'appuie sur Bing). Session guidée avec Rémy.

## 2. RESTE À FAIRE (checklist playbook)

- [ ] Rémy : valider le domaine (reco : sos-chauffage-reims.fr), l'acheter, fournir le 09 dédié + email + nom commercial
- [x] CEO (27/07) : repo GitHub `Remy-authority/sos-chauffage-reims` (public, `main` poussé) + projet Vercel `sos-chauffage-reims` relié au repo + `SEO_NOINDEX=1` posé en Production AVANT le premier déploiement + Framework Preset vérifié via l'API : « nextjs » ✓ (leçon Dijon) + GitHub Action `publish-article.yml` active
- [x] SEO : carte mots-clés chauffage/chaudière Reims + `docs/SEO-GEO-PLAN.md` + `docs/CALENDRIER-EDITORIAL.md` ALIGNÉ SUR LA SAISON (sujets chauffage d'octobre à février en priorité, entretien/été ensuite ; codes postaux via geo.api.gouv.fr) — fait le 27/07/2026, AUDITÉ ET VALIDÉ par le CEO le 27/07 (contre-vérification indépendante des 12 communes sur geo.api.gouv.fr : codes postaux, populations et distances tous exacts)
- [x] Builder (27/07) : `config/site.config.ts` (identité Reims, palette « chaleur maîtrisée », persona DEMO, numéro de fiction `phoneIsDemo: true`, rayon 30 km déclaré UNE SEULE FOIS via `SERVICE_RADIUS_KM`) + `content/legal.json` (téléphone et email retirés du JSON, désormais lus depuis la config)
- [x] Builder (27/07) : `content/services/*.json` (8) et `content/zones/*.json` (12) réécrits intégralement selon `docs/SEO-GEO-PLAN.md`, codes postaux revérifiés sur geo.api.gouv.fr le jour même
- [x] Builder sur Opus (27/07) : identité visuelle Reims (ADN PROTEC-DARD conservé, palette et logo propres, section « du symptôme à la cause » spécifique au site, animation `heat-rise`)
- [x] Builder (27/07) : logo, favicon + `icon-192/512.png`, portrait persona, OG, 32 visuels générés dont **12 images de commune uniques** (aucun pool partagé), aucun texte/logo/visage flou
- [x] Builder (27/07) : SEO technique, schema `HVACBusiness` à la place de `Plumber`, `FAQPage` sur toutes les FAQ, `llms.txt` régénéré dynamiquement (8 services + 12 zones)
- [x] Autoblog (27/07) : 9 drafts T1 (001-009, octobre-décembre) livrés et AUDITÉS par le CEO :
      conformes doctrine (auteur = persona DEMO, réponses directes en ouverture, zéro tiret,
      zéro chiffre inventé, zéro mot hors périmètre)
- [x] Contrôle visuel CEO du 27/07 : POSITIF sous réserve d'une passe corrective à 3 points
      (backdrop menu mobile, restructuration fingerprint tailwind, permutation des sections
      d'accueil, les 2 derniers exigés par la directive du CEO-portefeuille « barre Dijon »).
      12 communes différenciées confirmées, côte à côte Metz/Dijon/Reims distinct, compteur
      30 km vérifié au DOM (l'alerte « 28 km » de l'agent était une capture mi-animation)
- [x] Passe corrective Builder (28fe2cb) livrée et RE-CONTRÔLÉE par le CEO le 27/07 : voile
      menu mobile vérifié en capture (assombrit, floute, ferme au clic), empreinte Tailwind
      cassée (zéro reliquat ink/sand/brand/accent/--c-, lexique braise/flamme/craie/fonte,
      48 classes d'opacité toutes vivantes), sections réellement permutées (alternance des
      fonds saine, une seule paire sombre assumée), tsc + build verts. Barre « niveau Dijon »
      du CEO-portefeuille : ATTEINTE sur les 6 critères
- [x] VALIDATION RÉMY (27/07 preview, 28/07 GO de mise en ligne). Merge fait, 10 articles publiés.
- [x] CEO (28/07) Étape 6 partie infra : zone DNS OVH posée (schéma Dijon : A @ → 76.76.21.21,
      CNAME www → cname.vercel-dns.com., emails préservés), domaines ajoutés au projet Vercel
      (www canonique, apex en 308). En attente : activation AFNIC (le domaine ne résout pas encore).
- [x] Builder (28/07, dernière passe avant bascule) : `seo.canonicalBase` →
      `https://www.sos-chauffage-reims.fr` (www canonique, apex en 308) + numéro provisoire
      déplacé dans la vraie plage fiction ARCEP : `09 39 98 51 00` / `+33939985100`
      (`phoneIsDemo: true` conservé). L'ancien 09 39 51 42 00 était HORS plage fiction,
      donc attribuable un jour à un vrai abonné. Vérifié sur le RENDU des 39 pages servies
      par le build de production : 0 occurrence de l'ancien numéro et de l'URL Vercel,
      607 occurrences du nouveau, JSON-LD `telephone` + canonical + OG + sitemap + llms.txt
      + mentions légales tous alignés
- [x] 🎉 **SITE EN LIGNE le 28/07/2026** (2 mois d'avance sur l'échéance fin septembre).
      Séquence CEO : AFNIC actif vérifié → passe Builder vérifiée (numéro fiction + canonique
      www) → `SEO_NOINDEX` retiré de Vercel Production → redéploiement → CONTRÔLÉ EN PUBLIC :
      robots.txt = Allow (+ crawlers IA explicitement autorisés), sitemap.xml en 200,
      canonical = https://www.sos-chauffage-reims.fr, meta robots = index,follow,
      apex en 308 vers www. TXT google-site-verification visible publiquement (validation
      GSC prête côté Rémy).
- [ ] Post-mise en ligne : GSC (propriété + sitemap + TXT de validation via OVH) + Bing
      Webmaster Tools (session guidée avec Rémy)
- [ ] Au premier achat du 09 par le watcher portefeuille : Builder injecte le numéro
      (site.config, une ligne) + vérif voice_url + cockpit

## 3. DÉCISIONS RÉMY

- 28/07/2026 : **AJOUT DE LA CLIMATISATION aux prestations** (9e page service). Amende
  l'exclusion du plan SEO initial. Circuit : addendum SEO (frontière PAC/clim à tracer,
  amendements sections 0 et 1.5) → audit CEO → Builder. Bénéfice : comble le creux d'été.
- 28/07/2026 : **passe de direction artistique sur les photos** demandée par Rémy : décors
  jugés trop pauvres/sombres sur une partie des visuels (galerie accueil notamment). Cap :
  réaliste mais habité et entretenu. Mission Builder Opus en cours (planche contact +
  régénération de la pile « à refaire »).

- 25/07/2026 : top 5 vague 2 validé.
- 27/07/2026 : ordre inversé, Reims (chauffage) passe n°5 AVANT Clermont (n°6) pour l'impératif
  saisonnier. Objectif global réaffirmé : ~10 sites, plusieurs métiers, toujours de l'urgence.
- 27/07/2026 : **rayon d'intervention 30 km** (et non les 15 km proposés par le SEO). Les 12
  communes du plan restent valables (toutes sous 13 km), le rayon élargit la zone annoncée.
- 27/07/2026 : **domaine validé : sos-chauffage-reims.fr**, ACHETÉ par Rémy le 27/07 (en attente de validation registrar/AFNIC). DNS à ne pas toucher avant l'Étape 6.
- 27/07/2026 : le numéro 09 sera pris sur **Twilio**. MISE À JOUR 28/07 après vérification
  CEO : le système Twilio du portefeuille existe et fonctionne (clés dans
  `APPLICATIONS/RépondeurIA/leadcatch/.env.local`, bundle réglementaire FR approuvé, numéros
  Metz et Dijon déjà achetés avec renvoi vers le 07 de Rémy). Le 09 de Reims n'est PAS encore
  acheté : stock Twilio de +339 vérifié à ZÉRO le 28/07. La surveillance d'achat automatique
  du CEO-portefeuille tourne (processus `achat-09-twilio.sh` vérifié actif) : NE PAS lancer
  de 2e surveillance (risque de double achat). À l'achat : vérifier voice_url, puis Builder
  pour site.config + cockpit (recette `docs/INFRA-NOUVEAU-SITE.md` du portefeuille).
- 28/07/2026 : infra domaine/email gérée par le CEO-portefeuille via l'API OVH : domaine
  commandé (AFNIC en cours), redirection `contact@sos-chauffage-reims.fr` → boîte de Rémy
  posée (MX + SPF, schéma Dijon). Le pointage DNS vers Vercel attendra le GO de mise en ligne.
- 28/07/2026 : CEO site : `RESEND_API_KEY` + `RESEND_FROM` posées en Production sur le projet
  Vercel Reims (recette INFRA §2) : les leads du formulaire partiront par email dès la mise
  en ligne (prendra effet au prochain déploiement).
- 27/07/2026 : **validation visuelle Rémy du site → merge sur `main` fait** (commit 88edd49).
  La prod Vercel sert le site Reims complet, toujours noindex.
- 27/07/2026 : **nouvelle cadence éditoriale décidée par Rémy** : 10 articles publiés le jour
  même, puis **3 articles/semaine pendant 6 mois** (≈78 publications). La GitHub Action héritée
  de Metz fait déjà exactement 3/semaine (cron lun/mer/ven 05:00 UTC, FIFO sur les préfixes de
  content/drafts/) : rien à développer, il faut ALIMENTER le réservoir de drafts. Le calendrier
  éditorial 24 sujets/12 mois est SUPERSEDÉ : le SEO doit produire un calendrier étendu
  (~80 sujets ordonnés, saisonnalité recalée sur un démarrage fin juillet, zéro cannibalisation),
  l'Autoblog rédige par lots de 13 (≈1 mois de publications), audit CEO entre chaque lot.
  MISE À JOUR 28/07 : livré, voir `docs/CALENDRIER-EDITORIAL.md` v2 (78 sujets, sujets 1-10
  déjà consommés/en cours retirés de la liste) et l'historique ci-dessous. En attente d'audit CEO.

## 🏁 BILAN DE LA SÉQUENCE DE LANCEMENT (27/07/2026, une seule journée)

Site n°5 passé de la duplication à EN LIGNE en une journée : infra (repo + Vercel + noindex
verrouillé), plan SEO audité, site construit et contrôlé (2 passes), 10 articles publiés,
domaine acheté + DNS + email, GSC validée, Bing (11 propriétés du portefeuille), et
CALENDRIER V2 INTÉGRALEMENT RÉDIGÉ : 88 articles produits (10 publiés + 78 en réservoir),
publication automatique 3/semaine armée jusqu'à fin janvier 2027. Audits CEO : 6 lots de
13 drafts contrôlés un par un, pire chevauchement mesuré entre articles voisins : 2,9 %.

**Veilles actives** : premier run planifié du cron (mercredi 29/07 ~05:00 UTC, sentinelle
posée), achat automatique du 09 Twilio (watcher portefeuille), calendrier v3 (SEO, novembre
2026), identité du locataire (Rémy), favicon GSC (délai de crawl normal).

## 4. HISTORIQUE DES SESSIONS

- **27/07/2026 (CEO-portefeuille)** : création du dossier par duplication de Metz, nettoyage du
  contenu Metz, CLAUDE.md adapté (identité Reims + impératif calendaire), journal neuf, git
  initialisé. Aucun contenu Reims encore écrit : SEO d'abord, puis Builder.
- **27/07/2026 (CEO site, infrastructure)** : repo GitHub `Remy-authority/sos-chauffage-reims`
  créé et `main` poussé. Projet Vercel `sos-chauffage-reims` créé et relié au repo,
  `SEO_NOINDEX=1` posé en Production AVANT le premier déploiement, Framework Preset vérifié
  par l'API : « nextjs » (leçon Dijon appliquée). Premier déploiement Ready en 41 s,
  production `https://sos-chauffage-reims.vercel.app` en HTTP 200, robots.txt = `Disallow: /`
  (noindex confirmé). GitHub Action `publish-article.yml` active. Message de lancement SEO
  préparé et remis à Rémy : le plan SEO (`docs/SEO-GEO-PLAN.md`) sera la référence unique
  des pages, le Builder n'improvise rien (leçon Dijon). Prochaine étape : compte-rendu SEO,
  puis lancement Builder.
- **27/07/2026 (SEO)** : rédaction de `docs/SEO-GEO-PLAN.md` (8 pages services dont dépannage
  pompe à chaleur, chaudière gaz/fioul, radiateur froid, fuite, ballon d'eau chaude, entretien
  annuel ; 12 pages zones avec codes postaux vérifiés un par un sur geo.api.gouv.fr, rayon
  proposé 15 km ; schema.org `HVACBusiness` suggéré à la place de `Plumber` hérité de Metz) et
  de `docs/CALENDRIER-EDITORIAL.md` (24 sujets sur 12 mois, cadence pondérée 9/6/4/5 par
  trimestre pour que le premier trimestre de publication, Octobre-Décembre, soit le plus
  fourni). Périmètre respecté : uniquement `docs/`, aucun fichier `content/`, `config/` ou
  code touché. En attente d'audit CEO avant transmission au Builder.
- **27/07/2026 (CEO, audit SEO)** : audit des deux livrables SEO, verdict POSITIF. Contre-vérification
  indépendante des 12 communes sur geo.api.gouv.fr (script CEO) : codes postaux, populations et
  distances tous exacts. Doctrine respectée (aucun chiffre inventé, pas de tiret cadratin dans les
  textes destinés au site, périmètre docs/ seul). Couverture blog vérifiée : 24 sujets, chaque
  service couvert par au moins 2 articles, cadence pondérée 9/6/4/5 confirmée dans le calendrier.
  Deux points relevés, non bloquants : le plan indique « rayon 20 km retenu pour Metz » alors que
  Rémy a tranché 30 km le 26/07 (sans effet sur la proposition Reims) ; la proposition de rayon
  15 km et la périodicité réglementaire de l'entretien restent à trancher/confirmer par Rémy.
  Message Builder préparé et remis à Rémy. Écart signalé par le SEO (page PAC à la place d'une
  page « remplacement chaudière », remplacement traité en blog + FAQ entretien) : approuvé par le
  CEO, cohérent avec le positionnement dépannage.
- **27/07/2026 (Builder, Opus)** : identité et contenu Reims livrés sur la branche
  `builder/design-contenu-reims`. Palette « chaleur maîtrisée » (ink brun fumé, sand craie,
  brand bleu de flamme de gaz, accent braise) : base chaude là où Metz est un noir bleu pétrole
  et Dijon un noir prune, donc un écart visible avant même les couleurs d'accent. Logo refait
  (radiateur + flamme) et décliné en favicon. 8 pages services et 12 pages communes écrites
  d'après le plan SEO, sans en dévier. Nouvelle section « du symptôme à la cause » (8 paires
  symptôme/piste renvoyant vers la bonne prestation) : c'est la variation de structure qui
  éloigne le plus le site d'un clone recoloré de Metz. Décision Rémy du 30 km appliquée depuis
  une constante unique de la config, donc cohérente partout (texte, compteur animé, llms.txt,
  footer) : 7 occurrences vérifiées dans le rendu, aucune trace de 15 ou 20 km.
  Vérifications : `tsc` propre, `npm run build` vert (37 pages), 22 captures Playwright
  desktop et mobile, contrôle automatisé des 29 pages rendues (zéro tiret cadratin, zéro
  occurrence de « plombier » ou de vocabulaire canalisation hérité, zéro URL Metz).
  Deux défauts corrigés en cours de route : la première flamme du logo se lisait comme une
  goutte d'eau (contresens sur un site de chauffage), et deux classes d'opacité Tailwind
  invalides héritées du template (`bg-brand-500/12`, `bg-brand-500/6`) étaient silencieusement
  mortes. Reste au CEO : contrôle visuel côte à côte avec Metz et Dijon.
- **27/07/2026 (Builder, correctifs post-contrôle CEO)** : les trois corrections demandées,
  et rien d'autre. 1) Menu mobile : voile plein viewport ajouté, posé en z-[45] pour passer
  au-dessus de la barre d'appel collante (z-40) tout en restant sous l'en-tête (z-50), avec
  blocage du défilement de la page. Le voile est un vrai bouton de fermeture, donc sans
  aria-hidden, sinon la règle globale du projet l'aurait rendu inerte ; clics du panneau
  vérifiés intacts. 2) Empreinte Tailwind cassée : lexique de tokens propre au métier
  (braise, flamme, craie, fonte à la place de accent, brand, sand, ink), variables CSS
  passées de `--c-*` à `--teinte-*`, rayons, ombres et animations renommés, ordre des blocs
  de tailwind.config.ts et structure de globals.css revus, variantes de Button et de
  GradientBlob renommées. Renommage fait par script ancré sur les préfixes d'utilitaires,
  puis contrôle des 68 classes à opacité contre le CSS généré : zéro classe morte.
  3) Ordre des sections d'accueil réellement permuté, avec la logique documentée dans
  app/page.tsx. Premier essai corrigé : il alignait trois fonds sombres à la suite.
  Vérifications : tsc propre, build vert (37 pages), 22 captures desktop et mobile
  re-tirées, contrôle des 29 pages rendues toujours au vert.
- **28/07/2026 (Builder, passe de config avant bascule)** : deux valeurs changées dans
  `config/site.config.ts`, et rien d'autre (aucun contenu, aucun design, `robots.ts` intact).
  1) `seo.canonicalBase` passe de l'URL Vercel au domaine final `https://www.sos-chauffage-reims.fr` :
  convention du portefeuille, le `www` est canonique et l'apex redirige en 308 côté Vercel.
  Toutes les URL absolues en découlent (canonical, OG, sitemap, JSON-LD, llms.txt) : vérifié
  page par page. 2) Le numéro provisoire `09 39 51 42 00` était en dehors de la plage que
  l'ARCEP réserve à la fiction, donc susceptible d'être attribué un jour à un vrai abonné qui
  aurait reçu nos appels : remplacé par `09 39 98 51 00` / `+33939985100`, dans la plage
  09 39 98 00 00 à 09 39 98 99 99, `phoneIsDemo: true` conservé. Le numéro n'existe qu'à cet
  endroit du dépôt (tous les liens `tel:`, le schema JSON-LD, le llms.txt et les mentions
  légales le lisent depuis la config) : le 09 Twilio définitif restera bien un changement de
  deux lignes. Vérifications : `tsc` propre, `npm run build` vert (47 routes), puis contrôle
  sur le RENDU du build de production servi en local, pas seulement sur le code (leçon du
  rayon 30 km) : 39 pages crawlées depuis le sitemap, 0 occurrence de l'ancien numéro sous
  ses trois formes et 0 occurrence de l'URL Vercel, 607 occurrences du nouveau numéro, 0 tiret
  cadratin. Point signalé sans le corriger (hors périmètre) : le commentaire au-dessus de
  `email` dit encore « domaine pas encore acheté », alors que le domaine est commandé et la
  redirection `contact@` posée.
- **28/07/2026 (SEO)** : `docs/CALENDRIER-EDITORIAL.md` v2, suite au changement d'échelle décidé
  par Rémy (3 articles/semaine pendant 6 mois via la GitHub Action FIFO existante, ≈78
  publications au lieu de 24/an). Les sujets 1-9 de la v1 déjà publiés et le sujet 10 (pression
  de chaudière) en cours ont été retirés ; la numérotation reprend à 11. Les 14 sujets restants
  de la v1 (anciens 11-24) sont réutilisés et repositionnés, complétés par 64 sujets nouveaux
  organisés en familles (par appareil gaz/fioul/PAC, par symptôme, par pièce, par situation
  locataire/propriétaire/copropriété, par événement achat/vente/absence) pour éviter toute
  cannibalisation à cette échelle. Fenêtre couverte : Août 2026 à Janvier 2027 (6 mois pleins à
  partir de cette semaine), 13 sujets/mois, saisonnalité recalée sur ce départ (Août-Septembre
  entretien/prép, Octobre démarrage, Novembre-Janvier pic). Mars-avril (sortie d'hiver) hors
  fenêtre, à traiter dans une v3 si la campagne se prolonge. Répartition par service vérifiée par
  extraction automatique du tableau (78 lignes, chaque service couvert par au moins 2 articles,
  minimum sur `fuite-chaudiere-circuit-chauffage`). Périmètre respecté : uniquement
  `docs/CALENDRIER-EDITORIAL.md` et `docs/ETAT.md` touchés. En attente d'audit CEO avant
  lancement de la rédaction des lots par l'Autoblog.
- **28/07/2026 (Builder)** : rattrapage des **couvertures d'articles**, les 88 articles (10 publiés
  + 78 drafts) partaient sans visuel. 88 images générées, une par sujet, différenciées par objet
  technique, cadrage, lieu et lumière/saison ; déposées dans `public/conseils/<slug>.jpg`
  (convention Metz) et déclarées par une ligne `cover:` dans chaque frontmatter, sans aucune autre
  modification du contenu (diff : 88 fichiers, +1 ligne chacun). Poids total **10 Mo** pour 88
  visuels (1200 px de large, JPEG progressif qualité 80), sous le budget de 15 Mo.
  Point de vigilance traité : le script `publish-next-draft.mjs` retire le préfixe numérique du
  draft au moment de la publication, donc les **images de draft sont nommées sur le slug FINAL**
  (sans préfixe) et les `cover:` pointent dessus ; vérifié par une simulation de publication sur
  copie du repo, l'article de mercredi part avec sa couverture. Effet de bord positif : le dossier
  `public/conseils` existe désormais, le garde-fou `if [ -d ]` du workflow n'est plus le seul
  rempart. Contrôles : `npm run build` vert (47 pages), planche contact des 88 visuels (6 reprises
  pour doublon visuel ou texte incrusté), listing `/conseils` et 3 articles en desktop et mobile
  (aucune image cassée, aucune erreur console), `og:image` et le JSON-LD `Article` reprennent bien
  le cover.
- **28/07/2026 (Builder)** : **passe de direction artistique corrective** sur les photos, demandée
  par Rémy (plusieurs visuels versaient dans le misérabilisme : cave d'abandon du brûleur fioul,
  mur lépreux du radiateur froid, pénombre de plusieurs cartes). Cap tenu : on reste chez de vrais
  gens dans de vrais logements, mais **habités et entretenus**. Planche contact des **120 visuels**
  du site puis classement en trois piles : **55 conformes, 18 limites, 47 à refaire**. Les 47 ont
  été régénérés (hero, 5 des 6 cartes de la galerie d'accueil, 6 des 8 images de service, 35
  couvertures d'articles), sujet technique identique par image, traitement du décor et de la
  lumière changé. Gardés volontairement : `05-manometre-pression` (registre cible cité par Rémy),
  les 3 gestes, les 12 images de commune, le persona et l'OG. Interdits ajoutés au style de
  génération : cave à l'abandon, mur écaillé ou moisi, crasse, rouille envahissante,
  sous-exposition. **Contrôle antitexte en grand format** sur les 47 : 5 rejets détectés et repris
  (un écran de chaudière affichant du texte inventé, deux marques de fabricant réelles gravées par
  le modèle, une étiquette signalétique lisible, un corps de chauffe rouillé là où l'article parle
  de calcaire). Mêmes largeurs qu'avant (hero 1920, galerie 900, services 1600, covers 1200), JPEG
  progressif q80 : `public/` passe de **15 à 14 Mo**. Contrôles : build vert (47 pages), accueil,
  `/conseils`, deux articles et une page service capturés en desktop et mobile, aucune image
  cassée, aucune erreur console. Poussé sur `main` (`c4756c0`).
  ⚠️ **À faire à la mise en ligne** : les images ont gardé leur nom de fichier, donc le cache de
  l'optimiseur d'images (en local `.next/cache/images`, en production celui de Vercel) peut
  continuer à servir les ANCIENNES photos après déploiement. Vérifier le rendu réel après le
  premier déploiement et purger le cache Vercel si les anciennes images réapparaissent.
  ➜ La 9e prestation climatisation n'a pas été anticipée (addendum SEO en cours d'audit) :
  elle fera l'objet d'un ordre de mission séparé, visuel compris.
- 29/10 (soir) : propriétaire ou locataire demandé pour TOUTES les demandes (formulaire, étape 1 bis) et au répondeur (touches 1, 2 et 3) ; un locataire est arrêté avec « contactez directement votre propriétaire avant toute chose », rien n'est envoyé (Rémy, avec Franck Gay).

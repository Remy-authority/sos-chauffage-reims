/**
 * Bloc 1 des pages intérieures (01/12/2026) : titre, phrase et photo de chaque page.
 *
 * - `titre` : le H1 actuel de la page, mot pour mot, coupé en deux lignes (#R70).
 * - `phrase` : une phrase tirée du texte déjà en ligne (le fait sourcé de la commune, l'intro de
 *   la prestation, un prix sourcé de Tarifs), deux lignes, aucun chiffre ajouté.
 * - `photo` : LA prestation, jamais une maison ni un paysage, jamais la photo de l'accueil ni
 *   celle d'une autre page ; `-tel.webp` (1 350 x 2 700) et `-ordi.webp` (3 200 de large),
 *   agrandies sur le Mac (Real-ESRGAN, 0 €) depuis les photos déjà achetées du site.
 * - `cadrageOrdi` : position horizontale de la photo sur ordinateur, en %.
 *
 * Le contenu (content/*.json) n'est pas touché : titles, descriptions et H1 restent les mêmes.
 */
export interface Bloc1Page {
  surtitre: string
  titre: readonly [string, string]
  accent?: string
  phrase: readonly [string, string]
  photo: string
  alt: string
  cadrageOrdi?: number
}

type Reglage = Omit<Bloc1Page, 'surtitre'>

export const BLOC1_ZONES: Record<string, Reglage> = {
  betheny: {
    titre: ['Chauffagiste à Bétheny :', 'chaudière et PAC'],
    accent: 'PAC',
    phrase: ['Bois, solaire, géothermie ou autre énergie :', '223 foyers en 2023, contre 126 en 2012.'],
    photo: '/bloc1/zones-betheny',
    alt: "Unité extérieure de pompe à chaleur posée sur une dalle, contre le bardage d'une maison",
  },
  bezannes: {
    titre: ['Chauffagiste à Bezannes,', 'logements récents'],
    accent: 'logements récents',
    phrase: ['Les appartements font 69,5 % des logements', 'en 2023, contre 17,4 % en 2012.'],
    photo: '/bloc1/zones-bezannes',
    alt: "Chaudière murale à gaz et ses raccords en cuivre, dans l'entrée d'un logement",
  },
  'cernay-les-reims': {
    titre: ['Chauffagiste fioul et gaz', 'à Cernay-lès-Reims'],
    accent: 'Cernay-lès-Reims',
    phrase: ['Le fioul chauffe encore 14,6 % des foyers', 'en 2023, contre 28,7 % en 2012.'],
    photo: '/bloc1/zones-cernay-les-reims',
    alt: 'Filtre à fioul et ses tuyaux en cuivre, au départ de la chaudière',
  },
  cormontreuil: {
    titre: ['Votre chauffagiste', 'à Cormontreuil'],
    accent: 'Cormontreuil',
    phrase: ['La moitié des résidences principales', 'achevée entre 1971 et 1990.'],
    photo: '/bloc1/zones-cormontreuil',
    alt: 'Chaudière murale à gaz, capot ouvert sur ses tuyaux en cuivre',
  },
  muizon: {
    titre: ['Chauffagiste à Muizon', 'pour grandes maisons'],
    accent: 'grandes maisons',
    phrase: ['Une résidence principale compte en moyenne', '5,0 pièces à Muizon en 2023.'],
    photo: '/bloc1/zones-muizon',
    alt: "Manomètre de pression en façade d'une chaudière murale",
  },
  prunay: {
    titre: ['Chauffagiste à Prunay,', 'hors réseau de gaz'],
    accent: 'réseau de gaz',
    phrase: ['Seules 13 des 420 résidences principales', 'au gaz de ville ou en réseau de chaleur.'],
    photo: '/bloc1/zones-prunay',
    alt: "Unité extérieure de pompe à chaleur fixée en façade, au-dessus d'un lit de gravier",
  },
  puisieulx: {
    titre: ['Chauffagiste pour les', 'maisons de Puisieulx'],
    accent: 'Puisieulx',
    phrase: ['Les 186 logements recensés en 2023', 'sont tous des maisons.'],
    photo: '/bloc1/zones-puisieulx',
    alt: "Ballon d'eau chaude et son groupe de sécurité dans un local technique",
  },
  'saint-brice-courcelles': {
    titre: ['Chauffagiste à', 'Saint-Brice-Courcelles'],
    accent: 'Saint-Brice-Courcelles',
    phrase: ['45,8 % des résidences principales', 'occupées par des locataires en 2023.'],
    photo: '/bloc1/zones-saint-brice-courcelles',
    alt: 'Manomètre de pression à cadran sur une tuyauterie de chauffage en cuivre',
  },
  sillery: {
    titre: ['Chauffagiste à Sillery,', 'toutes énergies'],
    accent: 'toutes énergies',
    phrase: ["L'électricité chauffe 43,6 % des foyers,", 'devant le gaz et les réseaux (29,4 %).'],
    photo: '/bloc1/zones-sillery',
    alt: "Ballon d'eau chaude électrique et ses raccords en cuivre, dans un cellier",
  },
  taissy: {
    titre: ['Chauffagiste à Taissy :', 'radiateurs, chaudière'],
    accent: 'radiateurs',
    phrase: ['68,3 % des ménages occupent leur logement', 'depuis 10 ans ou plus.'],
    photo: '/bloc1/zones-taissy',
    alt: "Désembouage d'un circuit de radiateurs",
  },
  tinqueux: {
    titre: ['Chauffagiste à Tinqueux,', 'chaudières gaz'],
    accent: 'chaudières gaz',
    phrase: ['Gaz de ville ou réseau de chaleur', 'pour 80,4 % des foyers en 2023.'],
    photo: '/bloc1/zones-tinqueux',
    alt: "Main gantée qui montre le manomètre d'une chaudière murale à gaz",
  },
  'witry-les-reims': {
    titre: ['Chauffagiste à', 'Witry-lès-Reims'],
    accent: 'Witry-lès-Reims',
    phrase: ['Résidences principales : 552 en 1975,', '1 388 en 1982.'],
    photo: '/bloc1/zones-witry-les-reims',
    alt: 'Brûleur de chaudière au fioul déposé sur un établi de chaufferie',
  },
}

export const BLOC1_SERVICES: Record<string, Reglage> = {
  'ballon-eau-chaude-cumulus': {
    titre: ['Ballon ou cumulus', 'à réparer à Reims'],
    accent: 'à Reims',
    phrase: ['Nous dépannons ballons et cumulus,', 'du diagnostic à la pièce remplacée.'],
    photo: '/bloc1/services-ballon',
    alt: "Ballon d'eau chaude électrique et son groupe de sécurité",
  },
  'depannage-chaudiere-fioul': {
    titre: ['Chaudière fioul', 'en panne à Reims'],
    accent: 'à Reims',
    phrase: ["C'est souvent sur le trajet entre cuve", 'et brûleur que tout se joue.'],
    photo: '/bloc1/services-fioul',
    alt: 'Chaudière au fioul au sol et son brûleur',
  },
  'depannage-chaudiere-gaz': {
    titre: ['Chaudière gaz', 'à dépanner à Reims'],
    accent: 'à Reims',
    phrase: ['Nous remettons votre chaudière en route', 'en traitant la cause, pas en réarmant.'],
    photo: '/bloc1/services-gaz',
    alt: 'Chaudière murale à gaz',
  },
  'depannage-climatisation': {
    titre: ['Clim en panne à Reims,', 'nos dépannages'],
    accent: 'dépannages',
    phrase: ["Un split qui souffle tiède, de l'eau", "qui goutte sous l'unité murale ?"],
    photo: '/bloc1/services-clim',
    alt: 'Unité murale de climatisation',
  },
  'depannage-pompe-a-chaleur': {
    titre: ['Pompe à chaleur en panne :', 'dépannage à Reims'],
    accent: 'à Reims',
    phrase: ['Nous remettons en route les PAC air-eau', "comme air-air, quel que soit l'installateur."],
    photo: '/bloc1/services-pac',
    alt: 'Unité extérieure de pompe à chaleur',
  },
  'entretien-chaudiere-annuel': {
    titre: ['Entretien chaudière', 'à Reims, gaz ou fioul'],
    accent: 'à Reims',
    phrase: ['La visite qui repère, hors saison, ce qui', 'aurait provoqué une panne en plein hiver.'],
    photo: '/bloc1/services-entretien',
    alt: "Mains gantées qui démontent le brûleur d'une chaudière murale ouverte",
  },
  'fuite-chaudiere-circuit-chauffage': {
    titre: ['Fuite de chaudière ou', 'de circuit à Reims'],
    accent: 'à Reims',
    phrase: ["Localiser la perte d'eau et l'arrêter", "avant qu'elle abîme un plafond."],
    photo: '/bloc1/services-fuite',
    alt: 'Raccords en cuivre sous une chaudière murale, bassine posée au sol',
  },
  'radiateur-froid-desembouage-purge': {
    titre: ['Désembouage et', 'radiateurs froids à Reims'],
    accent: 'à Reims',
    phrase: ['Air, boues ou vanne bloquée : nous purgeons,', 'libérons la vanne ou désembouons.'],
    photo: '/bloc1/services-radiateur',
    alt: 'Clé de purge sur un radiateur, gouttes recueillies dans un verre',
  },
  'urgence-depannage-chauffage-chaudiere': {
    titre: ['Urgence chaudière', 'et chauffage à Reims'],
    accent: 'à Reims',
    phrase: ["Nous intervenons quand la chaudière s'arrête", 'ou que la maison refroidit.'],
    photo: '/bloc1/services-urgence',
    alt: 'Chaudière murale dans une buanderie, caisse à outils ouverte au sol',
  },
}

export const BLOC1_TARIFS: Reglage = {
  titre: ["Tarifs et prix d'un", 'chauffagiste à Reims'],
  accent: 'à Reims',
  phrase: ["Entretien d'une chaudière gaz : 90 à 120 €", 'par visite, prix constatés en France.'],
  photo: '/bloc1/tarifs',
  alt: 'Chaudière murale blanche, main gantée et tournevis sur le collecteur en laiton',
}

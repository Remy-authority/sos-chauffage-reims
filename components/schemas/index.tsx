import { getSchemas } from '@/lib/content'
import { ArbrePanne } from './ArbrePanne'
import { SchemaFrame } from './SchemaFrame'
import { CarteSecteur } from '@/components/sections/CarteSecteur'
import { CARTE } from '@/components/sections/carte-reims-data'
import Vivant from '@/components/ui/Vivant'
import { siteConfig } from '@/config/site.config'
import { DerouleUrgence } from './DerouleUrgence'
import { DesembouageEtapes } from './DesembouageEtapes'
import { EntretienObligation } from './EntretienObligation'
import { Monoxyde } from './Monoxyde'
import { TvaTaux } from './TvaTaux'

/** Identifiants de schémas connus (contrat du 25/09/2026). */
export const SCHEMA_IDS = [
  'arbre-panne',
  'deroule-urgence',
  'entretien-obligation',
  'tva-taux',
  'desembouage-etapes',
  'monoxyde',
  'carte-communes',
] as const

export type SchemaId = (typeof SCHEMA_IDS)[number]

export function isSchemaId(id: string | undefined): id is SchemaId {
  return Boolean(id) && (SCHEMA_IDS as readonly string[]).includes(id as string)
}

/**
 * Registre des schémas : identifiant (champ `schema` d'un bloc) → composant.
 * Données lues dans content/schemas.json. Un identifiant inconnu ne rend rien.
 * `zoneSlug` : commune de la page, mise en valeur sur `carte-communes`.
 */
export function SchemaVisuel({ id, zoneSlug }: { id: string; zoneSlug?: string }) {
  if (!isSchemaId(id)) return null
  const data = getSchemas()
  switch (id) {
    case 'arbre-panne':
      return <ArbrePanne />
    case 'deroule-urgence':
      return <DerouleUrgence data={data['deroule-urgence']} />
    case 'entretien-obligation':
      return <EntretienObligation data={data['entretien-obligation']} />
    case 'tva-taux':
      return <TvaTaux data={data['tva-taux']} />
    case 'desembouage-etapes':
      return <DesembouageEtapes data={data['desembouage-etapes']} />
    case 'monoxyde':
      return <Monoxyde data={data.monoxyde} />
    case 'carte-communes':
      // La vraie carte du secteur, la même qu'à l'accueil (Rémy 01/12/2026 : « on veut une vraie
      // carte zone ») ; la commune de la page en braise.
      return (
        <SchemaFrame
          id="carte-communes"
          titre={data['carte-communes']?.titre}
          source={data['carte-communes']?.source}
          note={`Cercle pointillé : ${CARTE.km} km autour de ${siteConfig.city}, à vol d'oiseau. En vert : les ${CARTE.servies} communes de notre secteur.`}
        >
          <Vivant seuil={0.25} className="carte-secteur">
            <CarteSecteur actuelle={zoneSlug} />
          </Vivant>
        </SchemaFrame>
      )
  }
}

export default SchemaVisuel

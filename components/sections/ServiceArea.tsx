import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeader } from '@/components/ui/SectionHeader'
import Vivant from '@/components/ui/Vivant'
import { siteConfig } from '@/config/site.config'
import { CARTE, PAGES } from './carte-reims-data'
import { CarteSecteur } from './CarteSecteur'

/**
 * Zone d'intervention, avant-dernier bloc de l'accueil (#R46, #R60 ; refaite le 22/11/2026, Rémy :
 * « la zone est catastrophique, faut refaire »). La VRAIE carte : toutes les communes à 40 km de
 * Reims ou moins, en vert, sans aucune zone grise dans le cercle ; contours officiels
 * (geo.api.gouv.fr) dans deux images statiques (scripts/carte-reims.py) ; par-dessus, en code :
 * le rayon de 40 km, les noms (en gras les communes qui ont leur page, cliquables), le repère de
 * Reims et le point lumineux de l'atelier. Le vert s'étend depuis Reims à l'apparition ;
 * « réduire les animations » : carte entière, immobile.
 */
export function ServiceArea() {
  const { city } = siteConfig
  const liste = [...PAGES].sort((a, b) => a.nom.localeCompare(b.nom, 'fr'))

  return (
    <section id="zone" className="relative bg-craie-100 py-12 md:py-20 lg:py-28" aria-labelledby="zone-title">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <SectionHeader
          id="zone-title"
          eyebrow="Zone d'intervention"
          title={
            <>
              Toutes les communes à {CARTE.km}&nbsp;km{' '}
              <span className="titre-fonte italic">autour de {city}</span>
            </>
          }
        />

        <Vivant
          seuil={0.25}
          className="carte-secteur mx-auto mt-10 grid items-start gap-8 rounded-bloc border border-craie-200 bg-white p-4 shadow-pose sm:p-8 md:mt-12 lg:grid-cols-[1.45fr_1fr] lg:gap-12"
        >
          <CarteSecteur />

          {/* Communes alignées à gauche, en deux colonnes réglées par des filets (Rémy 22/11/2026 :
              « centrées, c'est mal aligné » ; la description retirée : « trop de texte »). */}
          <div className="w-full self-start border-t border-craie-200 pt-6 text-left lg:border-t-0 lg:pt-0">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-flamme-700">
              Les communes voisines de {city}
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-x-5 border-t border-craie-200 lg:gap-x-8">
              {liste.map((c) => (
                <li key={c.slug} className="border-b border-craie-200">
                  <Link
                    href={`/zones/${c.slug}`}
                    className="group flex items-start gap-2.5 py-3 text-[14px] font-medium leading-snug text-fonte-900 transition-colors hover:text-flamme-600 sm:text-[15px]"
                  >
                    <span className="mt-[0.3em] h-2.5 w-2.5 shrink-0 rounded-[2px] bg-[#9CCB8C] transition-colors group-hover:bg-flamme-600" aria-hidden="true" />
                    {c.nom}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/zones"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-flamme-600 hover:text-flamme-700"
            >
              Toutes les zones
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </Vivant>
      </div>
    </section>
  )
}

import { enParagraphes } from '@/lib/text'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getServices, getZone, getZones } from '@/lib/content'
import { buildMetadata, jsonLdScript, zoneJsonLd } from '@/lib/seo'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Faq } from '@/components/ui/Faq'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { ServiceBlock } from '@/components/ui/ServiceBlock'
import { Bloc1Interieur } from '@/components/sections/Bloc1Interieur'
import { CartesPrestations } from '@/components/sections/CartesPrestations'
import { FormulaireFin } from '@/components/sections/FormulaireFin'
import { BLOC1_ZONES } from '@/lib/bloc1-pages'
import { PrixBloc } from '@/components/ui/PrixBloc'
import { RepereLocal } from '@/components/ui/RepereLocal'

export const dynamicParams = false

export function generateStaticParams() {
  return getZones().map((z) => ({ slug: z.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const z = getZone(params.slug)
  if (!z) return {}
  return buildMetadata({
    title: z.metaTitle,
    description: z.metaDescription,
    path: `/zones/${z.slug}`,
  })
}

/** Comparaison de noms de communes insensible aux accents, à la casse et aux tirets. */
function cle(nom: string): string {
  return nom
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export default function ZonePage({ params }: { params: { slug: string } }) {
  const zone = getZone(params.slug)
  if (!zone) notFound()

  const zones = getZones()
  const bloc1 = BLOC1_ZONES[zone.slug]
  // Garde-fou : le H1 reste celui du contenu, mot pour mot (aucun H1 changé, #R68).
  if (!bloc1 || bloc1.titre.join(' ') !== zone.h1) {
    throw new Error(`Bloc 1 de ${zone.slug} : titre absent ou différent du H1 « ${zone.h1} »`)
  }
  // Communes proches : liens vers les pages DU SITE (nom ou slug → page).
  const voisines = zone.neighbours
    .map((n) => ({ nom: n, page: zones.find((z) => cle(z.name) === cle(n) || z.slug === cle(n)) }))
    .filter((v) => v.page?.slug !== zone.slug)

  // Maillage : les prestations les plus probables sur une commune résidentielle.
  const mainServices = getServices()
    .filter((s) =>
      [
        'urgence-depannage-chauffage-chaudiere',
        'depannage-chaudiere-gaz',
        'radiateur-froid-desembouage-purge',
        'ballon-eau-chaude-cumulus',
      ].includes(s.slug),
    )
    .slice(0, 4)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(zoneJsonLd(zone)) }}
      />

      <Bloc1Interieur page={{ ...bloc1, surtitre: `${zone.name} · ${zone.postalCode}` }} />

      <Breadcrumbs
        sousBloc1
        items={[
          { name: 'Accueil', path: '/' },
          { name: "Zones d'intervention", path: '/zones' },
          { name: zone.name, path: `/zones/${zone.slug}` },
        ]}
      />

      <CartesPrestations titre={`Nos prestations à ${zone.name}`} services={mainServices}>
        {enParagraphes(zone.intro).map((p) => (
          <p key={p.slice(0, 40)}>{p}</p>
        ))}
      </CartesPrestations>

      {/* Fond blanc : la FAQ (craie) qui suit change de fond, jamais deux craie collées. */}
      <article className="bg-white py-12 lg:py-24">
        <div className="mx-auto max-w-3xl px-6 lg:px-10">
          <RepereLocal fait={zone.fait} commune={zone.name} />

          {/* Visuel de corps : porté par les blocs de CHAQUE commune (image ou schéma),
              plus aucune image partagée entre communes (règle Rémy du 27/07/2026). */}
          <div className="texte-page space-y-10">
            {zone.blocks.map((b) => (
              <ServiceBlock key={b.heading} block={b} zoneSlug={zone.slug} />
            ))}
          </div>

          <PrixBloc ids={zone.prix} lieu={zone.name} />

          {voisines.length > 0 && (
            <AnimatedSection className="mt-14">
              {/* « à proximité » et non « limitrophes » : certaines communes de la
                  liste sont voisines sans partager une limite communale. */}
              <h2 className="text-center text-2xl lg:text-left">Autres communes desservies à proximité</h2>
              <ul className="mt-5 flex flex-wrap justify-center gap-2 lg:justify-start">
                {voisines.map(({ nom, page }) => (
                  <li key={nom}>
                    {page ? (
                      <Link
                        href={`/zones/${page.slug}`}
                        className="inline-flex rounded-[3px] border border-craie-300 bg-white px-4 py-2 text-sm text-craie-700 transition-colors hover:border-flamme-500 hover:text-flamme-700"
                      >
                        {page.name}
                      </Link>
                    ) : (
                      <span className="inline-flex rounded-[3px] border border-craie-200 bg-craie-100 px-4 py-2 text-sm text-craie-600">
                        {nom}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </AnimatedSection>
          )}
        </div>
      </article>

      <Faq items={zone.faq} eyebrow={zone.name} />

      <FormulaireFin
        titre={`Plus de chauffage à ${zone.name} ?`}
        texte={`Nous intervenons à ${zone.name} et dans les communes voisines. Donnez-nous le type d'appareil et le code affiché, nous vous annonçons le tarif et un créneau réaliste.`}
      />
    </>
  )
}

import { enParagraphes } from '@/lib/text'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getRelatedArticles, getService, getServices, getZones, resolveBlockImage, type ContentBlock } from '@/lib/content'
import { buildMetadata, jsonLdScript, serviceJsonLd } from '@/lib/seo'
import { siteConfig } from '@/config/site.config'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Faq } from '@/components/ui/Faq'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { ServiceIcon } from '@/components/ui/ServiceIcon'
import { ServiceQuickFacts } from '@/components/ui/ServiceQuickFacts'
import { ServiceBlock } from '@/components/ui/ServiceBlock'
import { PrixBloc } from '@/components/ui/PrixBloc'
import { Bloc1Interieur } from '@/components/sections/Bloc1Interieur'
import { FormulaireFin } from '@/components/sections/FormulaireFin'
import { BLOC1_SERVICES } from '@/lib/bloc1-pages'

/**
 * Corps des prestations (01/12/2026) : les blocs vont deux par deux, chaque paire sur son
 * propre fond (blanc et craie en alternance), pour qu'un visuel revienne au moins tous les deux blocs.
 * Mêmes blocs, même ordre, mêmes mots.
 */
function parPaires(blocs: ContentBlock[]): ContentBlock[][] {
  const paires: ContentBlock[][] = []
  for (let i = 0; i < blocs.length; i += 2) paires.push(blocs.slice(i, i + 2))
  return paires
}

const FOND = ['bg-white', 'bg-craie-50'] as const

// 100 % SSG : une page statique par prestation.
export const dynamicParams = false

export function generateStaticParams() {
  return getServices().map((s) => ({ slug: s.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = getService(params.slug)
  if (!s) return {}
  return buildMetadata({
    title: s.metaTitle,
    description: s.metaDescription,
    path: `/services/${s.slug}`,
    ogImage: s.image,
  })
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = getService(params.slug)
  if (!service) notFound()

  const related = getServices().filter((s) => service.relatedServices.includes(s.slug))
  const articles = getRelatedArticles(service.slug)
  const zones = getZones().slice(0, 6)
  const firstImageIndex = service.blocks.findIndex((b) => resolveBlockImage(b))
  const bloc1 = BLOC1_SERVICES[service.slug]
  // Garde-fou : le H1 reste celui du contenu, mot pour mot (aucun H1 changé, #R68).
  if (!bloc1 || bloc1.titre.join(' ') !== service.h1) {
    throw new Error(`Bloc 1 de ${service.slug} : titre absent ou différent du H1 « ${service.h1} »`)
  }
  const paires = parPaires(service.blocks)
  // Fonds comptés depuis la fin : la dernière section (prix, liens) est blanche, pour que la FAQ
  // (craie) qui la suit change de fond ; chaque section avant elle alterne (relecture du 01/12 :
  // deux craie collées faisaient 96 px de vide au téléphone).
  const fondAvantFin = (sectionsApres: number) => FOND[sectionsApres % 2]
  const fondFin = fondAvantFin(0)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(serviceJsonLd(service)) }}
      />

      <Bloc1Interieur page={{ ...bloc1, surtitre: `${service.navTitle} · ${siteConfig.city}` }} />

      <Breadcrumbs
        sousBloc1
        items={[
          { name: 'Accueil', path: '/' },
          { name: 'Prestations', path: '/#prestations' },
          { name: service.navTitle, path: `/services/${service.slug}` },
        ]}
      />

      {/* La réponse courte de la prestation, mot pour mot, et ses points clés. */}
      <section
        className={`${fondAvantFin(paires.length + 1)} py-12 lg:py-20`}
        aria-label={`${service.navTitle} : l'essentiel`}
      >
        <div className="mx-auto max-w-3xl px-6 lg:px-10">
          <div className="space-y-4 text-center text-lg leading-relaxed text-craie-700 lg:text-left">
            {enParagraphes(service.intro).map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
          <ServiceQuickFacts bullets={service.bullets} />
        </div>
      </section>

      {paires.map((paire, n) => (
        <div key={paire[0].heading} className={`${fondAvantFin(paires.length - n)} py-12 lg:py-20`}>
          <div className="texte-page mx-auto max-w-3xl space-y-10 px-6 lg:px-10 [&>*:first-child>h2]:mt-0">
            {paire.map((b) => (
              <ServiceBlock key={b.heading} block={b} eager={service.blocks.indexOf(b) === firstImageIndex} />
            ))}
          </div>
        </div>
      ))}

      <div className={`${fondFin} py-12 lg:py-20`}>
        <div className="mx-auto max-w-3xl px-6 lg:px-10 [&>*:first-child]:mt-0">
          <PrixBloc ids={service.prix} />

          {related.length > 0 && (
            <AnimatedSection className="mt-16">
              <h2 className="text-center text-2xl lg:text-left">Prestations liées</h2>
              <ul className={`mt-5 grid gap-3 sm:grid-cols-2 ${related.length === 2 ? '' : 'lg:grid-cols-3'}`}>
                {related.map((r, i) => (
                  <li
                    key={r.slug}
                    className={i === related.length - 1 && related.length % 2 ? 'sm:col-span-2 lg:col-span-1' : undefined}
                  >
                    <Link
                      href={`/services/${r.slug}`}
                      className="group flex h-full items-center gap-3 rounded-bloc border border-craie-200 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-flamme-400/40 hover:shadow-pose"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[3px] bg-flamme-600/10 text-flamme-600">
                        <ServiceIcon icon={r.icon} className="h-5 w-5" />
                      </span>
                      <span className="font-medium text-fonte-900 group-hover:text-flamme-700">
                        {r.navTitle}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </AnimatedSection>
          )}

          <AnimatedSection className="mt-14">
            <h2 className="text-center text-2xl lg:text-left">Cette prestation, près de chez vous</h2>
            <ul className="mt-5 flex flex-wrap justify-center gap-2 lg:justify-start">
              {zones.map((z) => (
                <li key={z.slug}>
                  <Link
                    href={`/zones/${z.slug}`}
                    className="inline-flex rounded-[3px] border border-craie-300 bg-white px-4 py-2 text-sm text-craie-700 transition-colors hover:border-flamme-500 hover:text-flamme-700"
                  >
                    {z.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/zones"
                  className="inline-flex rounded-[3px] border border-flamme-600 bg-flamme-600/5 px-4 py-2 text-sm font-medium text-flamme-700 transition-colors hover:bg-flamme-600/10"
                >
                  Toutes les communes
                </Link>
              </li>
            </ul>
          </AnimatedSection>

          {articles.length > 0 && (
            <AnimatedSection className="mt-14 rounded-bloc border border-craie-200 bg-white p-8 text-center lg:text-left">
              <h2 className="text-2xl">À lire aussi</h2>
              <ul className="mt-4 space-y-2">
                {articles.map((a) => (
                  <li key={a.slug}>
                    <Link
                      href={`/conseils/${a.slug}`}
                      className="font-medium text-flamme-600 underline underline-offset-2 hover:text-flamme-500"
                    >
                      {a.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </AnimatedSection>
          )}
        </div>
      </div>

      <Faq items={service.faq} eyebrow={service.navTitle} />

      <FormulaireFin
        titre={`${service.navTitle} à ${siteConfig.city} ?`}
        texte="Un appel vous donne un premier chiffrage sur le moment. Sinon, laissez la description en ligne : nous revenons vers vous."
      />
    </>
  )
}

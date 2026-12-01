import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import Picto from '@/components/ui/Picto'
import { CARTES } from '@/components/ui/pictos-chauffage'
import Vivant from '@/components/ui/Vivant'
import { PHOTOS } from '@/components/sections/Services'
import type { Service } from '@/lib/content'

/**
 * Cartes des prestations sous le bloc 1 des communes (01/12/2026, Rémy 30/11 : « les cartes des
 * prestations fixes comme l'accueil ») : mêmes photos et mêmes pictos dessinés que l'accueil,
 * deux par deux sur ordinateur, une à une au téléphone, jamais un carrousel. Le titre au-dessus ;
 * le texte d'introduction de la commune juste après les cartes, mot pour mot (kickoff Z7 : les
 * cartes, PUIS le texte de zone).
 */
export function CartesPrestations({
  titre,
  children,
  services,
}: {
  titre: string
  children?: ReactNode
  services: Service[]
}) {
  const cartes = services.filter((s) => CARTES[s.slug] && PHOTOS[s.slug])

  return (
    <section
      className="grain relative overflow-hidden bg-gradient-to-b from-fonte-950 via-fonte-900 to-fonte-950 py-12 lg:py-20"
      aria-labelledby="prestations-commune"
    >
      <div aria-hidden="true" className="trame absolute inset-0" />
      <div className="relative mx-auto max-w-5xl px-6 lg:px-10">
        <h2 id="prestations-commune" className="text-center text-3xl leading-snug text-craie-50 md:text-4xl">
          {titre}
        </h2>

        <Vivant as="ul" seuil={0.1} className="mt-10 grid gap-4 md:grid-cols-2">
          {cartes.map((service, idx) => {
            const photo = PHOTOS[service.slug]
            return (
              <li key={service.slug} className="apparait" style={{ ['--k' as string]: idx % 2 }}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group relative flex aspect-[16/10] h-full flex-col justify-end overflow-hidden rounded-bloc border border-fonte-700/60"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 768px) 480px, 92vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-fonte-950 via-fonte-950/55 to-fonte-950/0"
                  />
                  <div className="relative flex flex-col items-center gap-3 p-5 text-center md:flex-row md:items-end md:text-left">
                    <Picto
                      traits={CARTES[service.slug].traits}
                      rang={idx % 2}
                      epaisseur={1.4}
                      className="h-10 w-10 shrink-0 text-braise-300"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-center gap-2 md:justify-start">
                        <h3 className="text-xl leading-snug text-craie-50">{service.navTitle}</h3>
                        <ArrowUpRight
                          size={16}
                          aria-hidden="true"
                          className="shrink-0 text-braise-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-craie-200">{CARTES[service.slug].phrase}</p>
                    </div>
                  </div>
                </Link>
              </li>
            )
          })}
        </Vivant>

        {children && <div className="mx-auto mt-10 max-w-3xl space-y-4 text-center text-lg leading-relaxed text-craie-200">{children}</div>}
      </div>
    </section>
  )
}

export default CartesPrestations

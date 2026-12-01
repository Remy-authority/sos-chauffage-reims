import type { CSSProperties } from 'react'
import { getImageProps } from 'next/image'
import { LeadForm } from '@/components/ui/LeadForm'
import { NoteBloc1 } from '@/components/ui/Atelier'
import { GRILLE_ORDI, VOILE_ORDI, VOILE_TELEPHONE } from '@/components/sections/chaudiere-reglages'
import { PhotoNetteApresChargement } from '@/components/ui/PhotoNetteApresChargement'
import type { Bloc1Page } from '@/lib/bloc1-pages'

/**
 * Bloc 1 des pages intérieures (zones, prestations, Tarifs), mise à jour du 01/12/2026 (Rémy,
 * 30/11 : « le bloc 1 de l'accueil, avec le formulaire en haut ») : même pose que l'accueil, sans
 * la séquence animée.
 *
 * Téléphone et tablette : la photo verticale de LA prestation couvre tout le premier écran ;
 * sur-titre, titre, phrase, note Google et formulaire posés dessus, centrés entre l'en-tête et la
 * barre du bas (61 px, absente dès 768 px), #R70. Ordinateur : la photo paysage en plein cadre,
 * le texte centré à gauche, le formulaire opaque à droite. Aucun bouton vers le bas ni vers
 * /contact : le formulaire EST le bloc 1.
 *
 * Titre et phrase : deux lignes insécables, taille calculée sur la plus longue ligne en largeur
 * du bloc (cqi), jamais en vw : deux lignes au plus de 320 à 1 920 px.
 *
 * Photo nette (#R70) : jamais `sizes` en pleine largeur d'écran ; le téléphone demande 780 px
 * (densité 3 : la photo de 1 350 px), l'ordinateur 1 920 px (densité 2 : la photo de 3 200 px).
 * Au téléphone, une version légère d'abord (`telephoneLeger`), la nette dès la fin du chargement
 * (PhotoNetteApresChargement) : la vitesse mobile ne recule pas.
 */
const RIEN = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'

const TAILLES = {
  telephone: '(min-width: 768px) 1024px, 780px',
  /** Premier affichage au téléphone : environ 770 px en densité 1,75 (la variante 828). */
  telephoneLeger: '(min-width: 768px) 640px, 440px',
  ordi: '1920px',
}

/** Une seule photo téléchargée : la source de l'autre format d'écran est vide. */
function Photo({ page, format, style }: { page: Bloc1Page; format: 'telephone' | 'ordi'; style?: CSSProperties }) {
  const tel = format === 'telephone'
  const { props } = getImageProps({
    src: tel ? `${page.photo}-tel.webp` : `${page.photo}-ordi.webp`,
    alt: page.alt,
    fill: true,
    priority: true,
    sizes: tel ? TAILLES.telephoneLeger : TAILLES.ordi,
    quality: tel ? 60 : 70,
  })
  return (
    <picture>
      <source media={tel ? '(min-width: 1024px)' : '(max-width: 1023px)'} srcSet={RIEN} />
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      <img
        {...props}
        className="object-cover"
        style={{ ...props.style, ...style }}
        data-tailles-nettes={tel ? TAILLES.telephone : undefined}
      />
    </picture>
  )
}

/** Taille d'une ligne insécable : la plus longue ligne tient dans la largeur du bloc. */
function taille(lignes: readonly string[], parCaractere: number, plafond: string) {
  const plusLongue = Math.max(...lignes.map((l) => l.length))
  return `min(${(100 / (plusLongue * parCaractere)).toFixed(2)}cqi, ${plafond})`
}

/** Met en couleur braise la fin de la seconde ligne du titre (la commune, « à Reims »). */
function LigneTitre({ texte, accent }: { texte: string; accent?: string }) {
  const i = accent ? texte.lastIndexOf(accent) : -1
  if (!accent || i < 0) return <span className="block">{texte}</span>
  return (
    <span className="block">
      {texte.slice(0, i)}
      <span className="text-braise-300">{accent}</span>
      {texte.slice(i + accent.length)}
    </span>
  )
}

export function Bloc1Interieur({ page }: { page: Bloc1Page }) {
  const titre: CSSProperties = {
    ['--t' as string]: taille(page.titre, 0.56, '2.75rem'),
    ['--tl' as string]: taille(page.titre, 0.54, '3.6rem'),
  }
  const phrase: CSSProperties = {
    ['--p' as string]: taille(page.phrase, 0.52, '16px'),
    ['--pl' as string]: taille(page.phrase, 0.5, '1.2rem'),
  }

  return (
    <>
      <div aria-hidden="true" className="h-[72px] bg-fonte-950" />
      <section
        className="relative isolate overflow-hidden bg-fonte-950 lg:flex lg:min-h-[max(calc(100svh-72px),640px)] lg:items-center lg:py-14"
        aria-labelledby="titre-bloc1"
      >
        <div className="pointer-events-none absolute inset-0 -z-10 hidden overflow-hidden lg:block" aria-hidden="true">
          <Photo page={page} format="ordi" style={{ objectPosition: `${page.cadrageOrdi ?? 50}% 50%` }} />
          <div className={`absolute inset-0 ${VOILE_ORDI}`} />
        </div>

        <div className={`relative ${GRILLE_ORDI}`}>
          <div className="relative isolate flex min-h-[max(calc(100svh-72px),540px)] flex-col justify-center pb-[calc(61px+1.5rem)] pt-6 md:pb-6 lg:col-start-1 lg:min-h-0 lg:p-0">
            <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden lg:hidden" aria-hidden="true">
              <Photo page={page} format="telephone" />
              <div className="absolute inset-0" style={{ backgroundImage: VOILE_TELEPHONE }} />
            </div>

            <div className="px-6 lg:px-0">
              <div className="mx-auto flex w-full max-w-2xl flex-col items-center text-center [container-type:inline-size] lg:mx-0 lg:max-w-none lg:items-start lg:text-left">
                <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-braise-300 [text-shadow:0_1px_8px_rgb(0_0_0_/_0.5)] sm:text-xs sm:tracking-[0.18em]">
                  <span className="hidden h-px w-8 shrink-0 bg-braise-300/70 lg:block" aria-hidden="true" />
                  {page.surtitre}
                </p>

                <h1
                  id="titre-bloc1"
                  style={titre}
                  className="mt-4 whitespace-nowrap text-[length:var(--t)] font-semibold leading-[1.08] text-white [text-shadow:0_1px_12px_rgb(0_0_0_/_0.4)] lg:mt-5 lg:text-[length:var(--tl)]"
                >
                  <span className="block">{page.titre[0]}</span>{' '}
                  <LigneTitre texte={page.titre[1]} accent={page.accent} />
                </h1>

                <p
                  style={phrase}
                  className="mt-3 text-[length:var(--p)] leading-relaxed text-white/90 [text-shadow:0_1px_3px_rgb(0_0_0_/_0.5),0_0_16px_rgb(0_0_0_/_0.4)] lg:mt-6 lg:text-[length:var(--pl)]"
                >
                  <span className="block whitespace-nowrap">{page.phrase[0]}</span>{' '}
                  <span className="block whitespace-nowrap">{page.phrase[1]}</span>
                </p>

                <NoteBloc1 className="mt-3 lg:mt-4" />

                {/* Téléphone et tablette : LE formulaire, sous le titre, dans la photo. */}
                <div className="mt-5 w-full max-w-md lg:hidden">
                  <LeadForm variante="compact" ecran1 />
                </div>
              </div>
            </div>
          </div>

          <div className="hidden lg:col-start-3 lg:flex lg:flex-col lg:justify-center">
            <div className="w-full">
              <LeadForm variante="compact" />
            </div>
          </div>
        </div>
      </section>
      <PhotoNetteApresChargement />
    </>
  )
}

export default Bloc1Interieur

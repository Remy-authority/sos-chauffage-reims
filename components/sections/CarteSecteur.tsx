import Link from 'next/link'
import { atelier, texteAdresse } from '@/components/ui/Atelier'
import { siteConfig } from '@/config/site.config'
import { CARTE, NOMS, PAGES } from './carte-reims-data'

/**
 * La carte du secteur (#R60) : toutes les communes à 40 km de Reims ou moins, en vert, contours
 * officiels (scripts/carte-reims.py). Une seule carte sur le site (#L306) : l'accueil (ServiceArea)
 * et les pages de communes (schéma `carte-communes`, Rémy 01/12/2026 : « on veut une vraie carte »)
 * montrent la même. `actuelle` : la commune de la page, en braise. À poser dans un parent
 * `.carte-secteur` (Vivant) pour que le vert s'étende depuis Reims à l'apparition.
 */
export function CarteSecteur({ actuelle, className = '' }: { actuelle?: string; className?: string }) {
  const { city } = siteConfig
  const { w, h, cx, cy, rayon, cadre, reims, atelier: at } = CARTE
  const angle = -Math.PI / 4
  const noms = [
    ...NOMS.map((n) => ({ ...n, gras: false })),
    ...PAGES.filter((p) => p.etiquette).map((p) => ({ nom: p.nom, etiquette: p.etiquette!, gras: true })),
  ]

  return (
    <figure className={`m-0 ${className}`}>
      <div
          className="relative aspect-square"
          style={{ ['--cx' as string]: `${(cx / w) * 100}%`, ['--cy' as string]: `${(cy / h) * 100}%` }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/carte/secteur-gris.svg" alt="" width={w} height={h} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/carte/secteur-vert.svg" alt="" width={w} height={h} loading="lazy" decoding="async" className="carte-vert absolute inset-0 h-full w-full" />
          <svg viewBox={`0 0 ${w} ${h}`} className="absolute inset-0 h-full w-full" role="group" aria-labelledby="carte-legende">
            <title id="carte-legende">
              {`Carte de ${city} et des ${CARTE.servies} communes où nous intervenons, en vert, dans un rayon de ${CARTE.km} km`}
            </title>
            {PAGES.map((p) => (
              <Link key={p.slug} href={`/zones/${p.slug}`} aria-label={`Chauffagiste à ${p.nom}`} className="group">
                <path
                  d={p.d}
                  className={p.slug === actuelle ? 'fill-braise-500/45 stroke-braise-600' : 'fill-transparent stroke-flamme-700/50 transition-[fill] duration-200 group-hover:fill-flamme-500/30 group-focus-visible:fill-flamme-500/30'}
                  strokeWidth={p.slug === actuelle ? 3 : 1.6}
                />
              </Link>
            ))}
            <g aria-hidden="true" pointerEvents="none">
              <circle cx={cx} cy={cy} r={rayon} fill="none" className="carte-rayon stroke-flamme-700" strokeWidth="2.6" strokeDasharray="11 9" />
              <circle cx={cx} cy={cy} r={cadre - 1.5} fill="none" stroke="#D9D4CC" strokeWidth="3" />
              <text
                x={cx + rayon * Math.cos(angle)}
                y={cy + rayon * Math.sin(angle)}
                className="carte-rayon fill-flamme-700"
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="28"
                fontWeight="700"
                stroke="#fff"
                strokeWidth="8"
                strokeLinejoin="round"
                paintOrder="stroke"
              >
                {CARTE.km} km
              </text>
            </g>
            <g aria-hidden="true" pointerEvents="none" stroke="rgb(255 255 255 / .9)" strokeLinejoin="round" paintOrder="stroke">
              {noms.map(({ nom, etiquette: e, gras }) => (
                <text
                  key={nom}
                  x={e.x}
                  y={e.y}
                  fontSize={e.taille}
                  strokeWidth={e.taille * 0.26}
                  fontWeight={gras ? 700 : 500}
                  fill={gras ? '#0F1A12' : '#3A423D'}
                  textAnchor="middle"
                  dominantBaseline="middle"
                >
                  {e.lignes.length === 2 ? (
                    <>
                      <tspan x={e.x} dy="-0.56em">{e.lignes[0]}</tspan>
                      <tspan x={e.x} dy="1.12em">{e.lignes[1]}</tspan>
                    </>
                  ) : (
                    e.lignes[0]
                  )}
                </text>
              ))}
              {/* Reims : le repère du centre et son nom. */}
              <circle cx={reims.x} cy={reims.y} r="9" fill="#fff" className="stroke-flamme-700" strokeWidth="5" />
              <circle cx={reims.x} cy={reims.y} r="9" fill="none" className="carte-onde stroke-flamme-700" strokeWidth="3" />
              <text x={reims.x} y={reims.y - 30} fontSize="42" fontWeight="800" strokeWidth="9" fill="#0F1A12" textAnchor="middle" dominantBaseline="middle">
                {city}
              </text>
              {/* L'atelier : un point lumineux braise, sans nom (la légende le dit). */}
              {atelier && at && (
                <>
                  <circle cx={at.x} cy={at.y} r="15" className="atelier-halo fill-braise-400" stroke="none" />
                  <circle cx={at.x} cy={at.y} r="7.5" className="fill-braise-500" stroke="#fff" strokeWidth="3" />
                </>
              )}
            </g>
          </svg>
        </div>
      <figcaption className="mt-3 flex flex-col items-center gap-1.5 text-balance text-center text-[13px] text-craie-600 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-5">
        <span className="inline-flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-[2px] border border-flamme-700/40 bg-[#C4DFB9]" aria-hidden="true" />
          En vert, les communes où nous venons
        </span>
        {atelier && (
          <span className="inline-flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-full border-2 border-white bg-braise-500 shadow-[0_0_0_3px_rgb(var(--teinte-braise-400)/0.4)]" aria-hidden="true" />
            {atelier.libelle}, {texteAdresse()}
          </span>
        )}
      </figcaption>
    </figure>
  )
}

export default CarteSecteur

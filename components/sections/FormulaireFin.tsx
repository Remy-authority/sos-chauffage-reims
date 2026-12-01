import { LeadForm } from '@/components/ui/LeadForm'

/**
 * Formulaire de fin des pages de communes et de prestations (01/12/2026) : LE formulaire du
 * site, tel quel, à la place du bandeau d'appel dont il reprend le titre et le texte mot pour mot.
 * Un seul en bas de page : avec celui du bloc 1, deux formulaires visibles, jamais trois.
 */
// Espace insécable avant « : ; ! ? », comme le reste du contenu : jamais un « ? » seul en bout de ligne.
const insecable = (v: string) => v.replace(/ ([:;!?])/g, '\u00a0$1')

export function FormulaireFin({ titre, texte }: { titre: string; texte: string }) {
  return (
    <section id="devis" className="bg-white py-12 lg:py-24" aria-labelledby="devis-titre">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
        <div className="text-center lg:col-span-5 lg:text-left">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-braise-600">Votre demande</p>
          <h2 id="devis-titre" className="mt-4 text-3xl leading-snug md:text-4xl">
            {insecable(titre)}
          </h2>
          <p className="mt-4 leading-relaxed text-craie-600">{insecable(texte)}</p>
        </div>
        <div className="lg:col-span-7">
          <div id="formulaire" className="scroll-mt-28">
            <LeadForm />
          </div>
        </div>
      </div>
    </section>
  )
}

export default FormulaireFin

'use client'

import { useEffect } from 'react'

/**
 * Bloc 1 des pages intérieures (01/12/2026) : au téléphone, la photo part en version légère (vitesse
 * mobile : la version nette faisait perdre jusqu'à 6 points et 0,5 s d'affichage), puis passe à la
 * version nette dès la fin du chargement de la page. Le navigateur garde la photo affichée jusqu'à
 * ce que la nette soit prête : aucun clignement. Méthode reprise de forage-puits-gironde.fr.
 */
export function PhotoNetteApresChargement() {
  useEffect(() => {
    const passer = () =>
      document.querySelectorAll<HTMLImageElement>('img[data-tailles-nettes]').forEach((img) => {
        img.sizes = img.dataset.taillesNettes ?? img.sizes
      })
    if (document.readyState === 'complete') {
      passer()
      return
    }
    window.addEventListener('load', passer, { once: true })
    return () => window.removeEventListener('load', passer)
  }, [])
  return null
}

export default PhotoNetteApresChargement

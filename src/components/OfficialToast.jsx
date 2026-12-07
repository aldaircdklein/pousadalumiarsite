import { useEffect, useState } from 'react'
import { ToastAnchor, ToastCard, ToastClose, ToastCrests, ToastText } from './OfficialToast.styles.js'

/**
 * Toast de boas-vindas exibido apenas na Home.
 * Reforça que este é o site oficial da Pousada Lumiar em Lumiar,
 * Nova Friburgo (RJ), com os brasões oficiais do município e do estado.
 */
export default function OfficialToast() {
  const [visible, setVisible] = useState(false)
  const [closing, setClosing] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  // Acompanha o estado do menu lateral (classe is-locked no body)
  useEffect(() => {
    const sync = () => setMenuOpen(document.body.classList.contains('is-locked'))
    sync()
    const observer = new MutationObserver(sync)
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    // Entra depois do primeiro paint e sai sozinho após alguns segundos.
    const enter = setTimeout(() => setVisible(true), 600)
    return () => clearTimeout(enter)
  }, [])

  useEffect(() => {
    if (!visible) return undefined
    const leave = setTimeout(() => dismiss(), 9000)
    return () => clearTimeout(leave)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible])

  function dismiss() {
    setClosing(true)
    setTimeout(() => setVisible(false), 320)
  }

  if (!visible) return null

  return (
    <ToastAnchor $closing={closing} $hidden={menuOpen} role="status" aria-live="polite">
      <ToastCard aria-label="Site oficial da Pousada Lumiar">
        <ToastCrests>
          <img
            src="/assets/BDNF.webp"
            alt="Brasão do município de Nova Friburgo"
            width="32"
            height="40"
            loading="lazy"
            decoding="async"
          />
          <img
            src="/assets/BDRJ.webp"
            alt="Brasão do estado do Rio de Janeiro"
            width="32"
            height="40"
            loading="lazy"
            decoding="async"
          />
        </ToastCrests>
        <ToastText>
          <strong>Site oficial</strong>
          <span>
            Pousada Lumiar — Lumiar, Nova Friburgo · Rio de Janeiro / RJ
          </span>
        </ToastText>
        <ToastClose type="button" onClick={dismiss} aria-label="Fechar aviso">
          <span aria-hidden="true">×</span>
        </ToastClose>
      </ToastCard>
    </ToastAnchor>
  )
}

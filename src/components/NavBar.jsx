import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { navigation, site } from '../data/site.js'
import { IconArrowRight, IconClose, IconPhone, IconWhatsApp } from './icons.jsx'
import {
  Actions,
  Bar,
  Brand,
  Burger,
  DesktopCta,
  DesktopLink,
  Drawer,
  DrawerClose,
  DrawerHead,
  DrawerItem,
  DrawerList,
  Inner,
  Links,
  MobileAddress,
  MobileCall,
  MobileFoot,
  MobileWhats,
  PhoneLink,
  Scrim
} from './NavBar.styles.js'

const isActivePage = (item, pathname) => {
  if (item.page === 'index') return pathname === '/'
  if (item.page === 'landing') return pathname === '/landing.html'
  return pathname.startsWith(item.to)
}

const FOCUSABLE = 'a[href], button:not([disabled])'

export default function NavBar() {
  const [open, setOpen] = useState(false)
  const [elevated, setElevated] = useState(false)
  const { pathname } = useLocation()
  const drawerRef = useRef(null)
  const closeRef = useRef(null)
  const burgerRef = useRef(null)
  const touchStartX = useRef(null)

  useEffect(() => {
    const onScroll = () => setElevated(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // Trava o scroll do body, fecha no Esc e mantém o foco dentro da aba lateral.
  useEffect(() => {
    if (!open) return undefined

    const previouslyFocused = document.activeElement
    document.body.classList.add('is-locked')
    closeRef.current?.focus()

    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        return
      }
      if (e.key !== 'Tab' || !drawerRef.current) return

      const items = Array.from(drawerRef.current.querySelectorAll(FOCUSABLE))
      if (!items.length) return

      const first = items[0]
      const last = items[items.length - 1]

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.classList.remove('is-locked')
      if (previouslyFocused instanceof HTMLElement && previouslyFocused !== document.body) {
        previouslyFocused.focus()
      } else {
        burgerRef.current?.focus()
      }
    }
  }, [open])

  const close = () => setOpen(false)

  // Swipe para a direita fecha a aba (padrão de drawer).
  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
  }
  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return
    const delta = e.changedTouches[0].clientX - touchStartX.current
    if (delta > 60) close()
    touchStartX.current = null
  }

  return (
    <>
      <Bar $elevated={elevated}>
        <Inner>
          <Brand to="/" aria-label="Pousada Lumiar — página inicial">
            <img src="/assets/logopousada.webp" alt="Logo da Pousada Lumiar" width="40" height="40" />
            <div>
              <strong>Pousada Lumiar</strong>
              <span>Lumiar · Nova Friburgo</span>
            </div>
          </Brand>

          <Links aria-label="Navegação principal">
            {navigation
              .filter((item) => !item.highlight)
              .map((item) => (
                <DesktopLink
                  key={item.page}
                  to={item.to}
                  className={isActivePage(item, pathname) ? 'active' : ''}
                >
                  {item.label}
                </DesktopLink>
              ))}
          </Links>

          <Actions>
            <PhoneLink href={`tel:+${site.phoneDigits}`} aria-label={`Ligar para ${site.phone}`}>
              <IconPhone size={16} />
              {site.phone}
            </PhoneLink>
            <DesktopCta to="/landing.html">Reservar</DesktopCta>
            <Burger
              ref={burgerRef}
              $open={open}
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            >
              <span />
              <span />
              <span />
            </Burger>
          </Actions>
        </Inner>
      </Bar>

      <Scrim $open={open} onClick={close} aria-hidden="true" />

      <Drawer
        id="menu-mobile"
        ref={drawerRef}
        $open={open}
        role="dialog"
        aria-modal="true"
        aria-label="Menu de navegação"
        aria-hidden={!open}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <DrawerHead>
          <div>
            <strong>Pousada Lumiar</strong>
            <span>Menu</span>
          </div>
          <DrawerClose ref={closeRef} type="button" onClick={close} aria-label="Fechar menu">
            <IconClose size={18} />
          </DrawerClose>
        </DrawerHead>

        <DrawerList>
          {navigation.map((item) => (
            <DrawerItem key={item.page}>
              <NavLink
                to={item.to}
                className={isActivePage(item, pathname) ? 'active' : ''}
                onClick={close}
                tabIndex={open ? 0 : -1}
                aria-current={isActivePage(item, pathname) ? 'page' : undefined}
              >
                {item.label}
                <IconArrowRight size={16} />
              </NavLink>
            </DrawerItem>
          ))}
        </DrawerList>

        <MobileFoot>
          <MobileWhats
            href={site.whatsappMessage}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={open ? 0 : -1}
            onClick={close}
          >
            <IconWhatsApp size={18} />
            Reservar pelo WhatsApp
          </MobileWhats>
          <MobileCall href={`tel:+${site.phoneDigits}`} tabIndex={open ? 0 : -1}>
            <IconPhone size={16} />
            {site.phone}
          </MobileCall>
        </MobileFoot>

        <MobileAddress>{site.address.full}</MobileAddress>
      </Drawer>
    </>
  )
}

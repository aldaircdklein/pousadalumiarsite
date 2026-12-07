import { site } from '../data/site.js'
import { Button, ButtonAnchor } from './Button.jsx'
import { IconWhatsApp } from './icons.jsx'
import {
  Eyebrow,
  HeroActions,
  HeroBackdrop,
  HeroBg,
  HeroContent,
  HeroContentWrap,
  HeroLead,
  HeroLogo,
  HeroMeta,
  HeroScrim,
  HeroSection,
  HeroTitle
} from './Hero.styles.js'

/**
 * Hero da página.
 * `variant="home"` usa `background.webp` com a logo por cima + frase de impacto.
 * `variant="page"` usa `banner.webp` com o título da página.
 */
export default function Hero({
  variant = 'page',
  eyebrow,
  title,
  lead,
  image,
  showLogo = false,
  showCta = false,
  meta = [],
  children
}) {
  const src = image || (variant === 'home' ? '/assets/background.webp' : '/assets/banner.webp')

  return (
    <HeroSection $variant={variant}>
      <HeroBackdrop>
        <HeroBg $variant={variant} style={{ backgroundImage: `url("${src}")` }} />
        <HeroScrim $variant={variant} />
      </HeroBackdrop>

      <HeroContentWrap>
        <HeroContent>
          {showLogo && (
            <HeroLogo
              src="/assets/logopousada.webp"
              alt="Logotipo Pousada Lumiar"
              width="260"
              height="260"
              fetchPriority="high"
            />
          )}

          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}

          <HeroTitle $variant={variant}>{title}</HeroTitle>

          {lead && <HeroLead>{lead}</HeroLead>}

          {showCta && (
            <HeroActions>
              <ButtonAnchor href={site.whatsappMessage} target="_blank" rel="noopener noreferrer">
                <IconWhatsApp size={17} />
                Reservar pelo WhatsApp
              </ButtonAnchor>
              <Button to="/reserva.html" $variant="ghost">
                Ver informações
              </Button>
            </HeroActions>
          )}

          {children}

          {meta.length > 0 && (
            <HeroMeta>
              {meta.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </HeroMeta>
          )}
        </HeroContent>
      </HeroContentWrap>
    </HeroSection>
  )
}

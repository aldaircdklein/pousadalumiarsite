import { Link } from 'react-router-dom'
import { navigation, site } from '../data/site.js'
import { IconFacebook, IconInstagram, IconPhone, IconPin, IconWhatsApp } from './icons.jsx'
import { Bottom, BrandRow, Column, Foot, FootLinks, Inner, Socials } from './Footer.styles.js'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <Foot role="contentinfo">
      <Inner>
        <Column>
          <BrandRow>
            <img src="/assets/logopousada.webp" alt="Logo da Pousada Lumiar" width="54" height="54" loading="lazy" />
            <div>
              <strong>Pousada Lumiar</strong>
              <span>Lumiar · Nova Friburgo · RJ</span>
            </div>
          </BrandRow>
          <p>
            Hospedagem aconchegante no centro de Lumiar, com café da manhã, wi-fi, TV a cabo,
            ar-condicionado em alguns quartos e estacionamento próprio — a poucos minutos das
            cachoeiras da Mata Atlântica.
          </p>
          <Socials>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram da Pousada Lumiar">
              <IconInstagram size={18} />
            </a>
            <a href={site.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook da Pousada Lumiar">
              <IconFacebook size={18} />
            </a>
            <a href={site.whatsappMessage} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp da Pousada Lumiar">
              <IconWhatsApp size={18} />
            </a>
          </Socials>
        </Column>

        <Column>
          <h2>Navegação</h2>
          <FootLinks>
            {navigation.map((item) => (
              <li key={item.page}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
          </FootLinks>
        </Column>

        <Column>
          <h2>Contato</h2>
          <address>
            <p>
              <IconPin size={15} />{' '}
              <span>
                {site.address.street}
                <br />
                {site.address.district} — {site.address.city}/{site.address.state}
              </span>
            </p>
            <p>
              <a href={`tel:+${site.phoneDigits}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <IconPhone size={15} />
                {site.phone}
              </a>
            </p>
            <p>
              <a href={site.whatsappMessage} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <IconWhatsApp size={15} />
                Reserve pelo WhatsApp
              </a>
            </p>
            <p>
              Check-in e check-out: <strong style={{ color: 'rgba(247,244,237,.85)' }}>12h</strong>
            </p>
          </address>
        </Column>
      </Inner>

      <Bottom>
        <p style={{ margin: 0 }}>
          © {year} Pousada Lumiar — Lumiar, Nova Friburgo/RJ. Todos os direitos reservados.
        </p>
        <p style={{ margin: 0 }}>Ainertec — Tecnologia &amp; Inovação</p>
      </Bottom>
    </Foot>
  )
}

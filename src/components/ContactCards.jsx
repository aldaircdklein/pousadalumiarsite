import { site } from '../data/site.js'
import { IconFacebook, IconInstagram, IconWhatsApp } from './icons.jsx'
import { CardLink, Grid, IconWrap, SectionTitle } from './ContactCards.styles.js'

const channels = [
  {
    key: 'whatsapp',
    href: site.whatsappMessage,
    label: 'WhatsApp',
    detail: site.phone,
    Icon: IconWhatsApp
  },
  {
    key: 'instagram',
    href: site.instagram,
    label: 'Instagram',
    detail: '@pousadalumiar_',
    Icon: IconInstagram
  },
  {
    key: 'facebook',
    href: site.facebook,
    label: 'Facebook',
    detail: 'Pousada Lumiar',
    Icon: IconFacebook
  }
]

/** Cards de contato/redes sociais usados no fim de cada página. */
export default function ContactCards({ title = 'Fale conosco', tone = 'light' }) {
  return (
    <div>
      <SectionTitle style={tone === 'dark' ? { color: '#f7f4ed' } : undefined}>{title}</SectionTitle>
      <Grid>
        {channels.map(({ key, href, label, detail, Icon }) => (
          <CardLink key={key} href={href} target="_blank" rel="noopener noreferrer">
            <IconWrap $brand={key}>
              <Icon size={22} />
            </IconWrap>
            <span>
              <strong>{label}</strong>
              <small>{detail}</small>
            </span>
          </CardLink>
        ))}
      </Grid>
    </div>
  )
}

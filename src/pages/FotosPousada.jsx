import Hero from '../components/Hero.jsx'
import PhotoGallery from '../components/PhotoGallery.jsx'
import ContactCards from '../components/ContactCards.jsx'
import { ButtonAnchor } from '../components/Button.jsx'
import { pousadaPhotos } from '../data/galleries.js'
import { site } from '../data/site.js'
import useSeo, { breadcrumbJsonLd, lodgingJsonLd } from '../hooks/useSeo.js'
import { Container, Section, SectionHead, SectionKicker, SectionText, SectionTitle } from '../components/Layout.styles.js'
import { IconWhatsApp } from '../components/icons.jsx'
import { CenterActions } from './Page.styles.js'

export default function FotosPousada() {
  useSeo({
    title: 'Pousada Lumiar | Fotos da Pousada',
    description:
      'Galeria de fotos da Pousada Lumiar: quartos, áreas comuns, café da manhã e detalhes da hospedagem no centro de Lumiar, Nova Friburgo (RJ).',
    path: '/fotospousada.html',
    image: '/assets/banner.webp',
    jsonLd: [lodgingJsonLd, breadcrumbJsonLd([
      { name: 'Início', path: '/' },
      { name: 'Fotos da Pousada', path: '/fotospousada.html' }
    ])]
  })

  return (
    <>
      <Hero
        variant="page"
        eyebrow="Galeria"
        title="Fotos da Pousada Lumiar"
        lead="Ambientes acolhedores, quartos tranquilos e cada detalhe pensado para o seu descanso na serra."
        meta={['Quartos', 'Áreas comuns', 'Café da manhã']}
      />

      <Section>
        <Container>
          <SectionHead>
            <SectionKicker>Conheça de perto</SectionKicker>
            <SectionTitle>Nossa hospedagem em imagens</SectionTitle>
            <SectionText>
              Toque em qualquer foto para ampliar. Todas as imagens são da Pousada Lumiar, no centro
              de Lumiar, Nova Friburgo (RJ).
            </SectionText>
          </SectionHead>

          <PhotoGallery photos={pousadaPhotos} label="Galeria de fotos da Pousada Lumiar" />

          <CenterActions>
            <ButtonAnchor href={site.whatsappMessage} target="_blank" rel="noopener noreferrer">
              <IconWhatsApp size={17} /> Reserve pelo WhatsApp
            </ButtonAnchor>
          </CenterActions>
        </Container>
      </Section>

      <Section $tone="sand" $compact>
        <Container>
          <ContactCards title="Fale conosco" />
        </Container>
      </Section>
    </>
  )
}

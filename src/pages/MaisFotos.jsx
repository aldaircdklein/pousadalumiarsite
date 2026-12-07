import Hero from '../components/Hero.jsx'
import PhotoGallery from '../components/PhotoGallery.jsx'
import ContactCards from '../components/ContactCards.jsx'
import { ButtonAnchor } from '../components/Button.jsx'
import { maisFotosPhotos } from '../data/galleries.js'
import { site } from '../data/site.js'
import useSeo, { breadcrumbJsonLd, lodgingJsonLd } from '../hooks/useSeo.js'
import { Container, Section, SectionHead, SectionKicker, SectionText, SectionTitle } from '../components/Layout.styles.js'
import { IconWhatsApp } from '../components/icons.jsx'
import { CenterActions } from './Page.styles.js'

export default function MaisFotos() {
  useSeo({
    title: 'Pousada Lumiar | Mais Fotos da Hospedagem',
    description:
      'Mais fotos da Pousada Lumiar: ambientes, acomodações e detalhes que fazem da nossa hospedagem no centro de Lumiar uma estadia acolhedora.',
    path: '/maisfotos.html',
    image: '/assets/banner.webp',
    jsonLd: [lodgingJsonLd, breadcrumbJsonLd([
      { name: 'Início', path: '/' },
      { name: 'Mais Fotos', path: '/maisfotos.html' }
    ])]
  })

  return (
    <>
      <Hero
        variant="page"
        eyebrow="Galeria completa"
        title="Mais Fotos da Pousada"
        lead="Um olhar mais próximo sobre os detalhes que tornam a sua estadia em Lumiar inesquecível."
        meta={['Acomodações', 'Detalhes', 'Ambientes']}
      />

      <Section>
        <Container>
          <SectionHead>
            <SectionKicker>Continue explorando</SectionKicker>
            <SectionTitle>Detalhes que acolhem</SectionTitle>
            <SectionText>
              Toque em qualquer imagem para visualizar em tela cheia e navegar entre as fotos.
            </SectionText>
          </SectionHead>

          <PhotoGallery photos={maisFotosPhotos} label="Mais fotos da Pousada Lumiar" />

          <CenterActions>
            <ButtonAnchor href={site.whatsappMessage} target="_blank" rel="noopener noreferrer">
              <IconWhatsApp size={17} /> Consultar disponibilidade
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

import Hero from '../components/Hero.jsx'
import PhotoGallery from '../components/PhotoGallery.jsx'
import ContactCards from '../components/ContactCards.jsx'
import { ButtonAnchor } from '../components/Button.jsx'
import { lumiarPhotos } from '../data/galleries.js'
import { site } from '../data/site.js'
import useSeo, { breadcrumbJsonLd, lodgingJsonLd } from '../hooks/useSeo.js'
import { Container, Section, SectionHead, SectionKicker, SectionText, SectionTitle } from '../components/Layout.styles.js'
import { IconWhatsApp } from '../components/icons.jsx'
import { CenterActions } from './Page.styles.js'

export default function FotosLumiar() {
  useSeo({
    title: 'Pousada Lumiar | Fotos de Lumiar – Cachoeiras e Mata Atlântica',
    description:
      'Fotos de Lumiar, Nova Friburgo (RJ): cachoeiras, rios de água cristalina, Mata Atlântica e o charme do vilarejo a 2 horas do Rio de Janeiro.',
    path: '/fotoslumiar.html',
    image: '/assets/banner.webp',
    jsonLd: [lodgingJsonLd, breadcrumbJsonLd([
      { name: 'Início', path: '/' },
      { name: 'Fotos de Lumiar', path: '/fotoslumiar.html' }
    ])]
  })

  return (
    <>
      <Hero
        variant="page"
        eyebrow="Destino"
        title="Fotos de Lumiar"
        lead="Cachoeiras de água cristalina, trilhas na Mata Atlântica e o charme tranquilo do vilarejo serrano."
        meta={['Cachoeiras', 'Mata Atlântica', '2h do Rio']}
      />

      <Section>
        <Container>
          <SectionHead>
            <SectionKicker>Descubra a região</SectionKicker>
            <SectionTitle>Lumiar, o refúgio da serra</SectionTitle>
            <SectionText>
              A nossa Mata Atlântica abriga uma das maiores biodiversidades do planeta. Lumiar fica a
              apenas 2 horas do Rio de Janeiro e pouco mais de 1 hora da Região dos Lagos.
            </SectionText>
          </SectionHead>

          <PhotoGallery photos={lumiarPhotos} label="Galeria de fotos de Lumiar, Nova Friburgo" />

          <CenterActions>
            <ButtonAnchor href={site.whatsappMessage} target="_blank" rel="noopener noreferrer">
              <IconWhatsApp size={17} /> Planejar minha estadia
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

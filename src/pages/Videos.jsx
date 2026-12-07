import Hero from '../components/Hero.jsx'
import ContactCards from '../components/ContactCards.jsx'
import { ButtonAnchor } from '../components/Button.jsx'
import { site } from '../data/site.js'
import useSeo, { breadcrumbJsonLd, lodgingJsonLd } from '../hooks/useSeo.js'
import { Container, Section, SectionHead, SectionKicker, SectionText, SectionTitle } from '../components/Layout.styles.js'
import { Frame } from '../components/Media.styles.js'
import { IconArrowRight, IconVideo, IconWhatsApp } from '../components/icons.jsx'
import { CenterActions, SecondaryAction } from './Page.styles.js'

export default function Videos() {
  useSeo({
    title: 'Pousada Lumiar | Vídeos da Pousada em Lumiar, Nova Friburgo',
    description:
      'Assista ao vídeo da Pousada Lumiar e conheça os ambientes, a localização no centro de Lumiar e a atmosfera da serra de Nova Friburgo (RJ).',
    path: '/videospousada.html',
    image: '/assets/banner.webp',
    type: 'video.other',
    jsonLd: [
      lodgingJsonLd,
      {
        '@context': 'https://schema.org',
        '@type': 'VideoObject',
        name: 'Pousada Lumiar — seja bem-vindo',
        description:
          'Vídeo institucional da Pousada Lumiar, no centro de Lumiar, Nova Friburgo (RJ).',
        thumbnailUrl: [`${site.url}/assets/Principa2.webp`],
        uploadDate: '2022-02-06',
        embedUrl: `https://www.youtube.com/embed/${site.youtubeVideoId}`,
        contentUrl: `https://www.youtube.com/watch?v=${site.youtubeVideoId}`
      },
      breadcrumbJsonLd([
        { name: 'Início', path: '/' },
        { name: 'Vídeos', path: '/videospousada.html' }
      ])
    ]
  })

  return (
    <>
      <Hero
        variant="page"
        eyebrow="Vídeo"
        title="Vídeos da Pousada Lumiar"
        lead="Assista e sinta a atmosfera acolhedora da nossa pousada no coração de Lumiar."
        meta={['Tour pela pousada', 'Localização', 'Serra']}
      />

      <Section>
        <Container>
          <SectionHead>
            <SectionKicker><IconVideo size={14} /> Tour em vídeo</SectionKicker>
            <SectionTitle>Conheça antes de chegar</SectionTitle>
            <SectionText>
              Um passeio pelos ambientes da pousada e pelo vilarejo de Lumiar. Ao carregar o vídeo,
              dados são enviados ao YouTube.
            </SectionText>
          </SectionHead>

          <Frame>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${site.youtubeVideoId}`}
              title="Vídeo institucional da Pousada Lumiar em Lumiar, Nova Friburgo"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
            />
          </Frame>

          <CenterActions>
            <ButtonAnchor href={site.whatsappMessage} target="_blank" rel="noopener noreferrer">
              <IconWhatsApp size={17} /> Quero reservar
            </ButtonAnchor>
            <SecondaryAction
              href={site.youtubeVideoId ? `https://www.youtube.com/watch?v=${site.youtubeVideoId}` : '#'}
              target="_blank"
              rel="noopener noreferrer"
            >
              Abrir no YouTube <IconArrowRight size={16} />
            </SecondaryAction>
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

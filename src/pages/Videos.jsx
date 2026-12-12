import { useState } from 'react'
import Hero from '../components/Hero.jsx'
import ContactCards from '../components/ContactCards.jsx'
import VideoLibrary from '../components/VideoLibrary.jsx'
import { ButtonAnchor } from '../components/Button.jsx'
import { site } from '../data/site.js'
import { videoCategories, videos } from '../data/videos.js'
import useSeo, { breadcrumbJsonLd, lodgingJsonLd } from '../hooks/useSeo.js'
import {
  Container,
  Section,
  SectionHead,
  SectionKicker,
  SectionText,
  SectionTitle
} from '../components/Layout.styles.js'
import {
  IconPin,
  IconPlay,
  IconVideo,
  IconWhatsApp,
  IconYouTube
} from '../components/icons.jsx'
import { CenterActions, SecondaryAction } from './Page.styles.js'
import {
  FeaturedActions,
  FeaturedBadge,
  FeaturedBody,
  FeaturedCard,
  FeaturedPoster,
  FeaturedText,
  FeaturedTitle,
  PosterButton,
  StatsRow
} from './Videos.styles.js'

const feature = videos[0]

export default function Videos() {
  const [heroPlaying, setHeroPlaying] = useState(false)

  useSeo({
    title: 'Pousada Lumiar | Vídeos da Pousada em Lumiar, Nova Friburgo',
    description: `Assista aos ${videos.length} vídeos da Pousada Lumiar: tour pelos ambientes, quartos, café da manhã e a atmosfera da serra no centro de Lumiar, Nova Friburgo (RJ).`,
    path: '/videospousada.html',
    image: '/assets/banner.webp',
    type: 'video.other',
    jsonLd: [
      lodgingJsonLd,
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Vídeos da Pousada Lumiar',
        itemListElement: videos.map((video, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'VideoObject',
            name: video.title,
            description: video.description,
            thumbnailUrl: [`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`],
            uploadDate: '2022-02-06',
            embedUrl: `https://www.youtube-nocookie.com/embed/${video.id}`,
            contentUrl: `https://www.youtube.com/watch?v=${video.id}`
          }
        }))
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
        eyebrow="Vídeos"
        title="Vídeos da Pousada Lumiar"
        lead="Tour pelos ambientes, quartos e o entorno da serra — assista antes de reservar."
        meta={['Tour pela pousada', 'Acomodações', 'Localização']}
      />

      <Section>
        <Container>
          <FeaturedCard>
            <FeaturedPoster>
              {heroPlaying ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${feature.id}?autoplay=1&rel=0&modestbranding=1`}
                  title={feature.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : (
                <PosterButton
                  type="button"
                  onClick={() => setHeroPlaying(true)}
                  aria-label={`Assistir ${feature.title} (carrega o player do YouTube)`}
                >
                  <img
                    src={`https://i.ytimg.com/vi/${feature.id}/maxresdefault.jpg`}
                    onError={(e) => {
                      e.currentTarget.src = `https://i.ytimg.com/vi/${feature.id}/hqdefault.jpg`
                    }}
                    alt=""
                    width="1280"
                    height="720"
                  />
                  <span className="overlay" />
                  <span className="cta">
                    <IconPlay size={18} /> Assistir ao vídeo
                  </span>
                </PosterButton>
              )}
            </FeaturedPoster>

            <FeaturedBody>
              <FeaturedBadge>
                <IconVideo size={13} /> Destaque
              </FeaturedBadge>
              <FeaturedTitle>{feature.title}</FeaturedTitle>
              <FeaturedText>
                Comece por aqui: uma visão geral da pousada, dos jardins e da localização no centro
                de Lumiar. Os vídeos só carregam do YouTube quando você clica em assistir.
              </FeaturedText>

              <StatsRow>
                <li>
                  <strong>{videos.length}</strong>
                  <span>vídeos</span>
                </li>
                <li>
                  <strong>{videoCategories.length}</strong>
                  <span>temas</span>
                </li>
                <li>
                  <strong>2022</strong>
                  <span>canal oficial</span>
                </li>
              </StatsRow>

              <FeaturedActions>
                <ButtonAnchor href={site.whatsappMessage} target="_blank" rel="noopener noreferrer">
                  <IconWhatsApp size={17} /> Quero reservar
                </ButtonAnchor>
                <SecondaryAction href={site.youtubeChannel} target="_blank" rel="noopener noreferrer">
                  <IconYouTube size={16} /> Ver canal
                </SecondaryAction>
              </FeaturedActions>
            </FeaturedBody>
          </FeaturedCard>
        </Container>
      </Section>

      <Section $tone="sand">
        <Container>
          <SectionHead>
            <SectionKicker>
              <IconVideo size={14} /> Biblioteca de vídeos
            </SectionKicker>
            <SectionTitle>Conheça antes de chegar</SectionTitle>
            <SectionText>
              Todos os vídeos do canal oficial, organizados por tema. As miniaturas são leves e o
              player do YouTube só é carregado quando você escolhe assistir — nenhum dado é enviado
              antes disso.
            </SectionText>
          </SectionHead>

          <VideoLibrary
            videos={videos}
            categories={videoCategories}
            label="Biblioteca de vídeos da Pousada Lumiar"
            columns={3}
          />

          <CenterActions>
            <ButtonAnchor href={site.whatsappMessage} target="_blank" rel="noopener noreferrer">
              <IconWhatsApp size={17} /> Quero reservar
            </ButtonAnchor>
            <SecondaryAction href={site.mapsLink} target="_blank" rel="noopener noreferrer">
              <IconPin size={16} /> Como chegar
            </SecondaryAction>
          </CenterActions>
        </Container>
      </Section>

      <Section $compact>
        <Container>
          <ContactCards title="Fale conosco" />
        </Container>
      </Section>
    </>
  )
}

import { lazy, Suspense, useCallback, useState } from 'react'
import Hero from '../components/Hero.jsx'
import Carousel from '../components/Carousel.jsx'
import ContactCards from '../components/ContactCards.jsx'
import OfficialToast from '../components/OfficialToast.jsx'
import RoomOffer from '../components/RoomOffer.jsx'
import { Button, ButtonAnchor, DarkButtonAnchor } from '../components/Button.jsx'
import { site } from '../data/site.js'
import { homeLumiar, homeQuartos } from '../data/galleries.js'
import useSeo, { lodgingJsonLd } from '../hooks/useSeo.js'
import {
  Container,
  Divider,
  Section,
  SectionHead,
  SectionKicker,
  SectionText,
  SectionTitle
} from '../components/Layout.styles.js'
import { FeatureGrid, FeatureItem, MapFrame, Split, SplitContent, SplitMedia } from '../components/Media.styles.js'
import {
  IconAirConditioning,
  IconArrowRight,
  IconCoffee,
  IconParking,
  IconPin,
  IconStar,
  IconTv,
  IconWhatsApp,
  IconWifi
} from '../components/icons.jsx'
import AmenityTag from '../components/AmenityTag.jsx'
import { CarouselBlock, CarouselGrid, CtaBand, MapActions, QuickLink, QuickNav, WelcomePill } from './Home.styles.js'

/**
 * A seção de avaliações carrega o SDK do Firebase sob demanda (code-split),
 * para não pesar o primeiro paint da Home nem as demais páginas.
 */
const Reviews = lazy(() => import('../components/Reviews.jsx'))

const features = [
  { icon: IconCoffee, label: 'Café da manhã' },
  { icon: IconWifi, label: 'Wi-Fi gratuito' },
  { icon: IconTv, label: 'TV a cabo' },
  { icon: IconAirConditioning, label: 'Ar-condicionado', partial: true },
  { icon: IconParking, label: 'Estacionamento' },
  { icon: IconPin, label: 'Centro de Lumiar' },
  { icon: IconStar, label: 'Atendimento acolhedor' }
]

export default function Home() {
  const [reviewSummary, setReviewSummary] = useState(null)

  const handleSummary = useCallback((summary) => {
    setReviewSummary((prev) =>
      prev && prev.count === summary.count && prev.average === summary.average ? prev : summary
    )
  }, [])

  // SEO: inclui AggregateRating no JSON-LD da pousada quando há avaliações.
  const jsonLd =
    reviewSummary?.count > 0
      ? {
          ...lodgingJsonLd,
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: Number(reviewSummary.average.toFixed(1)),
            reviewCount: reviewSummary.count,
            bestRating: 5,
            worstRating: 1
          }
        }
      : lodgingJsonLd

  useSeo({
    title: 'Pousada Lumiar | Pousada no Centro de Lumiar – Nova Friburgo, RJ',
    description:
      'Pousada no centro de Lumiar, Nova Friburgo (RJ), com café da manhã, wi-fi, TV a cabo, ar-condicionado em alguns quartos e estacionamento próprio. Reserve sua estadia na serra com conforto e charme.',
    path: '/',
    image: '/assets/background.webp',
    jsonLd
  })

  return (
    <>
      <Hero
        variant="home"
        showLogo
        eyebrow="Lumiar · Nova Friburgo · RJ"
        title={
          <>
            Onde a serra encontra <em>o seu descanso</em>
          </>
        }
        lead={site.impactSubline}
        showCta
        meta={[
          'Café da manhã incluso',
          'Wi-Fi e TV a cabo',
          'Estacionamento próprio',
          'Ar-condicionado em alguns quartos'
        ]}
      />

      <Section $compact $tone="sand">
        <Container>
          <QuickNav aria-label="Navegação rápida">
            <QuickLink to="/fotospousada.html">
              <IconStar size={20} /> Fotos Pousada
            </QuickLink>
            <QuickLink to="/fotoslumiar.html">
              <IconPin size={20} /> Fotos Lumiar
            </QuickLink>
            <QuickLink to="/reserva.html">
              <IconCoffee size={20} /> Reservas
            </QuickLink>
            <QuickLink to="/maisfotos.html">
              <IconTv size={20} /> Mais Fotos
            </QuickLink>
            <QuickLink to="/videospousada.html">
              <IconArrowRight size={20} /> Vídeos
            </QuickLink>
          </QuickNav>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHead>
            <SectionKicker>Bem-vindo</SectionKicker>
            <SectionTitle>Seja bem-vindo à Pousada Lumiar</SectionTitle>
            <WelcomePill>
              <IconPin size={14} /> Site oficial · Lumiar · Nova Friburgo · RJ
            </WelcomePill>
            <SectionText>
              Uma hospedagem aconchegante no coração de Lumiar, pensada para quem busca o silêncio
              da serra, o som das cachoeiras e a praticidade de estar a poucos passos do vilarejo.
            </SectionText>
          </SectionHead>

          <FeatureGrid>
            {features.map(({ icon: Icon, label, partial }) => (
              <FeatureItem key={label}>
                <Icon size={24} />
                <span>{label}</span>
                {partial && <AmenityTag />}
              </FeatureItem>
            ))}
          </FeatureGrid>
        </Container>
      </Section>

      <Section $tone="sand">
        <Container>
          <SectionHead>
            <SectionKicker>Conheça</SectionKicker>
            <SectionTitle>Nossos ambientes e a região</SectionTitle>
            <SectionText>
              Ambientes acolhedores para o seu descanso e a natureza exuberante da Mata Atlântica
              logo ali — descubra Lumiar em imagens.
            </SectionText>
          </SectionHead>

          <CarouselGrid>
            <CarouselBlock>
              <h3>Quartos e acomodações</h3>
              <Carousel images={homeQuartos} label="Fotos dos quartos da Pousada Lumiar" ratio="4 / 3" />
            </CarouselBlock>
            <CarouselBlock>
              <h3>Lumiar e arredores</h3>
              <Carousel images={homeLumiar} label="Fotos de Lumiar e arredores" ratio="4 / 3" />
            </CarouselBlock>
          </CarouselGrid>
        </Container>
      </Section>

      <Section $compact>
        <Container>
          <SectionHead>
            <SectionKicker>Quartos para reserva</SectionKicker>
          </SectionHead>
          <RoomOffer />
        </Container>
      </Section>

      <Section>
        <Container>
          <Split>
            <SplitContent>
              <SectionKicker>A experiência</SectionKicker>
              <SectionTitle>Conforto de pousada, cuidado de casa</SectionTitle>
              <SectionText>
                Quartos tranquilos, café da manhã caprichado e uma localização privilegiada no
                centro de Lumiar: você acorda com o canto dos pássaros e caminha até cafés,
                restaurantes e a cachoeira mais próxima.
              </SectionText>
              <Divider />
              <p style={{ marginBottom: 24 }}>
                <strong>{site.address.full}</strong>
              </p>
              <Button to="/fotospousada.html">
                Ver galeria completa <IconArrowRight size={16} />
              </Button>
            </SplitContent>
            <SplitMedia>
              <img
                src="/assets/principa.webp"
                alt="Área externa da Pousada Lumiar, em Lumiar, Nova Friburgo"
                loading="lazy"
                width="900"
                height="675"
              />
            </SplitMedia>
          </Split>
        </Container>
      </Section>

      <Section $tone="sand">
        <Container>
          <SectionHead>
            <SectionKicker>Localização</SectionKicker>
            <SectionTitle>No centro de Lumiar, pertinho de tudo</SectionTitle>
            <SectionText>
              Rua Jorge José Pedro, 103 — Centro de Lumiar, Nova Friburgo/RJ. A cerca de 2 horas do
              Rio de Janeiro, entre cachoeiras e trilhas da Mata Atlântica.
            </SectionText>
          </SectionHead>
          <MapFrame>
            <iframe
              src={site.mapsEmbed}
              title="Mapa com a localização da Pousada Lumiar em Lumiar, Nova Friburgo"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </MapFrame>
          <MapActions>
            <DarkButtonAnchor href={site.mapsLink} target="_blank" rel="noopener noreferrer">
              <IconPin size={16} /> Abrir no Google Maps
            </DarkButtonAnchor>
          </MapActions>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHead>
            <SectionKicker>Avaliações</SectionKicker>
            <SectionTitle>O que dizem os nossos hóspedes</SectionTitle>
            <SectionText>
              Avaliações reais de quem já se hospedou na Pousada Lumiar, em Lumiar, Nova Friburgo.
              Compartilhe também a sua experiência.
            </SectionText>
          </SectionHead>
          <Suspense fallback={<p style={{ textAlign: 'center' }}>Carregando avaliações…</p>}>
            <Reviews onSummary={handleSummary} />
          </Suspense>
        </Container>
      </Section>

      <Section $tone="dark">
        <Container>
          <CtaBand>
            <SectionKicker>Reserve agora</SectionKicker>
            <SectionTitle style={{ marginBottom: 0 }}>Sua próxima pausa na serra começa aqui</SectionTitle>
            <p>
              Fale com a nossa central pelo WhatsApp {site.phone} e garanta sua reserva com
              atendimento personalizado.
            </p>
            <ButtonAnchor href={site.whatsappMessage} target="_blank" rel="noopener noreferrer">
              <IconWhatsApp size={17} /> Falar no WhatsApp
            </ButtonAnchor>
          </CtaBand>
        </Container>
      </Section>

      <Section>
        <Container>
          <ContactCards title="Fale conosco" />
        </Container>
      </Section>

      <OfficialToast />
    </>
  )
}

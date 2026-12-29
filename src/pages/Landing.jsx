import { Link } from 'react-router-dom'
import Hero from '../components/Hero.jsx'
import Carousel from '../components/Carousel.jsx'
import ContactCards from '../components/ContactCards.jsx'
import PixPayment from '../components/PixPayment.jsx'
import RoomOffer from '../components/RoomOffer.jsx'
import VideoLibrary from '../components/VideoLibrary.jsx'
import { ButtonAnchor, DarkButtonAnchor } from '../components/Button.jsx'
import { site } from '../data/site.js'
import { videos } from '../data/videos.js'
import { homeQuartos, lumiarPhotos } from '../data/galleries.js'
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
  IconAirConditioning,
  IconArrowRight,
  IconCoffee,
  IconLeaf,
  IconParking,
  IconPin,
  IconStar,
  IconWhatsApp,
  IconWifi
} from '../components/icons.jsx'
import AmenityTag from '../components/AmenityTag.jsx'
import { CenterActions, SecondaryAction } from './Page.styles.js'
import { FaqItem, FaqList, Perk, PerkGrid, PriceTag, ProductFrame, Step, Steps } from './Landing.styles.js'

const perks = [
  { icon: IconCoffee, title: 'Café da manhã incluso', text: 'Comece o dia com um café da manhã caprichado, servido na pousada.' },
  { icon: IconWifi, title: 'Wi-Fi e TV a cabo', text: 'Conexão gratuita em toda a pousada e TV a cabo nos quartos.' },
  { icon: IconParking, title: 'Estacionamento próprio', text: 'Chegue de carro e estacione com tranquilidade, sem custo extra.' },
  {
    icon: IconAirConditioning,
    title: 'Ar-condicionado',
    text: 'Clima ameno na serra o ano todo — alguns quartos contam com ar-condicionado. Consulte a disponibilidade na reserva.',
    partial: true
  },
  { icon: IconPin, title: 'No centro de Lumiar', text: 'A poucos passos de restaurantes, cafés e do comércio do vilarejo.' },
  { icon: IconLeaf, title: 'Cachoeiras por perto', text: 'Rios de água cristalina e trilhas na Mata Atlântica a minutos daqui.' },
  { icon: IconStar, title: 'Atendimento acolhedor', text: 'Reserva direta com a nossa central, sem intermediários e com atenção total.' }
]

const faqs = [
  {
    q: 'Qual o horário de check-in e check-out?',
    a: 'A entrada (check-in) e a saída (check-out) são às 12h. Precisa de flexibilidade? Fale com a nossa central pelo WhatsApp para verificarmos a disponibilidade.'
  },
  {
    q: 'Como faço a reserva?',
    a: 'A reserva é feita diretamente pelo WhatsApp (22) 99879-0621. Confirmamos a disponibilidade e solicitamos um depósito de 50% para garantir a data.'
  },
  {
    q: 'Quais as formas de pagamento?',
    a: 'Você pode pagar o sinal pelo PIX (QR Code ou chave copia e cola) ou por depósito em conta (Banco Bradesco — Ag. 0540, Conta Corrente 122-8, titular Pousada Lumiar, CNPJ 18.783.108/0001-63). As condições do restante são combinadas na reserva.'
  },
  {
    q: 'A pousada tem estacionamento?',
    a: 'Sim, a Pousada Lumiar conta com estacionamento próprio para hóspedes, sem custo adicional.'
  },
  {
    q: 'O café da manhã está incluso?',
    a: 'Sim, o café da manhã está incluso na hospedagem, servido diariamente na pousada.'
  },
  {
    q: 'Os quartos têm ar-condicionado?',
    a: 'Alguns quartos contam com ar-condicionado — não são todos. Avise-nos no momento da reserva que verificamos a disponibilidade de um quarto com ar-condicionado para as suas datas.'
  },
  {
    q: 'Quantas horas de viagem até Lumiar?',
    a: 'Cerca de 2 horas saindo do Rio de Janeiro e pouco mais de 1 hora da Região dos Lagos — um destino prático e de baixo custo de traslado.'
  }
]

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a }
  }))
}

export default function Landing() {
  useSeo({
    title: 'Pousada Lumiar | Reserve sua Estadia na Serra – Lumiar, Nova Friburgo',
    description:
      'Reserve sua estadia na Pousada Lumiar, no centro de Lumiar (Nova Friburgo, RJ). Café da manhã, wi-fi, TV a cabo, ar-condicionado em alguns quartos, estacionamento próprio e pagamento por PIX. Cachoeiras a poucos minutos.',
    path: '/landing.html',
    image: '/assets/banner.webp',
    jsonLd: [
      lodgingJsonLd,
      faqJsonLd,
      breadcrumbJsonLd([
        { name: 'Início', path: '/' },
        { name: 'Reserve sua estadia', path: '/landing.html' }
      ])
    ]
  })

  return (
    <>
      <Hero
        variant="page"
        eyebrow="Reserve direto com a pousada"
        title={
          <>
            Seu refúgio na serra, <em>a 2 horas do Rio</em>
          </>
        }
        lead="Café da manhã, wi-fi, TV a cabo, ar-condicionado em alguns quartos e estacionamento próprio no centro de Lumiar — com reserva prática pelo WhatsApp."
        showCta
        meta={['Melhor preço direto', 'Sem intermediários', 'Confirmação rápida']}
      />

      <Section>
        <Container>
          <SectionHead>
            <SectionKicker>Por que reservar aqui</SectionKicker>
            <SectionTitle>Tudo o que você precisa para descansar</SectionTitle>
            <SectionText>
              A Pousada Lumiar combina o aconchego de uma hospedagem familiar com a localização
              ideal para explorar as cachoeiras e o charme do vilarejo.
            </SectionText>
          </SectionHead>

          <PerkGrid>
            {perks.map(({ icon: Icon, title, text, partial }) => (
              <Perk key={title}>
                <Icon size={22} />
                <div>
                  <strong>
                    {title}
                    {partial && <AmenityTag />}
                  </strong>
                  <span>{text}</span>
                </div>
              </Perk>
            ))}
          </PerkGrid>
        </Container>
      </Section>

      <Section $tone="sand">
        <Container>
          <ProductFrame>
            <div>
              <PriceTag>
                <span>Reserva direta</span>
                <strong>Fale com a central</strong>
              </PriceTag>
              <SectionTitle>Acomodações acolhedoras no centro de Lumiar</SectionTitle>
              <SectionText>
                Quartos tranquilos, roupa de cama caprichada e o silêncio da serra para o seu
                descanso. Consulte valores e disponibilidade pelo WhatsApp — respondemos rapidinho.
              </SectionText>
              <CenterActions style={{ justifyContent: 'flex-start', marginTop: 24 }}>
                <DarkButtonAnchor href={site.whatsappMessage} target="_blank" rel="noopener noreferrer">
                  <IconWhatsApp size={17} /> Consultar disponibilidade
                </DarkButtonAnchor>
                <SecondaryAction href={site.mapsLink} target="_blank" rel="noopener noreferrer">
                  <IconPin size={16} /> Como chegar
                </SecondaryAction>
              </CenterActions>
            </div>
            <Carousel images={homeQuartos} label="Quartos da Pousada Lumiar" ratio="4 / 3" interval={4200} />
          </ProductFrame>
        </Container>
      </Section>

      <Section $compact>
        <Container>
          <SectionHead>
            <SectionKicker>Valores</SectionKicker>
            <SectionText>
              Consulte a disponibilidade para as suas datas e reserve diretamente com a nossa
              central pelo WhatsApp.
            </SectionText>
          </SectionHead>
          <RoomOffer showReserveLink={false} />
        </Container>
      </Section>

      <Section $tone="sand">
        <Container>
          <SectionHead>
            <SectionKicker>Pagamento</SectionKicker>
            <SectionTitle>Pague sua reserva com PIX</SectionTitle>
            <SectionText>
              Reserve sua hospedagem em Lumiar com praticidade: pague o sinal da diária pelo PIX via
              QR Code ou chave copia e cola e envie o comprovante pelo WhatsApp.
            </SectionText>
          </SectionHead>
          <PixPayment title={null} />
        </Container>
      </Section>

      <Section $tone="dark">
        <Container>
          <SectionHead>
            <SectionKicker>Como reservar</SectionKicker>
            <SectionTitle>Três passos e pronto</SectionTitle>
            <SectionText $tone="dark">Simples, direto e sem burocracia.</SectionText>
          </SectionHead>
          <Steps>
            <Step>
              <h3>Fale com a central</h3>
              <p>Envie uma mensagem no WhatsApp (22) 99879-0621 informando as datas desejadas.</p>
            </Step>
            <Step>
              <h3>Confirme a disponibilidade</h3>
              <p>Verificamos os quartos, combinamos o valor e enviamos os dados para o depósito de 50%.</p>
            </Step>
            <Step>
              <h3>Garanta sua data</h3>
              <p>Após o sinal, sua reserva está confirmada. Agora é só fazer as malas e vir para a serra.</p>
            </Step>
          </Steps>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHead>
            <SectionKicker>Natureza</SectionKicker>
            <SectionTitle>Lumiar espera por você</SectionTitle>
            <SectionText>
              Cachoeiras para banho de rio, trilhas na Mata Atlântica e clima ameno durante todo o
              ano — a combinação perfeita para um fim de semana inesquecível.
            </SectionText>
          </SectionHead>
          <Carousel
            images={lumiarPhotos.slice(0, 7).map((p) => p.src)}
            captions={lumiarPhotos.slice(0, 7).map((p) => p.alt)}
            label="Cachoeiras e paisagens de Lumiar"
            ratio="16 / 9"
          />
          <CenterActions>
            <ButtonAnchor href={site.whatsappMessage} target="_blank" rel="noopener noreferrer">
              <IconWhatsApp size={17} /> Quero reservar
            </ButtonAnchor>
          </CenterActions>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHead>
            <SectionKicker>Vídeo</SectionKicker>
            <SectionTitle>Veja a pousada antes de reservar</SectionTitle>
            <SectionText>
              30 segundos para conhecer os ambientes, os quartos e o clima do vilarejo. O player só
              carrega do YouTube quando você aperta o play.
            </SectionText>
          </SectionHead>

          <VideoLibrary
            videos={videos.slice(0, 3)}
            categories={[]}
            label="Vídeos em destaque da Pousada Lumiar"
            columns={3}
          />

          <CenterActions>
            <SecondaryAction as={Link} to="/videospousada.html">
              Ver todos os {videos.length} vídeos <IconArrowRight size={16} />
            </SecondaryAction>
          </CenterActions>
        </Container>
      </Section>

      <Section $tone="sand">
        <Container>
          <SectionHead>
            <SectionKicker>Dúvidas frequentes</SectionKicker>
            <SectionTitle>Perguntas sobre a hospedagem</SectionTitle>
          </SectionHead>
          <FaqList>
            {faqs.map(({ q, a }) => (
              <FaqItem key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </FaqItem>
            ))}
          </FaqList>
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

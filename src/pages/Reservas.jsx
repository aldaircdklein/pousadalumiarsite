import Hero from '../components/Hero.jsx'
import ContactCards from '../components/ContactCards.jsx'
import PixPayment from '../components/PixPayment.jsx'
import RoomOffer from '../components/RoomOffer.jsx'
import { ButtonAnchor, DarkButtonAnchor } from '../components/Button.jsx'
import { site } from '../data/site.js'
import useSeo, { breadcrumbJsonLd, lodgingJsonLd } from '../hooks/useSeo.js'
import {
  Container,
  Divider,
  Section,
  SectionHead,
  SectionKicker,
  SectionText,
  SectionTitle
} from '../components/Layout.styles.js'
import { Split, SplitContent, SplitMedia } from '../components/Media.styles.js'
import { IconArrowRight, IconPhone, IconPin, IconWhatsApp } from '../components/icons.jsx'
import { Alert, Badge, CenterActions, HourRow, InfoBox, LegalText, SecondaryAction } from './Page.styles.js'

export default function Reservas() {
  useSeo({
    title: 'Pousada Lumiar | Informações e Reservas',
    description:
      'Horários de check-in e check-out, formas de pagamento (PIX com QR Code e depósito), informações da pousada e distâncias para Lumiar (Nova Friburgo, RJ). Reserve pelo WhatsApp (22) 99879-0621.',
    path: '/reserva.html',
    image: '/assets/banner.webp',
    jsonLd: [
      lodgingJsonLd,
      breadcrumbJsonLd([
        { name: 'Início', path: '/' },
        { name: 'Informações e Reservas', path: '/reserva.html' }
      ])
    ]
  })

  return (
    <>
      <Hero
        variant="page"
        eyebrow="Reservas"
        title="Informações e Reservas"
        lead="Horários, formas de pagamento e tudo o que você precisa saber para reservar com tranquilidade."
        meta={['Check-in 12h', 'Check-out 12h', 'Atendimento por WhatsApp']}
      />

      <Section>
        <Container>
          <SectionHead>
            <SectionKicker>Horários</SectionKicker>
            <SectionTitle>Check-in e check-out</SectionTitle>
            <SectionText>
              Organize sua chegada com calma. Fale com a nossa central para combinar os detalhes da
              sua reserva.
            </SectionText>
          </SectionHead>

          <Split>
            <SplitContent>
              <Badge>Importante</Badge>
              <HourRow>
                <span>Horário de entrada</span>
                <strong>{site.checkIn}h</strong>
              </HourRow>
              <HourRow>
                <span>Horário de saída</span>
                <strong>{site.checkOut}h</strong>
              </HourRow>
              <InfoBox>
                <p>
                  <strong>Ligue já e faça a sua reserva!</strong>
                </p>
                <p>
                  Informações:{' '}
                  <a href={site.whatsappMessage} target="_blank" rel="noopener noreferrer">
                    <strong>{site.phone} (WhatsApp)</strong>
                  </a>
                </p>
                <p>{site.address.full}</p>
              </InfoBox>
            </SplitContent>
            <SplitMedia>
              <img
                src="/assets/reserva/x3.webp"
                alt="Ambiente da Pousada Lumiar durante o check-in em Lumiar"
                loading="lazy"
                width="900"
                height="675"
              />
            </SplitMedia>
          </Split>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHead>
            <SectionKicker>Quartos para reserva</SectionKicker>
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
          <Split $reverse>
            <SplitContent>
              <SectionKicker>Sobre a pousada</SectionKicker>
              <SectionTitle>Informações</SectionTitle>
              <SectionText>
                Aconchegante pousada no centro de Lumiar, com café da manhã, estacionamento próprio,
                TV a cabo, Wi-Fi e ar-condicionado em alguns quartos.
              </SectionText>
              <InfoBox>
                <p>
                  Venha conhecer Lumiar: nossa Mata Atlântica possui a maior biodiversidade do
                  planeta — maior que a Floresta Amazônica e o Pantanal Matogrossense.
                </p>
                <p>
                  Lumiar fica apenas a 2 horas do Rio de Janeiro e pouco mais de 1 hora da Região dos
                  Lagos, o que garante um baixo custo de traslado.
                </p>
                <p>
                  Lumiar é cercada de cachoeiras para banho de rio e tem clima ameno com ar puro da
                  região serrana durante todo o ano.
                </p>
              </InfoBox>
            </SplitContent>
            <SplitMedia $reverse>
              <img
                src="/assets/reserva/x8.webp"
                alt="Cachoeiras e natureza de Lumiar, Nova Friburgo"
                loading="lazy"
                width="900"
                height="675"
              />
            </SplitMedia>
          </Split>
        </Container>
      </Section>

      <Section>
        <Container>
          <Split>
            <SplitContent>
              <SectionKicker>Pagamento</SectionKicker>
              <SectionTitle>Formas de pagamento</SectionTitle>
              <SectionText>
                Depósito de 50% para garantir a reserva, via PIX ou depósito em conta bancária.
              </SectionText>
              <InfoBox>
                <p>
                  <strong>Banco Bradesco</strong> · Ag: 0540 · Conta Corrente: 122-8
                </p>
                <p>
                  <strong>Titular:</strong> Pousada Lumiar
                </p>
                <p>
                  <strong>CNPJ:</strong> 18.783.108/0001-63
                </p>
              </InfoBox>
              <Alert>
                <strong>ATENÇÃO:</strong> após o depósito de sinal, não devolvemos o dinheiro.
                Cancelamentos com troca de data somente com 15 dias de antecedência.
              </Alert>
              <Divider />
              <p>
                <strong>Principais distâncias</strong>
                <br />
                Rio – Lumiar (via Ponte): 166 km · Rio – Lumiar (via Guapimirim): 173 km
                <br />
                Belo Horizonte – Lumiar: 483 km · São Paulo – Lumiar: 573 km
              </p>
              <CenterActions style={{ justifyContent: 'flex-start', marginTop: 20 }}>
                <DarkButtonAnchor href={site.whatsappMessage} target="_blank" rel="noopener noreferrer">
                  <IconWhatsApp size={17} /> Reservar agora
                </DarkButtonAnchor>
                <SecondaryAction href={`tel:+${site.phoneDigits}`} aria-label={`Ligar para ${site.phone}`}>
                  <IconPhone size={16} /> {site.phone}
                </SecondaryAction>
              </CenterActions>
            </SplitContent>
            <SplitMedia>
              <img
                src="/assets/reserva/x18.webp"
                alt="Ambiente da Pousada Lumiar — informações de pagamento e reserva"
                loading="lazy"
                width="900"
                height="675"
              />
            </SplitMedia>
          </Split>

          <h3 style={{ marginTop: 'clamp(38px, 6vw, 64px)', marginBottom: 18, textAlign: 'center' }}>
            Pague sua reserva com PIX
          </h3>
          <PixPayment tone="sand" title={null} />
        </Container>
      </Section>

      <Section $tone="sand">
        <Container>
          <SectionHead>
            <SectionKicker>Localização</SectionKicker>
            <SectionTitle>Como chegar</SectionTitle>
            <SectionText>{site.address.full}</SectionText>
          </SectionHead>
          <div style={{ borderRadius: 22, overflow: 'hidden', boxShadow: '0 18px 40px -20px rgba(18,33,27,.35)' }}>
            <iframe
              src={site.mapsEmbed}
              title="Mapa da Pousada Lumiar — Rua Jorge José Pedro, 103, Centro de Lumiar"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              style={{ width: '100%', height: 'clamp(280px, 42vw, 420px)', border: 0, display: 'block' }}
            />
          </div>
          <CenterActions>
            <ButtonAnchor href={site.mapsLink} target="_blank" rel="noopener noreferrer">
              <IconPin size={16} /> Ver rota no Google Maps <IconArrowRight size={15} />
            </ButtonAnchor>
          </CenterActions>
        </Container>
      </Section>

      <Section $compact>
        <Container>
          <InfoBox style={{ maxWidth: 860, margin: '0 auto' }}>
            <p style={{ marginBottom: 10 }}>
              <strong>Informação importante</strong>
            </p>
            <LegalText>
              Por determinação da Lei Federal nº 8.069, de 13/07/1990, não será permitida a
              hospedagem de menores de 18 (dezoito) anos, salvo se acompanhados por seus pais ou
              responsável. Caso o menor esteja acompanhado apenas de seu responsável, ficará este
              obrigado a apresentar, no momento do check-in, documento de autorização da hospedagem
              do menor feito por escrito e assinado pelos pais, com firmas reconhecidas em cartório.
              Independente de qualquer outra disposição, todos os menores de 18 (dezoito) anos
              deverão apresentar, no momento do check-in, documento com foto que comprove sua
              identidade e filiação, ainda que acompanhados de seus pais.
            </LegalText>
          </InfoBox>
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

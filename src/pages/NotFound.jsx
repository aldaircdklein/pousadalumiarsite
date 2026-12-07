import Hero from '../components/Hero.jsx'
import { Button } from '../components/Button.jsx'
import useSeo from '../hooks/useSeo.js'
import { Container, Section, SectionHead, SectionKicker, SectionTitle } from '../components/Layout.styles.js'
import { CenterActions } from './Page.styles.js'

export default function NotFound() {
  useSeo({
    title: 'Página não encontrada | Pousada Lumiar',
    description: 'A página que você procura não foi encontrada. Volte ao início do site da Pousada Lumiar.',
    path: '/404.html',
    noindex: true
  })

  return (
    <>
      <Hero
        variant="page"
        eyebrow="Erro 404"
        title="Página não encontrada"
        lead="O endereço que você acessou não existe ou foi movido."
      />
      <Section $compact>
        <Container>
          <SectionHead>
            <SectionKicker>Vamos recomeçar</SectionKicker>
            <SectionTitle>Volte para a nossa página inicial</SectionTitle>
          </SectionHead>
          <CenterActions>
            <Button to="/">Ir para o início</Button>
          </CenterActions>
        </Container>
      </Section>
    </>
  )
}

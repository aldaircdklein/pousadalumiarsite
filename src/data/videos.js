/**
 * Vídeos do canal oficial da Pousada Lumiar no YouTube.
 * Ordem = ordem de exibição na página /videos.
 * `category` referencia os ids de `videoCategories`.
 */
export const videoCategories = [
  { id: 'pousada', label: 'Pousada' },
  { id: 'acomodacoes', label: 'Acomodações' },
  { id: 'lumiar', label: 'Lumiar' }
]

export const videos = [
  {
    id: '36s71R8oWGA',
    title: 'Pousada Lumiar — seja bem-vindo',
    description:
      'Vídeo institucional com a fachada, os jardins e o clima acolhedor da pousada no centro de Lumiar.',
    tag: 'Institucional',
    category: 'pousada'
  },
  {
    id: '43176i2HuLQ',
    title: 'Nossos quartos',
    description:
      'Conheça de perto uma das acomodações: cama arrumada, iluminação natural e o silêncio da serra.',
    tag: 'Acomodações',
    category: 'acomodacoes'
  },
  {
    id: '_kIRAVYvK18',
    title: 'Pousada Lumiar — parte 1',
    description: 'Primeiro trecho do tour completo pelos ambientes e áreas comuns da pousada.',
    tag: 'Tour',
    category: 'pousada'
  },
  {
    id: 'H9BWDiNHkb4',
    title: 'Pousada Lumiar — parte 2',
    description: 'Continuando o passeio: detalhes do café da manhã e dos espaços de convivência.',
    tag: 'Tour',
    category: 'pousada'
  },
  {
    id: '5ptLMzLQl1w',
    title: 'Pousada Lumiar — parte 3',
    description: 'Encerramento do tour com a vista da serra e o entorno do vilarejo de Lumiar.',
    tag: 'Tour',
    category: 'lumiar'
  }
]

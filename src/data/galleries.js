/** Galerias organizadas por página — imagens em /public/assets. */

const pousadaFiles = [
  'x20', 'x21', 'x22', 'x1', 'x2', 'x3', 'x4', 'x5', 'x6', 'x7', 'x8',
  'x9', 'x10', 'x11', 'x12', 'x13', 'x14', 'x15'
]

const lumiarFiles = [
  'ftl016', 'ftl017', 'ftl018', 'ftl019', 'ftl020', 'ftl021',
  'ftl022', 'ftl023', 'ftl024', 'ftl025', 'ftl026', 'ftl027'
]

const maisFotosFiles = [
  'plus1', 'plus2', 'plus3', 'plus4', 'plus5', 'plus6', 'plus7', 'plus8',
  'plus9', 'plus10', 'plus11', 'plus12', 'plus13', 'plus14', 'plus15', 'plus16',
  'plus17', 'plus18', 'plus19', 'plus20', 'plus21', 'plus22', 'plus23'
]

export const pousadaPhotos = pousadaFiles.map((file, i) => ({
  src: `/assets/fotospousada/${file}.webp`,
  alt:
    i === 0
      ? 'Fachada e entrada da Pousada Lumiar no centro de Lumiar, Nova Friburgo'
      : `Ambiente da Pousada Lumiar — foto ${i + 1} da hospedagem em Lumiar`,
  caption: i === 0 ? 'Pousada Lumiar — Lumiar, Nova Friburgo (RJ)' : 'Pousada Lumiar',
  wide: i === 0
}))

export const lumiarPhotos = lumiarFiles.map((file, i) => ({
  src: `/assets/fotoslumiar/${file}.webp`,
  alt: `Cachoeira e natureza de Lumiar, Nova Friburgo — paisagem ${i + 1}`,
  caption: 'Lumiar — Mata Atlântica e cachoeiras',
  wide: i === 0
}))

export const maisFotosPhotos = maisFotosFiles.map((file, i) => ({
  src: `/assets/maisfotos/${file}.webp`,
  alt: `Mais fotos da Pousada Lumiar — acomodações e detalhes ${i + 1}`,
  caption: 'Pousada Lumiar',
  wide: i === 0
}))

export const homeQuartos = [
  '/assets/home/home0.webp',
  '/assets/home/home1.webp',
  '/assets/home/home2.webp',
  '/assets/home/home3.webp',
  '/assets/home/home4.webp',
  '/assets/home/home5.webp'
]

export const homeLumiar = [
  '/assets/home/016.webp',
  '/assets/home/017.webp',
  '/assets/home/021.webp',
  '/assets/home/022.webp',
  '/assets/home/025.webp',
  '/assets/home/026.webp',
  '/assets/home/027.webp'
]

export const heroSlides = [
  { src: '/assets/principa.webp', alt: 'Pousada Lumiar — vista da hospedagem na serra' },
  { src: '/assets/Principa2.webp', alt: 'Área externa da Pousada Lumiar' },
  { src: '/assets/Principa3.webp', alt: 'Ambiente acolhedor da Pousada Lumiar em Lumiar' }
]

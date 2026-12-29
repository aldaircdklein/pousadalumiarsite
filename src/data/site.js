/**
 * Dados institucionais e de contato da Pousada Lumiar.
 * Centralizados para reuso em SEO (JSON-LD), componentes e páginas.
 */
export const site = {
  name: 'Pousada Lumiar',
  legalName: 'Pousada Lumiar',
  tagline: 'Charme e aconchego no coração de Lumiar',
  impactPhrase: 'Onde a serra encontra o seu descanso.',
  impactSubline:
    'Uma pousada acolhedora no centro de Lumiar, cercada pela Mata Atlântica e pelo som das cachoeiras.',
  url: 'https://pousadalumiar.com.br',
  phone: '(22) 99879-0621',
  phoneDigits: '5522998790621',
  whatsapp: 'https://api.whatsapp.com/send?phone=5522998790621',
  whatsappMessage:
    'https://api.whatsapp.com/send?phone=5522998790621&text=Ol%C3%A1!%20Gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20reservas%20na%20Pousada%20Lumiar.',
  instagram: 'https://instagram.com/pousadalumiar_?utm_source=qr&igshid=MzNlNGNkZWQ4Mg%3D%3D',
  facebook: 'https://pt-br.facebook.com/pousadaalumiar/',
  address: {
    street: 'Rua Jorge José Pedro, 103',
    district: 'Centro',
    city: 'Lumiar',
    region: 'Nova Friburgo',
    state: 'RJ',
    country: 'BR',
    postalCode: '',
    full: 'Rua Jorge José Pedro, 103 — Centro de Lumiar, Nova Friburgo/RJ'
  },
  geo: {
    latitude: -22.3505,
    longitude: -42.332126
  },
  checkIn: '12:00',
  checkOut: '12:00',
  mapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7380.165729818967!2d-42.33212572589786!3d-22.35049976833409!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x978a570000002d%3A0x12195b3b798e3b5c!2sPousada%20Lumiar!5e0!3m2!1spt-BR!2sbr!4v1644147717474!5m2!1spt-BR!2sbr',
  mapsLink:
    'https://www.google.com/maps?q=Pousada+Lumiar,+Rua+Jorge+Jos%C3%A9+Pedro,+103,+Lumiar,+Nova+Friburgo,+RJ',
  youtubeVideoId: ['36s71R8oWGA', '43176i2HuLQ', '_kIRAVYvK18', 'H9BWDiNHkb4', '5ptLMzLQl1w'],
  youtubeChannel: 'https://www.youtube.com/@pousadalumiar7314',
  amenities: [
    'Café da manhã incluso',
    'Wi-Fi gratuito',
    'TV a cabo',
    'Ar-condicionado (apenas alguns quartos)',
    'Estacionamento próprio',
    'Localização central em Lumiar',
    'Próximo às cachoeiras'
  ]
}

/** Menu principal de navegação do site. */
export const navigation = [
  { label: 'Início', to: '/', page: 'index' },
  { label: 'Fotos Pousada', to: '/fotospousada.html', page: 'fotospousada' },
  { label: 'Fotos Lumiar', to: '/fotoslumiar.html', page: 'fotoslumiar' },
  { label: 'Reservas', to: '/reserva.html', page: 'reservas' },
  { label: 'Mais Fotos', to: '/maisfotos.html', page: 'maisfotos' },
  { label: 'Vídeos', to: '/videospousada.html', page: 'videospousada' },
  { label: 'Reserve agora', to: '/landing.html', page: 'landing', highlight: true }
]

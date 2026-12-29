import { useEffect } from 'react'
import { site } from '../data/site.js'

const setMeta = (selector, attrs) => {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement(attrs.tag || 'meta')
    document.head.appendChild(el)
  }
  Object.entries(attrs).forEach(([key, value]) => {
    if (key === 'tag' || value === undefined || value === null) return
    el.setAttribute(key, value)
  })
}

/**
 * Atualiza <title>, meta description, canonical, Open Graph/Twitter
 * e injeta JSON-LD estruturado — garantindo SEO correto em cada rota.
 */
export function useSeo({ title, description, path = '/', image, type = 'website', jsonLd, noindex = false }) {
  useEffect(() => {
    if (title) document.title = title

    if (description) {
      setMeta('meta[name="description"]', { name: 'description', content: description })
      setMeta('meta[property="og:description"]', { property: 'og:description', content: description })
      setMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: description })
    }

    const canonicalUrl = `${site.url}${path}`
    setMeta('link[rel="canonical"]', { tag: 'link', rel: 'canonical', href: canonicalUrl })
    setMeta('meta[name="robots"]', {
      name: 'robots',
      content: noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'
    })

    setMeta('meta[property="og:title"]', { property: 'og:title', content: title })
    setMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl })
    setMeta('meta[property="og:type"]', { property: 'og:type', content: type })
    setMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: title })

    const ogImage = image ? `${site.url}${image}` : undefined
    if (ogImage) {
      setMeta('meta[property="og:image"]', { property: 'og:image', content: ogImage })
      setMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: ogImage })
    }

    // JSON-LD por página
    const scriptId = 'lumiar-jsonld-page'
    document.getElementById(scriptId)?.remove()
    if (jsonLd) {
      const script = document.createElement('script')
      script.type = 'application/ld+json'
      script.id = scriptId
      script.textContent = JSON.stringify(jsonLd)
      document.head.appendChild(script)
    }
  }, [title, description, path, image, type, noindex, JSON.stringify(jsonLd)])
}

/** Schema.org LodgingBusiness — usado globalmente (rich results de hotel/pousada). */
export const lodgingJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LodgingBusiness',
  '@id': `${site.url}/#lodging`,
  name: site.name,
  description:
    'Aconchegante pousada no centro de Lumiar, Nova Friburgo (RJ), com café da manhã, wi-fi, TV a cabo, ar-condicionado em alguns quartos e estacionamento próprio.',
  url: site.url,
  telephone: '+55 22 99879-0621',
  image: [
    `${site.url}/assets/background.webp`,
    `${site.url}/assets/banner.webp`,
    `${site.url}/assets/principa.webp`
  ],
  logo: `${site.url}/assets/logopousada.webp`,
  priceRange: '$$',
  currenciesAccepted: 'BRL',
  paymentAccepted: 'Dinheiro, Transferência bancária, PIX',
  checkinTime: site.checkIn,
  checkoutTime: site.checkOut,
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    addressCountry: site.address.country
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: site.geo.latitude,
    longitude: site.geo.longitude
  },
  areaServed: {
    '@type': 'Place',
    name: 'Lumiar, Nova Friburgo, Rio de Janeiro'
  },
  amenityFeature: site.amenities.map((name) => ({
    '@type': 'LocationFeatureSpecification',
    name,
    value: true
  })),
  sameAs: [site.instagram, site.facebook],
  hasMap: site.mapsLink
}

/** Schema.org BreadcrumbList para páginas internas. */
export const breadcrumbJsonLd = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: `${site.url}${item.path}`
  }))
})

export default useSeo

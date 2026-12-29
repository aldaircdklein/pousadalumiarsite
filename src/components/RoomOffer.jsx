import { ButtonAnchor } from './Button.jsx'
import { site } from '../data/site.js'
import {
  IconAirConditioning,
  IconArrowRight,
  IconBed,
  IconCoffee,
  IconParking,
  IconTv,
  IconWhatsApp,
  IconWifi
} from './icons.jsx'
import AmenityTag from './AmenityTag.jsx'
import { SecondaryAction } from '../pages/Page.styles.js'
import {
  OfferActions,
  OfferAside,
  OfferBadge,
  OfferBody,
  OfferCard,
  OfferList,
  OfferPrice,
  OfferPriceLabel,
  OfferPriceNote,
  OfferText,
  OfferTitle
} from './RoomOffer.styles.js'

/** Atributos de microdados (Schema.org Offer) para o preço — reforço de SEO. */
const offerMicrodata = {
  itemScope: true,
  itemType: 'https://schema.org/Offer',
  itemProp: 'offers'
}

/**
 * Anúncio de quarto para reserva — seção sem imagem.
 * Exibe o preço a partir de R$ 250,00 e a ressalva legal em texto menor.
 *
 * @param {string}  [title]   Título da seção (h2). Aceita JSX com <em>.
 * @param {string}  [text]    Texto descritivo do quarto.
 * @param {Array}   [highlights] Lista de comodidades exibida em checklist.
 * @param {string}  [ctaLabel] Texto do botão principal (WhatsApp).
 * @param {boolean} [showReserveLink] Exibe também o link "ver informações de reserva".
 */
export default function RoomOffer({
  eyebrow = 'Quartos para reserva',
  title: Title = <>Quartos para reserva <em>a partir de R$ 250</em></>,
  text =
    'Acomodações aconchegantes no centro de Lumiar, com enxoval caprichado e wi-fi. Consulte a disponibilidade para as suas datas e reserve diretamente com a nossa central.',
  highlights = [
    { icon: IconCoffee, label: 'Café da manhã incluso' },
    { icon: IconWifi, label: 'Wi-Fi gratuito' },
  ],
  ctaLabel = 'Consultar disponibilidade',
  showReserveLink = true
}) {
  return (
    <OfferCard {...offerMicrodata} aria-label="Anúncio de quarto para reserva">
      <OfferAside>
        <OfferBadge>
          <IconBed size={13} /> Reserva direta
        </OfferBadge>

        <OfferPriceLabel>Diária a partir de</OfferPriceLabel>

        <OfferPrice>
          <span className="currency">R$</span>
          <span className="value" itemProp="price" content="250.00">
            250,00
          </span>
          <span className="period">/ diária</span>
        </OfferPrice>
        <meta itemProp="priceCurrency" content="BRL" />

        <OfferPriceNote>
          * Valor mediante a disponibilidade do quarto e segundo características informadas
          durante o contato com a equipe de reserva da pousada.
        </OfferPriceNote>
      </OfferAside>

      <OfferBody>
        <OfferTitle>{Title}</OfferTitle>

        <OfferText>{text}</OfferText>

        {highlights.length > 0 && (
          <OfferList>
            {highlights.map(({ icon: Icon, label, partial }) => (
              <li key={label}>
                <Icon size={15} />
                <span>
                  {label}
                  {partial && <AmenityTag />}
                </span>
              </li>
            ))}
          </OfferList>
        )}

        <OfferActions>
          <ButtonAnchor href={site.whatsappMessage} target="_blank" rel="noopener noreferrer">
            <IconWhatsApp size={17} /> {ctaLabel}
          </ButtonAnchor>
          {showReserveLink && (
            <SecondaryAction href="/reserva.html">
              Informações de reserva <IconArrowRight size={15} />
            </SecondaryAction>
          )}
        </OfferActions>
      </OfferBody>
    </OfferCard>
  )
}

import { useEffect, useRef, useState } from 'react'
import { IconCheck, IconCopy, IconQrCode } from './icons.jsx'
import {
  CopyButton,
  CopyInput,
  CopyRow,
  PixBadge,
  PixBody,
  PixCard,
  PixFieldLabel,
  PixHolder,
  PixNote,
  PixText,
  PixTitle,
  QrBox
} from './PixPayment.styles.js'

/** Chave PIX "copia e cola" (padrão EMV do Banco Central) da Pousada Lumiar. */
export const pixKey =
  '00020126360014BR.GOV.BCB.PIX0114+55229987906215204000053039865802BR5901N6001C62070503***6304E57C'

/** Titular da conta que recebe o PIX — nome parcialmente abreviado. */
export const pixHolder = 'MARIA APARECIDA E. WENDEROSCK KNUPP'

/**
 * Bloco de pagamento via PIX: QR Code + chave copia e cola (input bloqueado)
 * + botão "Copiar chave" + titular do recebimento.
 */
export default function PixPayment({ tone = 'white', title = 'Pague o sinal da reserva com PIX' }) {
  const [copied, setCopied] = useState(false)
  const inputRef = useRef(null)
  const timeoutRef = useRef(null)

  useEffect(() => () => clearTimeout(timeoutRef.current), [])

  const handleCopy = async () => {
    const value = inputRef.current?.value ?? pixKey
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value)
      } else {
        // Fallback para navegadores/contextos sem Clipboard API (ex.: http)
        const input = inputRef.current
        input?.select()
        document.execCommand('copy')
        input?.setSelectionRange(0, 0)
      }
      setCopied(true)
      clearTimeout(timeoutRef.current)
      timeoutRef.current = setTimeout(() => setCopied(false), 2200)
    } catch {
      // Se a cópia automática for bloqueada, seleciona o texto para cópia manual
      inputRef.current?.select()
    }
  }

  return (
    <PixCard $tone={tone} aria-label="Pagamento via PIX">
      <QrBox>
        <img
          src="/assets/qrcode-pix.webp"
          alt="QR Code PIX da Pousada Lumiar para pagamento do sinal da reserva"
          width="220"
          height="220"
          loading="lazy"
          decoding="async"
        />
        <figcaption>
          <IconQrCode size={13} /> Escaneie o QR Code
        </figcaption>
      </QrBox>

      <PixBody>
        <PixBadge>
          <IconQrCode size={13} /> Pagamento via PIX
        </PixBadge>

        {title && <PixTitle>{title}</PixTitle>}
        <PixText>
          Escaneie o QR Code com o app do seu banco ou copie a chave abaixo e pague o depósito de
          50% para garantir a sua vaga. O PIX é instantâneo e a confirmação é imediata.
        </PixText>

        <div>
          <PixFieldLabel htmlFor="pix-copia-e-cola">Chave PIX copia e cola</PixFieldLabel>
          <CopyRow>
            <CopyInput
              id="pix-copia-e-cola"
              ref={inputRef}
              type="text"
              value={pixKey}
              readOnly
              aria-label="Chave PIX copia e cola da Pousada Lumiar"
              onFocus={(e) => e.target.select()}
            />
            <CopyButton type="button" $copied={copied} onClick={handleCopy}>
              {copied ? <IconCheck size={16} /> : <IconCopy size={16} />}
              {copied ? 'Chave copiada' : 'Copiar chave'}
            </CopyButton>
          </CopyRow>
          <span className="sr-only" role="status" aria-live="polite">
            {copied ? 'Chave PIX copiada para a área de transferência.' : ''}
          </span>
        </div>

        <PixHolder>
          <strong>Titular do recebimento:</strong> {pixHolder}
        </PixHolder>

        <PixNote>
          Ao concluir o pagamento, envie o comprovante pelo WhatsApp para confirmarmos a sua
          reserva. Também aceitamos depósito em conta bancária e combinamos as demais condições de
          pagamento durante o atendimento.
        </PixNote>
      </PixBody>
    </PixCard>
  )
}

export const WHATSAPP_NUMBER = '01641026143'
export const WHATSAPP_INTL = '8801641026143'

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(message)}`
}

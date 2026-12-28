export const WHATSAPP_NUMBER = '919834009898'
export const WHATSAPP_DISPLAY_NUMBER = '+91 98340 09898'

export function getWhatsAppUrl(message = 'Hi Forma Studio, I would like to enquire about an interior design project.') {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

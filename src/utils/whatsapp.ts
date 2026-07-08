export const OWNER_WHATSAPP_NUMBER = '918903713278' // TODO: replace with real number (country code, no +)
export const OWNER_PHONE_DISPLAY = '+918903713278'
export const OWNER_EMAIL = 'stay@kodaicottage.com'

export interface BookingDetails {
  room?: string
  checkIn?: string
  checkOut?: string
  adults?: string | number
  children?: string | number
  name?: string
  phone?: string
}

export function buildWhatsAppBookingMessage(details: BookingDetails): string {
  const lines = [
    'Hello,',
    'I would like to book a room.',
    '',
    `Room: ${details.room ?? ''}`,
    `Check-In: ${details.checkIn ?? ''}`,
    `Check-Out: ${details.checkOut ?? ''}`,
    `Adults: ${details.adults ?? ''}`,
    `Children: ${details.children ?? ''}`,
    `Name: ${details.name ?? ''}`,
    `Phone: ${details.phone ?? ''}`,
    '',
    'Please let me know the availability.',
    '',
    'Thank you.',
  ]
  return lines.join('\n')
}

export function getWhatsAppLink(details?: BookingDetails): string {
  const message = details
    ? buildWhatsAppBookingMessage(details)
    : 'Hello, I would like to know more about Kodai Cottage availability.'
  return `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const OWNER_WHATSAPP_NUMBER = '916383330469' // (country code, no +)
export const OWNER_PHONE_DISPLAY = '+91 63833 30469'
export const OWNER_EMAIL = 'info@raamuholidays.com'
export const ADDRESS = '23/2C-1, G. Carmelpuram Main Road, Kodaikanal, Tamil Nadu - 624101'

export interface BookingDetails {
  room?: string
  checkIn?: string
  checkOut?: string
  adults?: string | number
  children?: string | number
  name?: string
  phone?: string
  nights?: number
}

export function calculateNights(checkIn?: string, checkOut?: string): number {
  if (!checkIn || !checkOut) return 0
  const start = new Date(checkIn)
  const end = new Date(checkOut)
  const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))
  return diff > 0 ? diff : 0
}

export function buildWhatsAppBookingMessage(details: BookingDetails): string {
  const nights = details.nights ?? calculateNights(details.checkIn, details.checkOut)

  const lines = [
    'Hello,',
    'I would like to book a room.',
    '',
    `Room: ${details.room ?? ''}`,
    `Check-In: ${details.checkIn ?? ''}`,
    `Check-Out: ${details.checkOut ?? ''}`,
    ...(nights > 0 ? [`Nights: ${nights}`] : []),
    `Adults: ${details.adults ?? ''}`,
    `Children: ${details.children ?? ''}`,
    `Name: ${details.name ?? ''}`,
    `Phone: ${details.phone ?? ''}`,
  ]

  lines.push('', 'Please confirm availability and share the rates and QR code / payment details to complete the booking.', '', 'Thank you.')

  return lines.join('\n')
}

export function getWhatsAppLink(details?: BookingDetails): string {
  const message = details
    ? buildWhatsAppBookingMessage(details)
    : 'Hello, I would like to know more about Raamu Holidays availability.'
  return `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
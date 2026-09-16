export const OWNER_WHATSAPP_NUMBER = '916383330469' // TODO: replace with real number (country code, no +)
export const OWNER_PHONE_DISPLAY = '+91 63833 30469'
export const OWNER_PHONE_DISPLAY_2 = '+91 86676 17267'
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
  pricePerNight?: number
  totalAmount?: number
}

function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`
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
  const hasAmount = !!details.pricePerNight && nights > 0
  const totalAmount = details.totalAmount ?? (hasAmount ? (details.pricePerNight as number) * nights : undefined)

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

  if (hasAmount && totalAmount !== undefined) {
    lines.push(
      '',
      `Rate: ${formatINR(details.pricePerNight as number)} x ${nights} night${nights > 1 ? 's' : ''}`,
      `Total Amount: ${formatINR(totalAmount)}`,
    )
  }

  lines.push('', 'Please confirm availability and share the QR code / payment details to complete the booking.', '', 'Thank you.')

  return lines.join('\n')
}

export function getWhatsAppLink(details?: BookingDetails): string {
  const message = details
    ? buildWhatsAppBookingMessage(details)
    : 'Hello, I would like to know more about Raamu Holidays availability.'
  return `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
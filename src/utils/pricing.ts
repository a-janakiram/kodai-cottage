import type { Room } from '../data/rooms'

export const formatINR = (amount: number) => `₹${amount.toLocaleString('en-IN')}`

// A night is a "weekend" night when the stay for that night starts on a Friday or Saturday.
function isWeekendNight(date: Date): boolean {
  const day = date.getDay()
  return day === 5 || day === 6
}

function parseDate(value: string): Date | null {
  const [y, m, d] = value.split('-').map(Number)
  if (!y || !m || !d) return null
  return new Date(y, m - 1, d)
}

export interface StayQuote {
  nights: number
  weekdayNights: number
  weekendNights: number
  total: number
}

export function quoteStay(room: Pick<Room, 'price'>, checkIn?: string, checkOut?: string): StayQuote | null {
  if (!checkIn || !checkOut) return null
  const start = parseDate(checkIn)
  const end = parseDate(checkOut)
  if (!start || !end || end <= start) return null

  let weekdayNights = 0
  let weekendNights = 0
  for (const d = new Date(start); d < end; d.setDate(d.getDate() + 1)) {
    if (isWeekendNight(d)) weekendNights++
    else weekdayNights++
  }

  return {
    nights: weekdayNights + weekendNights,
    weekdayNights,
    weekendNights,
    total: weekdayNights * room.price.weekday + weekendNights * room.price.weekend,
  }
}

export function describeQuote(room: Pick<Room, 'price'>, quote: StayQuote): string[] {
  const lines: string[] = []
  if (quote.weekdayNights > 0) {
    lines.push(`${quote.weekdayNights} night${quote.weekdayNights > 1 ? 's' : ''} (Sun-Thu) x ${formatINR(room.price.weekday)}`)
  }
  if (quote.weekendNights > 0) {
    lines.push(`${quote.weekendNights} night${quote.weekendNights > 1 ? 's' : ''} (Fri & Sat) x ${formatINR(room.price.weekend)}`)
  }
  return lines
}

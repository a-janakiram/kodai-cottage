import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { motion, AnimatePresence } from 'framer-motion'
import { FiArrowLeft, FiCheckCircle } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { getWhatsAppLink, calculateNights } from '../../utils/whatsapp'
import { describeQuote, formatINR, quoteStay } from '../../utils/pricing'
import { rooms } from '../../data/rooms'
import type { Room } from '../../data/rooms'

interface BookingFormValues {
  name: string
  phone: string
  email: string
  roomId: string
  checkIn: string
  checkOut: string
  adults: string
  children: string
  message: string
}

interface BookingFormProps {
  room?: Room
  onBack?: () => void
}

export default function BookingForm({ room, onBack }: BookingFormProps) {
  const [submitted, setSubmitted] = useState(false)
  const [submittedValues, setSubmittedValues] = useState<BookingFormValues | null>(null)
  const showRoomPicker = !room

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues>({
    defaultValues: { adults: '2', children: '0', roomId: rooms[0].id },
  })

  const watchedRoomId = watch('roomId')
  const watchedCheckIn = watch('checkIn')
  const watchedCheckOut = watch('checkOut')

  const effectiveRoom = room ?? rooms.find((r) => r.id === watchedRoomId)
  const effectiveRoomName = effectiveRoom?.name

  const quote = useMemo(
    () => (effectiveRoom ? quoteStay(effectiveRoom, watchedCheckIn, watchedCheckOut) : null),
    [effectiveRoom, watchedCheckIn, watchedCheckOut],
  )
  const totalAmount = quote?.total

  const onSubmit = async (data: BookingFormValues) => {
    // In production this posts to an API endpoint or EmailJS.
    // Simulated here so the flow can be demoed end-to-end.
    await new Promise((resolve) => setTimeout(resolve, 900))
    setSubmittedValues(data)
    setSubmitted(true)
  }

  if (submitted && submittedValues) {
    const finalNights = calculateNights(submittedValues.checkIn, submittedValues.checkOut)
    const finalRoom = room ?? rooms.find((r) => r.id === submittedValues.roomId)
    const finalRoomName = finalRoom?.name
    const finalQuote = finalRoom ? quoteStay(finalRoom, submittedValues.checkIn, submittedValues.checkOut) : null
    const finalTotal = finalQuote?.total
    const finalRateLines = finalRoom && finalQuote ? describeQuote(finalRoom, finalQuote) : []

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center py-6 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.1 }}
        >
          <FiCheckCircle size={56} style={{ color: 'var(--color-gold)' }} />
        </motion.div>
        <h4 className="font-display text-2xl mt-4" style={{ color: 'var(--color-forest)' }}>
          Enquiry sent
        </h4>
        <p className="mt-2 max-w-sm text-sm" style={{ color: 'var(--color-ink-soft)' }}>
          We've received your booking request for {finalRoomName ?? 'Raamu Holidays'}. Send it on
          WhatsApp to confirm instantly — the owner will reply with a QR code to complete payment for
          the amount below.
        </p>

        {finalTotal !== undefined && (
          <div className="mt-5 w-full max-w-xs rounded-2xl bg-white/70 p-4 text-left text-sm">
            {finalRateLines.map((line) => (
              <div key={line} className="flex justify-between" style={{ color: 'var(--color-ink-soft)' }}>
                <span>{line}</span>
              </div>
            ))}
            <div className="mt-1 flex justify-between font-heading font-semibold" style={{ color: 'var(--color-forest)' }}>
              <span>Total Amount</span>
              <span>₹{finalTotal.toLocaleString('en-IN')}</span>
            </div>
          </div>
        )}

        
    <a href={getWhatsAppLink({
            room: finalRoomName,
            checkIn: submittedValues.checkIn,
            checkOut: submittedValues.checkOut,
            adults: submittedValues.adults,
            children: submittedValues.children,
            name: submittedValues.name,
            phone: submittedValues.phone,
            nights: finalNights,
            rateLines: finalRateLines,
            totalAmount: finalTotal,
          })}
          target="_blank"
          rel="noreferrer"
          className="mt-6 flex items-center gap-2 rounded-full px-6 py-3 font-heading text-sm font-semibold text-white transition-transform hover:scale-105"
          style={{ background: '#25D366' }}
        >
          <FaWhatsapp size={18} /> Send Details &amp; Get QR Code on WhatsApp
        </a>
      </motion.div>
    )
  }

  return (
    <div>
      <div className="flex items-center gap-2">
        {onBack && (
          <button
            onClick={onBack}
            aria-label="Back to room details"
            className="grid h-8 w-8 place-items-center rounded-full bg-white/70 hover:bg-white transition-colors"
          >
            <FiArrowLeft size={16} />
          </button>
        )}
        <h4 className="font-display text-2xl" style={{ color: 'var(--color-forest)' }}>
          {effectiveRoomName ? `Book ${effectiveRoomName}` : 'Booking Enquiry'}
        </h4>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-5 grid gap-4 sm:grid-cols-2">
        {showRoomPicker && (
          <Field label="Room" full>
            <select {...register('roomId', { required: true })} className="form-input">
              {rooms.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name} — from {formatINR(r.price.weekday)}/night
                </option>
              ))}
            </select>
          </Field>
        )}

        <Field label="Full Name" error={errors.name?.message}>
          <input
            {...register('name', { required: 'Name is required' })}
            className="form-input"
            placeholder="Your name"
          />
        </Field>
        <Field label="Phone Number" error={errors.phone?.message}>
          <input
            {...register('phone', { required: 'Phone number is required' })}
            className="form-input"
            placeholder="+91 98765 43210"
          />
        </Field>
        <Field label="Email" error={errors.email?.message} full>
          <input
            type="email"
            {...register('email', { required: 'Email is required' })}
            className="form-input"
            placeholder="you@example.com"
          />
        </Field>
        <Field label="Check In" error={errors.checkIn?.message}>
          <input type="date" {...register('checkIn', { required: 'Required' })} className="form-input" />
        </Field>
        <Field label="Check Out" error={errors.checkOut?.message}>
          <input type="date" {...register('checkOut', { required: 'Required' })} className="form-input" />
        </Field>
        <Field label="Adults">
          <input type="number" min={1} {...register('adults')} className="form-input" />
        </Field>
        <Field label="Children">
          <input type="number" min={0} {...register('children')} className="form-input" />
        </Field>
        <Field label="Special Request" full>
          <textarea {...register('message')} rows={3} className="form-input resize-none" placeholder="Anything we should know?" />
        </Field>

        <AnimatePresence>
          {totalAmount !== undefined && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="sm:col-span-2 overflow-hidden rounded-2xl"
              style={{ background: 'rgba(201,162,39,0.12)' }}
            >
              <div className="flex items-start justify-between gap-4 p-4 text-sm">
                <span className="space-y-0.5" style={{ color: 'var(--color-ink-soft)' }}>
                  {effectiveRoom &&
                    quote &&
                    describeQuote(effectiveRoom, quote).map((line) => <span key={line} className="block">{line}</span>)}
                </span>
                <span className="shrink-0 font-heading text-base font-semibold" style={{ color: 'var(--color-forest)' }}>
                  Total ₹{totalAmount.toLocaleString('en-IN')}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          whileTap={{ scale: 0.97 }}
          type="submit"
          disabled={isSubmitting}
          className="btn-luxury sm:col-span-2 mt-1 rounded-full px-6 py-3 font-heading text-sm font-semibold tracking-wide disabled:opacity-70"
        >
          <span>{isSubmitting ? 'Sending…' : 'Submit Enquiry'}</span>
        </motion.button>
      </form>
    </div>
  )
}

function Field({
  label,
  children,
  error,
  full,
}: {
  label: string
  children: React.ReactNode
  error?: string
  full?: boolean
}) {
  return (
    <div className={full ? 'sm:col-span-2' : ''}>
      <label className="mb-1.5 block text-xs font-heading font-medium tracking-wide" style={{ color: 'var(--color-bark)' }}>
        {label}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1 text-xs text-red-600"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
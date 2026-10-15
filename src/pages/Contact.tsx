import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPhone, FiMail, FiChevronDown, FiCheck, FiMapPin } from "react-icons/fi";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import SectionHeading from "../components/shared/SectionHeading";
import BookingForm from "../components/shared/BookingForm";
import {
  getWhatsAppLink,
  OWNER_EMAIL,
  OWNER_PHONE_DISPLAY,
  OWNER_WHATSAPP_NUMBER,
} from "../utils/whatsapp";

const FAQS: { q: string; a?: string; sections?: { title?: string; items: string[] }[] }[] = [
  {
    q: "What is included in your booking?",
    sections: [
      {
        items: [
          "Booked room with private valley‑view balcony",
          "24/7 hot water facility in bathroom",
          "Free Wi‑Fi access",
          "Complimentary breakfast",
          "RO‑purified drinking water",
          "Hot drinking water available upon request",
          "Electric kettle available upon request",
        ],
      },
    ],
  },
  {
    q: "Which optional services are available?",
    sections: [
      {
        title: "Optional Services (Additional Charges Apply)",
        items: [
          "5‑litre mineral water bottle",
          "Extra bed",
          "Campfire arrangement",
          "Guided sightseeing taxi service",
          "BBQ grill rental with charcoal",
          "Home‑style lunch/dinner packages",
          "Birthday/anniversary decoration packages",
          "Packed lunch for travellers",
          "Picnic basket service (Sandwich + juice + fruits)",
          "Trekking guide tie‑up",
        ],
      },
    ],
  },
  {
    q: "What is the check-in and check-out time?",
    a: "Check-in begins at 12:00 PM and check-out is by 10:00 AM. Early check-in or late check-out can be arranged upon request, subject to room availability.",
  },
  {
    q: "Do you provide pickup from the bus stand or Kodai Road station?",
    a: "Yes - Pickup service is available from the kodaikanal bus stand and the nearest busstop or railway station for an additional charge. Guests are requested to inform us at least 1 day prior to their arrival to arrange the pickup.",
  },
  {
    q: "Is food included in the room price?",
    a: "Each room booking includes complimentary breakfast. Guests may order lunch, dinner, or BBQ separately. Please note that all meals are prepared fresh upon order, so guests are kindly requested to pre book their meal at least 2 hours before the intended serving time.",
  },
  {
    q: "Can you arrange sightseeing and trekking guides?",
    a: "Yes, our team personally guides or arranges trusted local guides for Coaker\u2019s Walk, Pillar Rocks, and the Vattakanal trails.",
  },
  {
    q: "Is the property suitable for families with children?",
    a: "Properties and homestays under Raamu Holidays are fully suitable for families with children and infants. We also provide complimentary access to our kitchen so parents can prepare fresh food for infants whenever needed.",
  },
];

export default function Contact() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="pt-28 pb-24" style={{ background: "var(--color-cream)" }}>
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <SectionHeading
          eyebrow="Contact & Booking"
          title="Let's plan your stay"
          description="Send a booking enquiry, message us on WhatsApp, or call directly — we usually reply within the hour."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-5">
          {/* Booking form */}
          <div className="lg:col-span-3">
            <div className="glass-card rounded-3xl p-6 md:p-8">
              <BookingForm />
            </div>
          </div>

          {/* Contact details */}
          <div className="flex flex-col gap-6 lg:col-span-2">
            <div
              className="rounded-3xl bg-white p-6"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <p
                className="font-heading text-sm font-semibold tracking-wide"
                style={{ color: "var(--color-forest)" }}
              >
                Contact Details
              </p>
              {/* <div className="mt-4 flex items-center gap-3">
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&auto=format&fit=crop"
                  alt="Property owner"
                  className="h-14 w-14 rounded-full object-cover"
                />
                <div>
                  <p className="font-display text-lg" style={{ color: 'var(--color-ink)' }}>Purusoth</p>
                  <p className="text-xs" style={{ color: 'var(--color-ink-soft)' }}>Owner, Raamu Holidays</p>
                </div>
              </div> */}

              <ul
                className="mt-6 space-y-3 text-sm"
                style={{ color: "var(--color-ink-soft)" }}
              >
                {/* <li className="flex items-start gap-2">
                  <FiMapPin
                    className="mt-0.5 shrink-0"
                    style={{ color: "var(--color-bark)" }}
                  />
                  {ADDRESS}
                </li> */}
                <li className="flex items-center gap-2">
                  <FiPhone style={{ color: "var(--color-bark)" }} />{" "}
                  {OWNER_PHONE_DISPLAY}
                </li>
                <li className="flex items-center gap-2">
                  <FiMail style={{ color: "var(--color-bark)" }} />{" "}
                  {OWNER_EMAIL}
                </li>
              </ul>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-heading font-semibold text-white"
                  style={{ background: "#25D366" }}
                >
                  <FaWhatsapp /> WhatsApp
                </a>
                <a
                  href={`tel:+${OWNER_WHATSAPP_NUMBER}`}
                  className="flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-heading font-semibold"
                  style={{
                    borderColor: "var(--color-forest)",
                    color: "var(--color-forest)",
                  }}
                >
                  <FiPhone /> Call
                </a>
                <a
                  href="https://www.instagram.com/raamuholidays?stkn=MXcwbTd1aHFiOG9wcg=="
                  target="_blank"
                  rel="noreferrer"
                  className="grid h-10 w-10 place-items-center rounded-full"
                  style={{ background: "rgba(22,51,43,0.08)" }}
                >
                  <FaInstagram style={{ color: "var(--color-forest)" }} />
                </a>
                {/* <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="grid h-10 w-10 place-items-center rounded-full"
                  style={{ background: "rgba(22,51,43,0.08)" }}
                >
                  <FaFacebook style={{ color: "var(--color-forest)" }} />
                </a> */}
              </div>
            </div>

            <div
              className="overflow-hidden rounded-3xl"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <iframe
                title="Raamu Holidays location map"
                src="https://www.google.com/maps?q=Raamu+Residency,+23/2C-1G,+Karmelpuram+Main+Road,+Kodaikanal,+Tamil+Nadu+624101,+India&ftid=0x3b07672366fd5795:0x6b9231fb68447464&output=embed"
                width="100%"
                height="280"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a
              href="https://maps.app.goo.gl/EBvoUwRQpoASMxHs9?g_st=ic"
              target="_blank"
              rel="noreferrer"
              className="-mt-3 flex items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-sm font-heading font-semibold"
              style={{ borderColor: "var(--color-forest)", color: "var(--color-forest)" }}
            >
              <FiMapPin /> Open in Google Maps
            </a>
          </div>
        </div>

        {/* FAQs */}
        <div className="mt-24">
          <SectionHeading
            eyebrow="FAQs"
            title="Good questions to ask before booking"
          />
          <div
            className="mx-auto mt-10 max-w-2xl divide-y"
            style={{ borderColor: "rgba(22,51,43,0.1)" }}
          >
            {FAQS.map((faq, i) => (
              <div
                key={faq.q}
                className="py-4"
                style={{
                  borderTop: i === 0 ? "none" : "1px solid rgba(22,51,43,0.1)",
                }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span
                    className="font-heading text-sm font-medium md:text-base"
                    style={{ color: "var(--color-forest)" }}
                  >
                    {faq.q}
                  </span>
                  <motion.span
                    animate={{ rotate: openFaq === i ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <FiChevronDown style={{ color: "var(--color-bark)" }} />
                  </motion.span>
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden pt-3 text-sm leading-relaxed"
                      style={{ color: "var(--color-ink-soft)" }}
                    >
                      {faq.a && <p>{faq.a}</p>}
                      {faq.sections?.map((section, si) => (
                        <div key={si}>
                          {section.title && (
                            <p
                              className="mb-2 font-heading font-semibold"
                              style={{ color: "var(--color-forest)" }}
                            >
                              {section.title}
                            </p>
                          )}
                          <ul className="space-y-1.5">
                            {section.items.map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <FiCheck
                                  className="mt-1 shrink-0"
                                  style={{ color: "var(--color-gold)" }}
                                />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

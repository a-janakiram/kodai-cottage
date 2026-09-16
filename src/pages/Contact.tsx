import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMapPin, FiPhone, FiMail, FiChevronDown } from "react-icons/fi";
import { FaWhatsapp, FaInstagram, FaFacebook } from "react-icons/fa";
import SectionHeading from "../components/shared/SectionHeading";
import BookingForm from "../components/shared/BookingForm";
import {
  getWhatsAppLink,
  OWNER_EMAIL,
  OWNER_PHONE_DISPLAY,
  OWNER_PHONE_DISPLAY_2,
  OWNER_WHATSAPP_NUMBER,
  ADDRESS,
} from "../utils/whatsapp";

const FAQS = [
  {
    q: "What is the check-in and check-out time?",
    a: "Check-in is from 12:00 PM and check-out is by 10:00 AM. Early check-in can be arranged on request, subject to availability.",
  },
  {
    q: "Do you provide pickup from the bus stand or Kodai Road station?",
    a: "Yes — pickups from Kodaikanal bus stand, Kodai Road railway station, or Madurai airport can be arranged in advance for an additional charge.",
  },
  {
    q: "Is food included in the room price?",
    a: "Most rooms include breakfast. Lunch, dinner, and campfire BBQ can be added when you book, or requested once you arrive.",
  },
  {
    q: "Can you arrange sightseeing and trekking guides?",
    a: "Yes, our team personally guides or arranges trusted local guides for Coaker\u2019s Walk, Pillar Rocks, and the Vattakanal trails.",
  },
  {
    q: "Is the property suitable for families with children?",
    a: "Yes, the Pinewood Family Cottage and Birchwood Room are both set up for families, with extra beds available on request.",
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
                  <FiPhone style={{ color: "var(--color-bark)" }} />{" "}
                  {OWNER_PHONE_DISPLAY_2}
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
                src="https://www.google.com/maps?q=Kodaikanal,Tamil+Nadu&output=embed"
                width="100%"
                height="280"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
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
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden pt-3 text-sm leading-relaxed"
                      style={{ color: "var(--color-ink-soft)" }}
                    >
                      {faq.a}
                    </motion.p>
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

import { Link } from "react-router-dom";
import {
  FiInstagram,
  FiFacebook,
  FiMail,
  FiPhone,
  FiMapPin,
} from "react-icons/fi";
import {
  OWNER_EMAIL,
  OWNER_PHONE_DISPLAY,
  OWNER_PHONE_DISPLAY_2,
  ADDRESS,
} from "../../utils/whatsapp";

export default function Footer() {
  return (
    <footer
      className="relative pt-20"
      style={{
        background: "var(--color-forest-deep)",
        color: "var(--color-cream)",
      }}
    >
      <div className="mx-auto max-w-7xl px-5 pb-10 md:px-10">
        <div className="grid gap-12 md:grid-cols-4">
          <div>
            <h3 className="font-display text-2xl">Raamu Holidays</h3>
            <p
              className="mt-3 text-sm leading-relaxed"
              style={{ color: "rgba(246,243,234,0.65)" }}
            >
              A quiet hillside stay above Kodaikanal — pine forests, wood fires,
              and mist rolling in every evening.
            </p>
            <div className="mt-5 flex gap-3">
              <SocialIcon
                href="https://www.instagram.com/raamuholidays?stkn=MXcwbTd1aHFiOG9wcg=="
                icon={<FiInstagram size={16} />}
              />
              {/* <SocialIcon
                href="https://facebook.com"
                icon={<FiFacebook size={16} />}
              /> */}
            </div>
          </div>

          <div>
            <p
              className="font-heading text-sm font-semibold tracking-wide"
              style={{ color: "var(--color-gold-light)" }}
            >
              Explore
            </p>
            <ul
              className="mt-4 space-y-2.5 text-sm"
              style={{ color: "rgba(246,243,234,0.75)" }}
            >
              <li>
                <Link to="/rooms" className="hover:text-white">
                  Rooms
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-white">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/food-travel" className="hover:text-white">
                  Food & Travel
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white">
                  Contact & Booking
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p
              className="font-heading text-sm font-semibold tracking-wide"
              style={{ color: "var(--color-gold-light)" }}
            >
              Contact
            </p>
            <ul
              className="mt-4 space-y-3 text-sm"
              style={{ color: "rgba(246,243,234,0.75)" }}
            >
              <li className="flex items-start gap-2">
                <FiMapPin className="mt-0.5 shrink-0" />
                {ADDRESS}
              </li>
              <li className="flex items-center gap-2">
                <FiPhone className="shrink-0" /> {OWNER_PHONE_DISPLAY}
              </li>
              <li className="flex items-center gap-2">
                <FiPhone className="shrink-0" /> {OWNER_PHONE_DISPLAY_2}
              </li>
              <li className="flex items-center gap-2">
                <FiMail className="shrink-0" /> {OWNER_EMAIL}
              </li>
            </ul>
          </div>

          <div>
            <p
              className="font-heading text-sm font-semibold tracking-wide"
              style={{ color: "var(--color-gold-light)" }}
            >
              Stay in touch
            </p>
            <p
              className="mt-4 text-sm"
              style={{ color: "rgba(246,243,234,0.65)" }}
            >
              Occasional notes on off-season rates and mist forecasts. No spam.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-4 flex overflow-hidden rounded-full border"
              style={{ borderColor: "rgba(246,243,234,0.25)" }}
            >
              <input
                type="email"
                required
                placeholder="Your email"
                className="w-full bg-transparent px-4 py-2.5 text-sm outline-none placeholder:text-white/40"
              />
              <button
                type="submit"
                className="btn-luxury px-4 font-heading text-xs font-semibold"
              >
                <span>Join</span>
              </button>
            </form>
          </div>
        </div>

        <div
          className="mt-14 flex flex-col items-center justify-between gap-3 border-t pt-6 text-xs md:flex-row"
          style={{
            borderColor: "rgba(246,243,234,0.1)",
            color: "rgba(246,243,234,0.5)",
          }}
        >
          <p>
            © {new Date().getFullYear()} Raamu Holidays. All rights reserved.
          </p>
          <p>Designed for Raamu Holidays.</p>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ href, icon }: { href: string; icon: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="grid h-9 w-9 place-items-center rounded-full transition-colors hover:bg-white/15"
      style={{ background: "rgba(246,243,234,0.08)" }}
    >
      {icon}
    </a>
  );
}

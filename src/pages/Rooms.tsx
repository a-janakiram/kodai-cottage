import { useState } from "react";
import { motion } from "framer-motion";
import { FiUsers, FiArrowRight, FiCoffee } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { rooms } from "../data/rooms";
import type { Room } from "../data/rooms";
import RoomModal from "../components/shared/RoomModal";
import SectionHeading from "../components/shared/SectionHeading";
import ImagePlaceholder from "../components/shared/ImagePlaceholder";
import { getWhatsAppLink } from "../utils/whatsapp";
import StartingPriceTag from '../components/shared/StartingPriceTag'

export default function Rooms() {
  const [activeRoom, setActiveRoom] = useState<Room | null>(null);

  return (
    <div className="pt-28 pb-24" style={{ background: "var(--color-cream)" }}>
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <SectionHeading
          eyebrow="Our Rooms"
          title="Six rooms, six private balconies"
          description="Every room has its own dedicated valley-view balcony and includes breakfast — browse the details, then book directly or ask us on WhatsApp."
        />
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.9, duration: 0.7 }}
          className="mt-10 flex justify-center"
        >
          <StartingPriceTag variant="light" />
        </motion.div>
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {rooms.map((room, i) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              whileHover={{ y: -8 }}
              className="overflow-hidden rounded-3xl bg-white"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <button
                onClick={() => setActiveRoom(room)}
                className="block w-full text-left"
              >
                <div className="relative h-60 overflow-hidden">
                  {room.images[0] ? (
                    <motion.img
                      src={room.images[0]}
                      alt={room.name}
                      whileHover={{ scale: 1.08 }}
                      transition={{ duration: 0.7 }}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <ImagePlaceholder
                      label={`Room ${room.name} photo coming soon`}
                    />
                  )}
                </div>
                <div className="p-6">
                  <p className="eyebrow">{room.tagline}</p>
                  <h3
                    className="mt-1.5 font-display text-2xl"
                    style={{ color: "var(--color-forest)" }}
                  >
                    {room.name}
                  </h3>
                  <p
                    className="mt-2 line-clamp-2 text-sm leading-relaxed"
                    style={{ color: "var(--color-ink-soft)" }}
                  >
                    {room.description}
                  </p>
                  <div
                    className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm"
                    style={{ color: "var(--color-ink-soft)" }}
                  >
                    <span className="flex items-center gap-1.5">
                      <FiUsers /> {room.capacity}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <FiCoffee style={{ color: "var(--color-gold)" }} />{" "}
                      {room.foodIncluded}
                    </span>
                  </div>
                </div>
              </button>

              <div className="flex gap-2 px-6 pb-6">
                <button
                  onClick={() => setActiveRoom(room)}
                  className="btn-luxury flex flex-1 items-center justify-center gap-1.5 rounded-full py-2.5 font-heading text-xs font-semibold tracking-wide"
                >
                  <span className="flex items-center gap-1.5">
                    Book Now <FiArrowRight size={14} />
                  </span>
                </button>
                <a
                  href={getWhatsAppLink({ room: room.name })}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`WhatsApp about ${room.name}`}
                  className="grid aspect-square place-items-center rounded-full border px-3"
                  style={{ borderColor: "#25D366", color: "#128C4A" }}
                >
                  <FaWhatsapp size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <RoomModal room={activeRoom} onClose={() => setActiveRoom(null)} />
    </div>
  );
}

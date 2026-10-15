import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { galleryImages } from '../data/content'
import type { GalleryImage } from '../data/content'
import SectionHeading from '../components/shared/SectionHeading'
import ImagePlaceholder from '../components/shared/ImagePlaceholder'

const CATEGORIES: Array<GalleryImage['category'] | 'All'> = [
  'All',
  'Rooms',
  'Nature',
  'Food',
  'Campfire',
  'View',
  'Family',
  'Travel',
]

export default function Gallery() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  // "All" only shows real photos; a category with no photos yet shows its placeholder tiles.
  const filtered =
    filter === 'All' ? galleryImages.filter((g) => g.src) : galleryImages.filter((g) => g.category === filter)

  const openLightbox = (id: string) => {
    const idx = filtered.findIndex((g) => g.id === id)
    setLightboxIndex(idx)
  }

  const step = (dir: 1 | -1) => {
    if (lightboxIndex === null) return
    setLightboxIndex((lightboxIndex + dir + filtered.length) % filtered.length)
  }

  return (
    <div className="pt-28 pb-24" style={{ background: 'var(--color-cream)' }}>
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <SectionHeading
          eyebrow="Gallery"
          title="The property, in every season"
          description="Our rooms and their private balconies — more photos of the food, campfires and trails are coming soon."
        />

        <div className="mt-10 flex flex-wrap justify-center gap-2.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className="rounded-full px-4 py-2 font-heading text-xs font-semibold tracking-wide transition-colors"
              style={{
                background: filter === cat ? 'var(--color-forest)' : 'rgba(22,51,43,0.06)',
                color: filter === cat ? '#fff' : 'var(--color-forest)',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="mt-12 columns-2 gap-4 md:columns-3 lg:columns-4">
          <AnimatePresence>
            {filtered.map((img) => (
              <motion.button
                layout
                key={img.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
                onClick={() => openLightbox(img.id)}
                className="mb-4 block w-full overflow-hidden rounded-2xl"
              >
                {img.src ? (
                  <img src={img.src} alt={img.alt} className="w-full object-cover" loading="lazy" />
                ) : (
                  <ImagePlaceholder label={img.category} className="aspect-[4/3]" />
                )}
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4"
            onClick={() => setLightboxIndex(null)}
          >
            <button
              onClick={() => setLightboxIndex(null)}
              aria-label="Close"
              className="absolute top-6 right-6 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <FiX size={22} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); step(-1) }}
              aria-label="Previous image"
              className="absolute left-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 md:left-8"
            >
              <FiChevronLeft size={22} />
            </button>
            {filtered[lightboxIndex].src ? (
              <motion.img
                key={filtered[lightboxIndex].id}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                src={filtered[lightboxIndex].src}
                alt={filtered[lightboxIndex].alt}
                onClick={(e) => e.stopPropagation()}
                className="max-h-[85vh] max-w-[90vw] rounded-xl object-contain"
              />
            ) : (
              <div
                onClick={(e) => e.stopPropagation()}
                className="h-[60vh] w-[85vw] max-w-3xl overflow-hidden rounded-xl"
              >
                <ImagePlaceholder label={filtered[lightboxIndex].category} iconSize={64} />
              </div>
            )}
            <button
              onClick={(e) => { e.stopPropagation(); step(1) }}
              aria-label="Next image"
              className="absolute right-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 md:right-8"
            >
              <FiChevronRight size={22} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

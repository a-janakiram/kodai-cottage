import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { galleryImages } from '../../data/content'
import SectionHeading from '../shared/SectionHeading'
import ImagePlaceholder from '../shared/ImagePlaceholder'

const preview = galleryImages.slice(0, 6)

export default function GalleryPreview() {
  return (
    <section className="py-24 md:py-32" style={{ background: 'var(--color-mist)' }}>
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <SectionHeading eyebrow="Gallery" title="A glimpse before you arrive" />

        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4">
          {preview.map((img, i) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.07 }}
              className={`overflow-hidden rounded-2xl ${i === 0 || i === 3 ? 'row-span-2' : ''}`}
              style={{ aspectRatio: i === 0 || i === 3 ? '1/2' : '1/1' }}
            >
              {img.src ? (
                <motion.img
                  src={img.src}
                  alt={img.alt}
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className="h-full w-full object-cover"
                />
              ) : (
                <ImagePlaceholder label={img.category} />
              )}
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/gallery"
            className="btn-luxury inline-block rounded-full px-8 py-3.5 font-heading text-sm font-semibold tracking-wide"
          >
            <span>View Full Gallery</span>
          </Link>
        </div>
      </div>
    </section>
  )
}

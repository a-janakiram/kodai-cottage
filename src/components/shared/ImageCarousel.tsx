import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay, Keyboard } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

interface ImageCarouselProps {
  images: string[]
  alt: string
  // Full carousel (arrows, dots, swipe) vs. a passive auto-sliding preview for cards.
  interactive?: boolean
  delay?: number
  className?: string
}

export default function ImageCarousel({ images, alt, interactive = false, delay = 3500, className = '' }: ImageCarouselProps) {
  const multiple = images.length > 1

  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay, Keyboard]}
      loop={multiple}
      navigation={interactive && multiple}
      pagination={interactive && multiple ? { clickable: true, dynamicBullets: true } : false}
      keyboard={interactive ? { enabled: true } : false}
      allowTouchMove={interactive && multiple}
      autoplay={multiple ? { delay, disableOnInteraction: false, pauseOnMouseEnter: interactive } : false}
      className={`room-carousel h-full w-full ${className}`}
    >
      {images.map((src, i) => (
        <SwiperSlide key={src}>
          <img
            src={src}
            alt={`${alt} - photo ${i + 1}`}
            className="h-full w-full object-cover"
            loading={i === 0 ? 'eager' : 'lazy'}
            draggable={false}
          />
        </SwiperSlide>
      ))}
    </Swiper>
  )
}

import Hero from '../components/home/Hero'
import About from '../components/home/About'
import WhyChooseUs from '../components/home/WhyChooseUs'
import RoomShowcase from '../components/home/RoomShowcase'
import Facilities from '../components/home/Facilities'
import FoodExperience from '../components/home/FoodExperience'
import TravelGuidance from '../components/home/TravelGuidance'
import Testimonials from '../components/home/Testimonials'
import GalleryPreview from '../components/home/GalleryPreview'
import BookingCTA from '../components/home/BookingCTA'

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <WhyChooseUs />
      <RoomShowcase />
      <Facilities />
      <FoodExperience />
      <TravelGuidance />
      <Testimonials />
      <GalleryPreview />
      <BookingCTA />
    </>
  )
}

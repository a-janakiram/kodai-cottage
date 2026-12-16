import { rooms } from './rooms'
import { getOwnRoomImages } from './roomImages'

export interface Facility {
  id: string
  title: string
  icon: string
}

export const facilities: Facility[] = [
  { id: 'wifi', title: 'Free WiFi', icon: 'wifi' },
  { id: 'parking', title: 'Private Parking', icon: 'parking' },
  { id: 'campfire', title: 'Evening Campfire', icon: 'fire' },
  { id: 'hotwater', title: 'Hot Water', icon: 'water' },
  { id: 'view', title: 'Mountain View', icon: 'mountain' },
  { id: 'family', title: 'Family Friendly', icon: 'family' },
  { id: 'food', title: 'Home-style Food', icon: 'food' },
  { id: 'infant', title: 'Baby Kitchen Access', icon: 'infant' },
  { id: 'guide', title: 'Local Guide', icon: 'guide' },
  { id: 'support', title: '24/7 Support', icon: 'support' },
]

export interface Testimonial {
  id: string
  name: string
  location: string
  rating: number
  quote: string
  image: string
}

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Ananya Rao',
    location: 'Chennai',
    rating: 5,
    quote:
      'Woke up to fog rolling past the window and coffee already brewing downstairs. Closest we have come to a postcard actually being real.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300&auto=format&fit=crop',
  },
  {
    id: 't2',
    name: 'Karthik Iyer',
    location: 'Bangalore',
    rating: 5,
    quote:
      'The campfire dinner alone was worth the drive up. Staff arranged a sunrise point trip without us having to ask twice.',
    image: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=300&auto=format&fit=crop',
  },
  {
    id: 't3',
    name: 'Meera & Arjun',
    location: 'Coimbatore',
    rating: 5,
    quote:
      'Booked the Pinewood Cottage for a family trip with the kids and grandparents. Space, privacy, and food were all handled beautifully.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=300&auto=format&fit=crop',
  },
  {
    id: 't4',
    name: 'Priya Nair',
    location: 'Kochi',
    rating: 4,
    quote:
      'Quiet, well kept, and the owner personally checked in on us twice. Small property but every detail felt considered.',
    image: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=300&auto=format&fit=crop',
  },
]

export interface GalleryImage {
  id: string
  category: 'Rooms' | 'Nature' | 'Food' | 'Campfire' | 'View' | 'Family' | 'Travel'
  src?: string // omit until a real photo is available
  alt: string
}

const placeholderImages: GalleryImage[] = [
  { id: 'g2', category: 'Nature', alt: 'Pine forest in fog' },
  { id: 'g3', category: 'Food', alt: 'Traditional South Indian breakfast' },
  { id: 'g4', category: 'Campfire', alt: 'Evening campfire' },
  { id: 'g5', category: 'View', alt: 'Sunrise over the Palani hills' },
  { id: 'g6', category: 'Family', alt: 'Family on the garden lawn' },
  { id: 'g7', category: 'Travel', alt: "Coaker's Walk trail" },
  { id: 'g9', category: 'Nature', alt: 'Kodaikanal lake' },
  { id: 'g10', category: 'Food', alt: 'BBQ grill spread' },
  { id: 'g11', category: 'View', alt: 'Valley view from the property' },
  { id: 'g12', category: 'Campfire', alt: 'Guests around the fire pit' },
]

// Real room photos, interleaved so consecutive tiles show different rooms.
function buildRoomPhotos(): GalleryImage[] {
  const perRoom = rooms.map((room) => ({
    room,
    photos: getOwnRoomImages(room.id),
  }))
  const result: GalleryImage[] = []
  const longest = Math.max(0, ...perRoom.map((r) => r.photos.length))
  for (let i = 0; i < longest; i++) {
    for (const { room, photos } of perRoom) {
      if (photos[i]) {
        result.push({ id: `room-${room.id}-${i + 1}`, category: 'Rooms', src: photos[i], alt: `Room ${room.name} - photo ${i + 1}` })
      }
    }
  }
  return result
}

// Categories without photos yet keep a placeholder tile until images are added.
export const galleryImages: GalleryImage[] = [...buildRoomPhotos(), ...placeholderImages]

export interface Attraction {
  id: string
  name: string
  distance: string
  description: string
  icon: string
}


export const attractions: Attraction[] = [
  {
    id: 'a1',
    name: "Coaker's Walk",
    distance: '6 km',
    description: 'A cliffside promenade with sweeping views of the plains, best walked at sunrise.',
    icon: 'walk'
  },
  {
    id: 'a2',
    name: 'Kodaikanal Lake',
    distance: '5.5 km',
    description: 'A star-shaped man-made lake perfect for a slow boat ride or lakeside walk.',
    icon: 'lake'
  },
  {
    id: 'a3',
    name: 'Pine Forest',
    distance: '15 km',
    description: 'Tall silver pines with light filtering through — a favourite for early photography walks.',
    icon: 'tree'
  },
  {
    id: 'a4',
    name: 'Silver Cascade Falls',
    distance: '3 km',
    description: 'A roadside waterfall dropping nearly 180 feet, striking after the monsoon.',
    icon: 'waterfall'
  },
  {
    id: 'a5',
    name: 'Bryant Park',
    distance: '6 km',
    description: 'A beautiful botanical garden featuring colourful flowers, landscaped lawns and diverse plant species.',
    icon: 'flower'
  },
  {
    id: 'a6',
    name: 'Guna Cave',
    distance: '16 km',
    description: 'A mysterious cave surrounded by towering trees and scenic forest landscapes.',
    icon: 'cave'
  },
]


export interface FoodItem {
  id: string
  title: string
  description: string
  image: string
}

export const foodItems: FoodItem[] = [
  { id: 'f1', title: 'Traditional Breakfast', description: 'Idli, dosa, and filter coffee made fresh each morning by our house cooks.', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=900&auto=format&fit=crop' },
  { id: 'f2', title: 'Home-style Lunch', description: 'A regional thali built around whatever is fresh from the local market that day.', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=736&auto=format&fit=crop' },
  { id: 'f3', title: 'Campfire BBQ', description: 'Grilled skewers and corn by the fire pit, weather permitting, every evening.', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=900&auto=format&fit=crop' },
]

export interface TravelService {
  id: string
  title: string
  description: string
  icon: string
}


export const travelServices: TravelService[] = [
  { id: 's1', title: 'Local Guide', description: 'A guide who knows the trails, timings, and which viewpoints to skip on a cloudy day.', icon: 'guide' },
  { id: 's2', title: 'Taxi on Call', description: 'Point-to-point taxi service arranged directly through the property.', icon: 'taxi' },
  { id: 's3', title: 'Tour Planning', description: 'Full-day itineraries built around your pace, not a fixed group schedule.', icon: 'map' },
  { id: 's5', title: 'Airport / Rail Pickup', description: 'Pickup from Madurai airport or Kodai Road station, arranged in advance.', icon: 'pickup' },
  { id: 's6', title: 'Trekking Routes', description: 'Guided treks toward Vattakanal and the Pambar Shola forest trails.', icon: 'trek' },
  { id: 's7', title: 'Picnic Food Parcel for Groups', description: 'Freshly prepared food parcels arranged for groups to enjoy during picnics and outdoor trips.', icon: 'food' },
]


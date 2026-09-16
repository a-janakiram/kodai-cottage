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
  { id: 'guide', title: 'Local Guide', icon: 'guide' },
  { id: 'garden', title: 'Private Garden', icon: 'garden' },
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
  src: string
  alt: string
}

export const galleryImages: GalleryImage[] = [
  { id: 'g1', category: 'Rooms', src: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=900&auto=format&fit=crop', alt: 'Mist View Suite interior' },
  { id: 'g2', category: 'Nature', src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=900&auto=format&fit=crop', alt: 'Pine forest in fog' },
  { id: 'g3', category: 'Food', src: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=900&auto=format&fit=crop', alt: 'Traditional South Indian breakfast' },
  { id: 'g4', category: 'Campfire', src: 'https://images.unsplash.com/photo-1533575770077-052fa2c609fc?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', alt: 'Evening campfire' },
  { id: 'g5', category: 'View', src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=900&auto=format&fit=crop', alt: 'Sunrise over the Palani hills' },
  { id: 'g6', category: 'Family', src: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=900&auto=format&fit=crop', alt: 'Family on the garden lawn' },
  { id: 'g7', category: 'Travel', src: 'https://images.unsplash.com/photo-1591019479261-4d8f8c33e30d?q=80&w=900&auto=format&fit=crop', alt: "Coaker's Walk trail" },
  { id: 'g8', category: 'Rooms', src: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?q=80&w=900&auto=format&fit=crop', alt: 'Pinewood Cottage living room' },
  { id: 'g9', category: 'Nature', src: 'https://images.unsplash.com/photo-1425913397330-cf8af2ff40a1?q=80&w=900&auto=format&fit=crop', alt: 'Kodaikanal lake' },
  { id: 'g10', category: 'Food', src: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=900&auto=format&fit=crop', alt: 'BBQ grill spread' },
  { id: 'g11', category: 'View', src: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?q=80&w=900&auto=format&fit=crop', alt: 'Valley view from the property' },
  { id: 'g12', category: 'Campfire', src: 'https://images.unsplash.com/photo-1517824806704-9040b037703b?q=80&w=900&auto=format&fit=crop', alt: 'Guests around the fire pit' },
]

export interface Attraction {
  id: string
  name: string
  distance: string
  description: string
  icon: string
}

export const attractions: Attraction[] = [
  { id: 'a1', name: "Coaker's Walk", distance: '2.1 km', description: 'A cliffside promenade with sweeping views of the plains, best walked at sunrise.', icon: 'walk' },
  { id: 'a2', name: 'Kodaikanal Lake', distance: '3.4 km', description: 'A star-shaped man-made lake perfect for a slow boat ride or lakeside walk.', icon: 'lake' },
  { id: 'a3', name: 'Pine Forest', distance: '4.8 km', description: 'Tall silver pines with light filtering through — a favourite for early photography walks.', icon: 'tree' },
  { id: 'a4', name: 'Silver Cascade Falls', distance: '6.2 km', description: 'A roadside waterfall dropping nearly 180 feet, striking after the monsoon.', icon: 'waterfall' },
  { id: 'a5', name: 'Pillar Rocks', distance: '8.5 km', description: 'Three giant rock pillars rising out of the mist, one of Kodaikanal\u2019s most photographed spots.', icon: 'mountain' },
  { id: 'a6', name: 'Sunrise Point (Vattakanal)', distance: '5.9 km', description: 'A quiet ridge trail where the valley fills with cloud just after dawn.', icon: 'sunrise' },
]

export interface FoodItem {
  id: string
  title: string
  description: string
  image: string
}

export const foodItems: FoodItem[] = [
  { id: 'f1', title: 'Traditional Breakfast', description: 'Idli, dosa, and filter coffee made fresh each morning by our house cooks.', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=900&auto=format&fit=crop' },
  { id: 'f2', title: 'Home-style Lunch', description: 'A regional thali built around whatever is fresh from the local market that day.', image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?q=80&w=900&auto=format&fit=crop' },
  { id: 'f3', title: 'Campfire BBQ', description: 'Grilled skewers and corn by the fire pit, weather permitting, every evening.', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=900&auto=format&fit=crop' },
  { id: 'f4', title: 'Candlelight Dinner', description: 'A slow, quiet dinner service on the deck for couples who ask ahead.', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=900&auto=format&fit=crop' },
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
  { id: 's4', title: 'Bike Rental', description: 'Geared bikes for guests who want to explore the hill roads independently.', icon: 'bike' },
  { id: 's5', title: 'Airport / Rail Pickup', description: 'Pickup from Madurai airport or Kodai Road station, arranged in advance.', icon: 'pickup' },
  { id: 's6', title: 'Trekking Routes', description: 'Guided treks toward Vattakanal and the Pambar Shola forest trails.', icon: 'trek' },
]

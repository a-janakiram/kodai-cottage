export interface Room {
  id: string;
  name: string;
  tagline: string;
  price: number;
  capacity: string;
  extraBed: string;
  description: string;
  images: string[];
  amenities: string[];
  features: string[];
  foodIncluded: string;
  checkIn: string;
  checkOut: string;
}

export const rooms: Room[] = [
  {
    id: "mist-view-suite",
    name: "Mist View Suite",
    tagline: "Waking up inside the clouds",
    price: 6500,
    capacity: "2 Adults",
    extraBed: "On request (₹800/night)",
    description:
      "A corner suite with floor-to-ceiling windows framing the pine valley below. Reclaimed wood furniture, a wood-burning stove, and a private balcony make this our most requested room for couples chasing quiet mornings.",
    images: [
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1600&auto=format&fit=crop",
    ],
    amenities: [
      "Free WiFi",
      "Wood Stove",
      "Private Balcony",
      "Hot Water",
      "Mountain View",
    ],
    features: ["320 sq.ft.", "King Bed", "Valley Facing", "Reading Nook"],
    foodIncluded: "Breakfast included",
    checkIn: "12:00 PM",
    checkOut: "10:00 AM",
  },
  {
    id: "pinewood-cottage",
    name: "Pinewood Family Cottage",
    tagline: "Room to gather, wood to burn",
    price: 9200,
    capacity: "4 Adults + 2 Children",
    extraBed: "Included (2 beds)",
    description:
      "A standalone two-room cottage with a shared living area and private campfire pit. Built from local timber and stone, it is designed for families who want their own quiet corner of the property.",
    images: [
      "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1518602164578-cd0074062767?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1518733057094-95b53143d2a7?q=80&w=1600&auto=format&fit=crop",
    ],
    amenities: [
      "Free WiFi",
      "Private Campfire",
      "Kitchenette",
      "Parking",
      "Garden Access",
    ],
    features: ["620 sq.ft.", "2 Bedrooms", "Private Entrance", "Fireplace"],
    foodIncluded: "Breakfast & Dinner included",
    checkIn: "12:00 PM",
    checkOut: "10:00 AM",
  },
  {
    id: "sunrise-loft",
    name: "Sunrise Loft",
    tagline: "First light over the Palani hills",
    price: 5200,
    capacity: "2 Adults",
    extraBed: "Not available",
    description:
      "A cosy attic loft under a sloped wooden ceiling, positioned to catch the first sunrise light over the hills. Minimal, warm, and quiet — built for travellers who want simplicity done well.",
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?q=80&w=1600&auto=format&fit=crop",
    ],
    amenities: ["Free WiFi", "Hot Water", "Reading Lamp", "Sunrise View"],
    features: ["210 sq.ft.", "Queen Bed", "Attic Loft", "East Facing"],
    foodIncluded: "Breakfast included",
    checkIn: "12:00 PM",
    checkOut: "10:00 AM",
  },
  {
    id: "the-birchwood-room",
    name: "The Birchwood Room",
    tagline: "Classic hill-station comfort",
    price: 4400,
    capacity: "2 Adults + 1 Child",
    extraBed: "On request (₹600/night)",
    description:
      "Our most sought-after standard room — warm birchwood panelling, hand-woven textiles, and a bay window seat that looks out over the terraced garden. Simple luxury, done properly.",
    images: [
      "https://images.unsplash.com/photo-1773423391716-04e278b07b1b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?q=80&w=1600&auto=format&fit=crop",
    ],
    amenities: ["Free WiFi", "Hot Water", "Garden View", "Window Seat"],
    features: ["240 sq.ft.", "Queen Bed", "Garden Facing", "Study Table"],
    foodIncluded: "Breakfast included",
    checkIn: "12:00 PM",
    checkOut: "10:00 AM",
  },
];

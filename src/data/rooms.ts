import { getRoomImages } from './roomImages';

export interface Room {
  id: string;
  name: string;
  tagline: string;
  capacity: string;
  description: string;
  images: string[];
  amenities: string[];
  features: string[];
  foodIncluded: string;
  checkIn: string;
  checkOut: string;
}

const roomData: Room[] = [
  {
    id: "a1",
    name: "A1",
    tagline: "Waking up inside the clouds",
    capacity: "2 Adults",
    description:
      "A comfortable room opening onto its own private valley-view balcony — ideal for slow mornings with a cup of tea and nothing but the hills in front of you.",
    images: [], // filled from public/images below
    amenities: [
      "Private Valley-view Balcony",
      "24/7 Hot Water",
      "Free Wi-Fi",
      "RO-purified Drinking Water",
      "Electric Kettle on Request",
    ],
    features: ["Private Balcony", "Valley View", "Complimentary Breakfast"],
    foodIncluded: "Breakfast included",
    checkIn: "12:00 PM",
    checkOut: "10:00 AM",
  },
  {
    id: "a2",
    name: "A2",
    tagline: "Room to gather, wood to burn",
    capacity: "4 Adults + 2 Children",
    description:
      "A spacious room for families and small groups, with a private valley-view balcony to relax on together. Campfire arrangements are available on request.",
    images: [], // filled from public/images below
    amenities: [
      "Private Valley-view Balcony",
      "24/7 Hot Water",
      "Free Wi-Fi",
      "RO-purified Drinking Water",
      "Electric Kettle on Request",
    ],
    features: ["Private Balcony", "Valley View", "Complimentary Breakfast"],
    foodIncluded: "Breakfast included",
    checkIn: "12:00 PM",
    checkOut: "10:00 AM",
  },
  {
    id: "b1",
    name: "B1",
    tagline: "First light over the Palani hills",
    capacity: "2 Adults",
    description:
      "A cosy, quiet room with a private valley-view balcony that catches the first light of the day over the hills.",
    images: [], // filled from public/images below
    amenities: [
      "Private Valley-view Balcony",
      "24/7 Hot Water",
      "Free Wi-Fi",
      "RO-purified Drinking Water",
      "Electric Kettle on Request",
    ],
    features: ["Private Balcony", "Valley View", "Complimentary Breakfast"],
    foodIncluded: "Breakfast included",
    checkIn: "12:00 PM",
    checkOut: "10:00 AM",
  },
  {
    id: "b2",
    name: "B2",
    tagline: "Classic hill-station comfort",
    capacity: "2 Adults + 1 Child",
    description:
      "Simple, warm and comfortable, with a private balcony looking out over the valley. Complete privacy for every stay.",
    images: [], // filled from public/images below
    amenities: [
      "Private Valley-view Balcony",
      "24/7 Hot Water",
      "Free Wi-Fi",
      "RO-purified Drinking Water",
      "Electric Kettle on Request",
    ],
    features: ["Private Balcony", "Valley View", "Complimentary Breakfast"],
    foodIncluded: "Breakfast included",
    checkIn: "12:00 PM",
    checkOut: "10:00 AM",
  },
  {
    id: "b3",
    name: "B3",
    tagline: "Your own balcony above the valley",
    capacity: "2 Adults + 1 Child",
    description:
      "A peaceful room with its own valley-view balcony, designed for guests who want comfort, privacy and quiet surroundings.",
    images: [], // filled from public/images below
    amenities: [
      "Private Valley-view Balcony",
      "24/7 Hot Water",
      "Free Wi-Fi",
      "RO-purified Drinking Water",
      "Electric Kettle on Request",
    ],
    features: ["Private Balcony", "Valley View", "Complimentary Breakfast"],
    foodIncluded: "Breakfast included",
    checkIn: "12:00 PM",
    checkOut: "10:00 AM",
  },
  {
    id: "b4",
    name: "B4",
    tagline: "Quiet evenings, endless views",
    capacity: "2 Adults + 1 Child",
    description:
      "A restful room with a private valley-view balcony — a lovely spot to unwind as the evening settles over the hills.",
    images: [], // filled from public/images below
    amenities: [
      "Private Valley-view Balcony",
      "24/7 Hot Water",
      "Free Wi-Fi",
      "RO-purified Drinking Water",
      "Electric Kettle on Request",
    ],
    features: ["Private Balcony", "Valley View", "Complimentary Breakfast"],
    foodIncluded: "Breakfast included",
    checkIn: "12:00 PM",
    checkOut: "10:00 AM",
  },
];

export const rooms: Room[] = roomData.map((room) => ({ ...room, images: getRoomImages(room.id) }));

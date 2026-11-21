/**
 * CityNorth Hotel & Conference Centre, Gormanston, Co. Meath.
 * Facts come from the hotel's own public website (citynorthhotel.com). Venue hire terms are
 * confidential and must never appear here; only guest-facing room rates do.
 */
export const venue = {
  name: "CityNorth Hotel & Conference Centre",
  shortName: "CityNorth Hotel",
  rating: "4-star hotel and conference centre",
  recognition: "Best Airport Hotel, Irish Hotel Awards 2025 and 2026.",
  address: "Gormanston, Co. Meath, K32 W562",
  website: "https://www.citynorthhotel.com",
  summary:
    "A four-star hotel and conference centre on the M1, 20 km north of Dublin Airport. Bedrooms and event spaces under one roof, so nobody crosses a city after the last social.",
  highlights: [
    { label: "Bedrooms", value: "128" },
    { label: "Main hall", value: "540 m²" },
    { label: "Dublin Airport", value: "20 km" },
    { label: "Parking", value: "Free" },
  ],
  facilities: [
    { heading: "Rooms", detail: "128 bedrooms: 105 deluxe, 11 family interconnecting, 5 executive, 5 accessible and 2 junior suites." },
    { heading: "The main hall", detail: "The Somerville Suite I & II: 540 m² for up to 650 people, with a large dance floor and stage. Every class and social happens here." },
    { heading: "Eat and drink", detail: "Breakfast is included in every room rate. Mornington Restaurant and the Tara Lounge are on site; the kitchen won IFEX Chef of the Year (vegan category) in 2026." },
    { heading: "Check-in and check-out", detail: "Check-in from 15:00. Check-out by 12:00." },
    { heading: "Parking, Wi-Fi and charging", detail: "Free parking and free Wi-Fi throughout. Ionity fast EV chargers on the campus." },
    { heading: "Accessibility", detail: "Five accessible bedrooms. If you have an access requirement, email us before you book." },
  ],
  transport: [
    { mode: "From Dublin Airport", detail: "20 km on the M1 (exit 7). The hotel works with partner taxis on fixed airport fares; larger vehicles are available for groups." },
    { mode: "From Dublin city", detail: "Matthews Coaches route 910 serves CityNorth Business Park in about 27 minutes. €10 single, €15 return." },
    { mode: "By rail or Bus Éireann", detail: "Gormanston station and the Bus Éireann 101 stop are 4 km away. The rail service is a limited commuter timetable." },
  ],
} as const;

export const mainHall = {
  name: "Somerville Suite I & II",
  size: "540 m²",
  capacity: "Up to 650 people",
  setUp: "Set up with a large dance floor and stage",
  use: "Every social, class and performance of the weekend happens in this one hall. The crowd is never split across rooms.",
  features: [
    "540 m² of floor across Suites I and II, opened into one hall",
    "Natural light by day, blackout curtains for the night socials",
    "Built-in sound system with digital mixing",
    "Bar on the adjoining corridor",
    "Individually controlled air conditioning and heating",
  ],
  tour: { url: "https://my.matterport.com/show/?m=FSdTqHsBNh3", label: "Somerville Suite, 3D tour" },
} as const;

export const lobbyTour = { url: "https://my.matterport.com/show/?m=2sH8SwineLE", label: "Reception foyer & Tara Lounge, 3D tour" } as const;

export const venueFilm = {
  youtubeId: "PUdZ2X7x6pU",
  title: "Welcome to CityNorth Hotel & Conference Centre",
  credit: "CityNorth Hotel & Conference Centre",
  watchUrl: "https://www.youtube.com/watch?v=PUdZ2X7x6pU",
} as const;

export const venueMap = {
  embedUrl: "https://maps.google.com/maps?q=CityNorth+Hotel+%26+Conference+Centre,+Gormanston,+Co.+Meath&z=15&output=embed",
  openUrl: "https://www.google.com/maps/search/?api=1&query=CityNorth+Hotel+%26+Conference+Centre+Gormanston",
} as const;

export const hotelGalleries = [
  { label: "Hotel", url: "https://www.citynorthhotel.com/en/hotel-gallery/" },
  { label: "Bedrooms", url: "https://www.citynorthhotel.com/en/rooms-gallery/" },
  { label: "Dining", url: "https://www.citynorthhotel.com/en/dining-gallery/" },
] as const;

export interface Photo {
  src: string;
  alt: string;
  width: number;
  height: number;
  credit: string;
  creditUrl: string;
}

/** The hotel's own photography. The copyright is the hotel's: written permission is needed before this goes live. */
const hotel = (file: string, alt: string, width: number, height: number, gallery: string): Photo => ({
  src: `/media/hotel/${file}`, alt, width, height,
  credit: "© CityNorth Hotel & Conference Centre",
  creditUrl: `https://www.citynorthhotel.com/en/${gallery}-gallery/`,
});

export const hotelGallery = [
  { photo: hotel("exterior-dusk.jpg", "CityNorth Hotel lit up at dusk beside the M1, with car light trails in front", 2000, 1130, "hotel"), caption: "Arriving at dusk" },
  { photo: hotel("entrance.jpg", "The CityNorth Hotel entrance at night, its revolving door lit from inside", 2000, 1274, "hotel"), caption: "The main entrance" },
  { photo: hotel("lobby.jpg", "The hotel's bright reception foyer with lounge seating", 2000, 1267, "hotel"), caption: "Reception foyer" },
  { photo: hotel("twin-room.jpg", "A deluxe twin bedroom with two beds and a desk", 2000, 1500, "rooms"), caption: "Deluxe twin room" },
  { photo: hotel("mornington-restaurant.jpg", "The Mornington Restaurant, with red banquettes and blue velvet chairs", 2000, 1252, "dining"), caption: "Mornington Restaurant" },
  { photo: hotel("tara-lounge-bar.jpg", "The bar in the Tara Lounge", 2000, 1356, "dining"), caption: "Tara Lounge bar" },
] as const;

/** Openly licensed Dublin photography, with attribution shown where used. */
export const dublinPhotos = {
  hapenny: {
    src: "/media/hapenny-bridge-night.jpg", alt: "Ironwork of the Ha'penny Bridge over the Liffey at night",
    width: 1800, height: 2400, credit: "Kvezys, CC BY-SA 4.0 (cropped)",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Ha%27penny_Bridge_N0.JPG",
  },
  luas: {
    src: "/media/luas-doors-night.jpg", alt: "Doors of a Luas tram lit up at night on O'Connell Street",
    width: 1600, height: 1600, credit: "4300streetcar, CC BY 4.0 (cropped)",
    creditUrl: "https://commons.wikimedia.org/wiki/File:The_Luas_at_O%27Connell_Upper_May_2025.jpg",
  },
} as const satisfies Record<string, Photo>;

/**
 * Guest room rates: price per room, per night, bed and breakfast.
 * Source: CityNorth quotation to Toxicat, 28/10/2026. Guest-facing rates only.
 */
export interface RoomRate { occupancy: 1 | 2 | 3 | 4; label: string; perRoomPerNight: number }

export const roomRates: readonly RoomRate[] = [
  { occupancy: 1, label: "Single", perRoomPerNight: 144 },
  { occupancy: 2, label: "Twin", perRoomPerNight: 158 },
  { occupancy: 3, label: "Triple", perRoomPerNight: 172 },
  { occupancy: 4, label: "Quad", perRoomPerNight: 186 },
];

export const stayTerms = {
  minimumNights: 3,
  rateNote:
    "Bed and breakfast is the only rate offered. Rates are the hotel's festival quotation, include VAT at the current rate, and may change if VAT changes.",
} as const;

export const hotelMeals = { lunch: 23, dinner: 32 } as const;

export const budget = {
  passPrice: 150,
  defaultNights: stayTerms.minimumNights,
  maxNights: 7,
  defaultFlight: 120,
  defaultTransport: 30,
  defaultOtherFood: 20,
} as const;

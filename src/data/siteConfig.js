/**
 * GREEN MIST RESORT: CENTRAL SITE CONFIGURATION
 *
 * Edit this file to update property details, contact numbers, rooms, menu,
 * places and policies. Values left as `null` or '' are hidden on the website.
 * Images refer to file names (without extension) in public/images/original.
 * After adding photos there, run `npm run images`.
 */

/* ── Property ── */
export const property = {
  name: 'Green Mist',
  fullName: 'Green Mist Resort',
  tagline: 'A hillside stay above the tea slopes of Coonoor',
  locality: 'Coonoor',
  state: 'Tamil Nadu',
  country: 'India',
  postalCode: '643101',
  streetAddress: '23, C Nankem Hospital Premises',
  heroImage: 'greenmist-tea-estate-view',
  stars: 3,
  starsNote:
    'Gold star ratings are provided by the property to reflect the comfort, facilities, and amenities you can expect.',
};

/* ── Contact ── */
export const contact = {
  phone: '+91 94438 51424',
  /** Digits only, with country code */
  whatsapp: '919443851424',
  email: '',
};

/* ── Location ── */
export const location = {
  /** Used for the map and as the start/end point of directions */
  mapsQuery: 'Green Mist Resort, Coonoor, Tamil Nadu 643101',
  /** Google's id for the listing, so the map always shows the right place */
  mapsCid: '15995160512346167643',
  listingUrl: 'https://www.google.com/maps/place/green+mist+resort+coonoor/data=!4m2!3m1!1s0x3ba894ebdea17d69:0xddfa39bd6fbf995b',
  railwayStation: { name: 'Coonoor Railway Station', distanceKm: 0.79 },
  highlight: { title: '800 meters to public transportation', text: 'Coonoor is within 800 meters' },
};

/* ── SEO ── */
export const seo = {
  /** Set to the live address, e.g. 'https://example.com' (no trailing slash) */
  siteUrl: '',
  description:
    'Green Mist Resort in Coonoor, The Nilgiris. Valley views, tea slopes and home-style meals, 790 m from Coonoor station. Book on WhatsApp.',
};

/* ── Amenities (all visible in the property photos; confirm before adding more) ── */
export const amenities = [
  { label: 'Valley & hill views', icon: 'Mountain' },
  { label: 'Tea-estate surroundings', icon: 'Trees' },
  { label: 'Living room', icon: 'Sofa' },
  { label: 'Television', icon: 'Tv' },
  { label: 'Kitchen', icon: 'CookingPot' },
  { label: 'Open veranda', icon: 'Sunrise' },
  { label: 'Paved courtyard', icon: 'Fence' },
  { label: 'Flower beds', icon: 'Flower2' },
  { label: 'Meals on request', icon: 'Utensils' },
];

/* ── Policies ── */
export const terms = {
  title: 'Policies',
  intro: `Please read these before you book with Green Mist Resort.`,
  items: [
    { title: 'Group bookings', text: 'When booking more than 5 rooms, different policies and additional supplements may apply.' },
    { title: 'Property announcement', text: 'Please note that any changes in tax structure due to government policies will result in revised taxes, which will be applicable to all reservations and will be charged additionally during check out.' },
  ],
};
/** Above this many rooms, the group booking policy is pointed out to the guest. */
export const GROUP_ROOMS = 5;

/* ── Meals: optional, charges are confirmed on WhatsApp ── */
export const mealsNote = 'Menu items change based on the date of your stay.';
export const meals = [
  { id: 'breakfast', name: 'Breakfast', icon: 'Coffee', menus: [
    { items: ['Poori & Masala', 'Ulundhu Vadai', 'Boiled Egg', 'Dosai with Chutney & Sambar', 'Tea & Coffee'] },
  ] },
  { id: 'lunch', name: 'Lunch', icon: 'Soup', menus: [
    { title: 'Day 1', items: ['Chicken Biryani', 'Chilli Chicken', 'Veg Biryani', 'Chilli Gobi', 'White Rice', 'Rasam', 'Raita', 'Ice Cream'] },
    { title: 'Day 2', items: ['Mushroom Biryani', 'Chilli Chicken', 'White Rice', 'Chilli Gobi', 'Rasam', 'Curd', 'Raita', 'Ice Cream'] },
  ] },
  { id: 'snacks', name: 'Evening Snacks', icon: 'CupSoda', menus: [
    { items: ['Onion Pakoda', 'Masala Tea', 'Coffee'] },
  ] },
  { id: 'dinner', name: 'Dinner', icon: 'UtensilsCrossed', menus: [
    { items: ['Chapathi with Boneless Chicken Gravy', 'Veg Fried Rice', 'Paneer Butter Masala', 'Chilli Chicken', 'Gulab Jamun'] },
  ] },
];

/* ── Rooms ──
 *  price: per room per night in rupees, null → "Price on request".
 *  Set a price and the booking form and assistant show an estimate automatically.
 */
export const rooms = [
  {
    id: 'rose-room',
    name: 'Rose Valley-View Room',
    summary: 'A bright corner room with tall wooden windows over the greenery, a carved armchair, coffee table and television.',
    images: ['greenmist-rose-bedroom'],
    price: null,
    bed: 'Double bed',
    facilities: ['Valley-side windows', 'Television', 'Sitting area'],
  },
  {
    id: 'purple-room',
    name: 'Purple Double Room',
    summary: 'A cosy room with a warm wooden headboard, soft bedside lamps and full-length curtains for a quiet night in the hills.',
    images: ['greenmist-purple-bedroom'],
    price: null,
    bed: 'Double bed',
    facilities: ['Bedside lamps', 'Bedside table', 'Full-length curtains'],
  },
];

/* ── Places ──
 *  Distances are those supplied for the property listing.
 *  image: a photo of the actual place. null → a plain card without a photo.
 *  credit: required by the Creative Commons licences of the photos.
 */
export const popularLandmarks = [
  { id: 'nilgiri-mountain-railway', name: 'Nilgiri Mountain Railway', type: 'Heritage toy train', distanceKm: 2.1, image: 'dest-nilgiri-mountain-railway',
    credit: { author: 'foundin_a_attic', license: 'CC BY 2.0', source: 'https://commons.wikimedia.org/wiki/File:Train_(32917905920).jpg' },
    description: 'The UNESCO World Heritage toy train, winding through tunnels, bridges and tea slopes between Mettupalayam, Coonoor and Ooty.' },
  { id: 'doddabetta-peak', name: 'Doddabetta Peak', type: 'Highest peak in the Nilgiris', distanceKm: 9.3, image: 'dest-doddabetta-peak',
    credit: { author: 'Baswameenakshi', license: 'CC0', source: 'https://commons.wikimedia.org/wiki/File:Doddabetta-Peak.jpg' },
    description: 'The highest point of the Nilgiris, with a telescope house and, on clear days, views across the whole range.' },
  { id: 'rose-garden', name: 'Rose Garden', type: 'Garden in Ooty', distanceKm: 11.9, mapsQuery: 'Government Rose Garden, Ooty', image: 'dest-ooty-rose-garden',
    credit: { author: 'N. Vivekananthamoorthy', license: 'CC BY 4.0', source: 'https://commons.wikimedia.org/wiki/File:Government_Rose_Garden,_Ooty,_Tamil_Nadu,_India.jpg' },
    description: 'Terraces of thousands of rose varieties in every colour, at their best in the summer months.' },
  { id: 'ooty-lake', name: 'Ooty Lake', type: 'Lake & boating', distanceKm: 13.8, image: 'dest-ooty-lake',
    credit: { author: 'Rangan Datta Wiki', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Boat_House,_Ooty_Lake.jpg' },
    description: 'A long, eucalyptus-fringed lake with boating and a lively lakeside promenade.' },
  { id: 'emerald-lake', name: 'Emerald Lake', type: 'Lake', distanceKm: 19.5, image: 'dest-emerald-lake',
    credit: { author: 'AmirthaJawaharlal', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Ooty_Emerald_Lake_01.jpg' },
    description: 'A tranquil, green-blue lake ringed by tea gardens, beautiful at sunrise and sunset.' },
  { id: 'avalanche-lake', name: 'Avalanche Lake', type: 'Lake & forest', distanceKm: 21.7, image: 'dest-avalanche-lake',
    credit: { author: 'stonethestone', license: 'CC BY 2.0', source: 'https://commons.wikimedia.org/wiki/File:Avalanche_lake_ooty_1.jpg' },
    description: 'A quiet lake among shola forest, surrounded by rolling hills and wildflowers.' },
  { id: 'shooting-point', name: 'Shooting Point', type: 'Grasslands & viewpoint', distanceKm: 22.0, mapsQuery: 'Shooting Point, Wenlock Downs, Ooty', image: 'dest-wenlock-downs',
    credit: { author: 'Rainer Halama', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Nilgiri_Biosphere_Reserve-Wenlock_Downs-WUS06098.jpg' },
    description: 'Open, rolling grasslands on the Wenlock Downs, made famous by countless film shoots.' },
  { id: 'pykara-lake', name: 'Pykara Lake and Falls', type: 'Lake & boating', distanceKm: 25.0, mapsQuery: 'Pykara Lake', image: 'dest-pykara',
    credit: { author: 'Timothy A. Gonsalves', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Boat_House_Reservoir_Pykara_Nilgiris_Aug25_A7CR_07389.jpg' },
    description: 'A serene lake for boating, set among grasslands and sholas.' },
  { id: 'pykara-falls', name: 'Pykara Lake and Pykara Falls', type: 'Waterfall', distanceKm: 25.4, mapsQuery: 'Pykara Falls', image: 'dest-pykara-falls',
    credit: { author: 'Shanmugamp7', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Pykara_falls,_Ooty_-_1.jpg' },
    description: 'A series of cascades on the Pykara river, a short way from the lake.' },
  { id: 'upper-bhavani-lake', name: 'Upper Bhavani Lake', type: 'Reservoir', distanceKm: 28.4, image: 'dest-upper-bhavani',
    credit: { author: 'Michael varun', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Upper_Bhavani_-Shola_Forest.jpg' },
    description: 'A remote reservoir high in the Nilgiris, surrounded by grassland and shola forest.' },
];

export const landmarkTypes = [
  { label: 'Outdoors', count: 8 }, { label: 'Culture', count: 2 }, { label: 'Transportation', count: 2 },
  { label: 'Shopping', count: 1 }, { label: 'Entertainment', count: 1 },
];

/** Text list, nearest first. icon: name from src/data/amenityIcons.js */
export const closestLandmarks = [
  { name: 'Nankem Hospital', distanceKm: 0.03, icon: 'Hospital' },
  { name: 'Covered market', distanceKm: 0.25, icon: 'Store' },
  { name: 'Vasan Eye Care-Coonoor', distanceKm: 0.52, icon: 'Hospital' },
  { name: 'Pushpa Hospital, The Nilgiris', distanceKm: 0.64, icon: 'Hospital' },
  { name: 'Government Lawley Hospital', distanceKm: 0.73, icon: 'Hospital' },
  { name: 'Coonoor', distanceKm: 0.79, icon: 'TrainFront', mapsQuery: 'Coonoor Railway Station' },
  { name: 'Sagayamatha Hospital', distanceKm: 0.83, icon: 'Hospital' },
  { name: 'Dhanam Hospital', distanceKm: 1.0, icon: 'Hospital' },
  { name: 'Deer Park Ooty', distanceKm: 1.1, icon: 'Trees' },
  { name: 'Kateri Road', distanceKm: 1.3, icon: 'TrainFront' },
];

/** Photos shown beside the closest landmarks. */
export const nearbyPhotos = [
  { name: 'Coonoor station', distanceKm: 0.79, image: 'dest-coonoor-railway-station',
    credit: { author: 'RealinRear', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Coonoor_Railway_Station_06.jpg' } },
  { name: 'Coonoor market', distanceKm: 0.25, image: 'dest-coonoor-market',
    credit: { author: 'Shareef Taliparamba', license: 'CC BY-SA 2.0', source: 'https://commons.wikimedia.org/wiki/File:Coonoor_Market._(4651124750).jpg' } },
];

export const essentials = [
  { title: 'Airports', icon: 'Plane', items: [
    { name: 'Coimbatore International Airport (CJB)', distanceKm: 43.7 },
    { name: 'Calicut International Airport (CCJ)', distanceKm: 95.2 },
  ] },
  { title: 'Public transportation', icon: 'TrainFront', items: [
    { name: 'Coonoor', distanceKm: 0.79, mapsQuery: 'Coonoor Railway Station' },
    { name: 'Kateri Road', distanceKm: 1.3 },
  ] },
  { title: 'Hospital or clinic', icon: 'Hospital', items: [{ name: 'Nankem Hospital', distanceKm: 0.03 }] },
  { title: 'Cash withdrawal', icon: 'Banknote', items: [{ name: 'ATM', distanceKm: 0.53 }] },
];

/* ── Hero carousel ── */
export const heroSlides = [
  { id: 'home-view', name: 'Home View', type: 'Green Mist Resort', image: 'greenmist-tea-estate-view' },
  { id: 'rooms', name: 'Rooms', type: 'Restful rooms in the hills', image: 'greenmist-rose-bedroom' },
  { id: 'veranda', name: 'Veranda', type: 'Hills beyond the trees', image: 'greenmist-veranda' },
  { id: 'living-room', name: 'Living Room', type: 'A window full of valley', image: 'greenmist-living-room' },
  { id: 'courtyard', name: 'Courtyard', type: 'Tiled roofs and flower beds', image: 'greenmist-courtyard' },
];

/* ── Gallery: the first image of each collection is its cover ── */
export const galleryCollections = [
  { id: 'home-view', name: 'Home View', location: 'Coonoor · The Nilgiris',
    description: 'White walls and a terracotta roof, set on a green slope among tall trees.',
    images: ['greenmist-tea-estate-view', 'greenmist-entrance', 'greenmist-courtyard'] },
  { id: 'rooms', name: 'Rooms', location: 'Rose · Purple',
    description: 'Colourful, comfortable rooms with warm wooden furniture and soft blankets for cool Coonoor nights.',
    images: ['greenmist-rose-bedroom', 'greenmist-purple-bedroom'] },
  { id: 'living-room', name: 'Living Room', location: 'Valley views',
    description: 'Sink into the sofa in front of a picture window that looks straight out over the valley.',
    images: ['greenmist-living-room'] },
  { id: 'veranda', name: 'Veranda', location: 'Hills · Forest',
    description: 'An open, covered veranda with the Nilgiri hills rolling away beyond the railing.',
    images: ['greenmist-veranda'] },
  { id: 'kitchen', name: 'Kitchen', location: 'Home-style meals',
    description: 'A bright kitchen with granite counters and windows onto the trees.',
    images: ['greenmist-kitchen'] },
];

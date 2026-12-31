export const PHONE_1 = '9030635291';
export const PHONE_2 = '7842575595';

export const ADDRESS =
  '10-1-658/A, Beside Vijay Marie Hospital, Chintal Basthi, Khairatabad, Hyderabad - 500004';

export const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent('10-1-658/A, Beside Vijay Marie Hospital, Chintal Basthi, Khairatabad, Hyderabad 500004');

export function waLink(message: string, phone: string = PHONE_1) {
  return `https://wa.me/91${phone}?text=${encodeURIComponent(message)}`;
}

export type Demo = {
  id: number;
  name: string;
  subtitle: string;
  url: string;
  gradient: string;
  emoji: string;
  ring: string;
  features: string[];
  demoLabel: string;
};

export const DEMOS: Demo[] = [
  {
    id: 1,
    name: 'Shopping Demo',
    subtitle: 'Clothes / Kirana / Fancy Store',
    url: 'https://demo-shopping-website.vercel.app',
    gradient: 'from-pink-500 via-rose-500 to-orange-400',
    emoji: '🛍️',
    ring: 'ring-pink-300',
    demoLabel: 'Demo 1 Shopping',
    features: [
      'Product Photos & Price List',
      'Add to Cart',
      'Order on WhatsApp',
      'Offer Banner',
      'Search Products',
      'Categories — Sarees, Groceries, Fancy Items',
    ],
  },
  {
    id: 2,
    name: "Clinic Demo",
    subtitle: "Mamatha's Homeopathy Clinic",
    url: 'https://mamathas-homeopathic-clinic-5pn4.vercel.app',
    gradient: 'from-sky-500 via-blue-600 to-indigo-500',
    emoji: '🏥',
    ring: 'ring-sky-300',
    demoLabel: 'Demo 2 Clinic',
    features: [
      'Doctor Profile',
      '100 Treatments — System Wise',
      'Book Appointment',
      'Voice + Language Option',
      'WhatsApp Button',
      'Reviews',
    ],
  },
  {
    id: 3,
    name: 'Food Court Demo',
    subtitle: 'Restaurant / Tiffin / Bakery',
    url: 'https://demo-food-court-website.vercel.app',
    gradient: 'from-amber-500 via-orange-500 to-red-500',
    emoji: '🍽️',
    ring: 'ring-amber-300',
    demoLabel: 'Demo 3 Food Court',
    features: [
      'Food Menu Card with Photos',
      'Veg / Non-Veg Filter',
      'Order Now on WhatsApp',
      'Table Booking',
      "Today's Special Offer",
      'Location + Timings',
    ],
  },
];

export const SERVICES = [
  { icon: 'Globe', label: 'Website Design + Setup' },
  { icon: 'Link2', label: 'Domain Setup' },
  { icon: 'Smartphone', label: 'App Making — Play Store App' },
  { icon: 'MapPin', label: 'Google Business Profile Setup' },
  { icon: 'MessageCircle', label: 'WhatsApp + Call Button Website' },
];

export const WHY = [
  { icon: 'Zap', key: 'whyFast' },
  { icon: 'Smartphone', key: 'whyMobile' },
  { icon: 'MessageCircle', key: 'whyButtons' },
  { icon: 'MapPin', key: 'whyMap' },
  { icon: 'IndianRupee', key: 'whyPrice' },
  { icon: 'PartyPopper', key: 'whyFestival' },
  { icon: 'Languages', key: 'whyLang' },
];

export const PROCESS_STEPS = ['step1', 'step2', 'step3', 'step4', 'step5'];

export const HERO_IMG =
  'https://images.pexels.com/photos/7172783/pexels-photo-7172783.jpeg?auto=compress&cs=tinysrgb&w=800';

// Domain-check demo: names that appear "taken" to make the demo realistic.
const TAKEN_HASHES = new Set(['123', 'abc', 'test', 'demo', 'shop', 'google']);
export function domainLooksTaken(name: string) {
  return TAKEN_HASHES.has(name.toLowerCase().replace(/\.in$|\.com$|[^a-z0-9]/g, '').slice(-4));
}

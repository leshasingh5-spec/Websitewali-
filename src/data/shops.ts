export const PHONE = '9030635291';
export const PHONE_2 = '7842575595';

export const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent('10-1-658/A, Beside Vijay Marie Hospital, Chintal Basthi, Khairatabad, Hyderabad 500004');

export function waLink(message: string) {
  return `https://wa.me/91${PHONE}?text=${encodeURIComponent(message)}`;
}

export type Product = {
  name: string;
  price: number;
  unit?: string;
  category: string;
  veg?: boolean;
  color?: string;
  size?: number;
  occasion?: string;
};

export type Shop = {
  id: string;
  demoLabel: string;
  name: string;
  tagline: string;
  emoji: string;
  gradient: string;
  soft: string;
  categories: string[];
  colors?: string[];
  sizes?: number[];
  hasVeg?: boolean;
  occasions?: string[];
  banner: string;
  bannerType: 'offer' | 'rate' | 'emergency';
  features: string[];
  products: Product[];
};

export const SHOPS: Shop[] = [
  {
    id: 'kirana',
    demoLabel: 'Demo 1 - Kirana Store',
    name: 'Kirana Store',
    tagline: 'Chawal, Daal, Tel, Aata — Home Delivery',
    emoji: '🛒',
    gradient: 'from-green-500 to-emerald-600',
    soft: 'bg-green-50',
    categories: ['Rice & Aata', 'Daal', 'Tel & Ghee', 'Masale'],
    banner: 'OFFER: Buy 5kg Get 1kg Free',
    bannerType: 'offer',
    features: ['Home Delivery', 'Price per Kg', 'WhatsApp Order'],
    products: [
      { name: 'Basmati Chawal', price: 95, unit: '/kg', category: 'Rice & Aata' },
      { name: 'Sona Masoori Rice', price: 55, unit: '/kg', category: 'Rice & Aata' },
      { name: 'Aata (Wheat Flour)', price: 45, unit: '/kg', category: 'Rice & Aata' },
      { name: 'Toor Daal', price: 130, unit: '/kg', category: 'Daal' },
      { name: 'Moong Daal', price: 120, unit: '/kg', category: 'Daal' },
      { name: 'Chana Daal', price: 90, unit: '/kg', category: 'Daal' },
      { name: 'Sunflower Tel', price: 140, unit: '/ltr', category: 'Tel & Ghee' },
      { name: 'Coconut Tel', price: 280, unit: '/ltr', category: 'Tel & Ghee' },
      { name: 'Desi Ghee', price: 650, unit: '/ltr', category: 'Tel & Ghee' },
      { name: 'Haldi Powder', price: 30, unit: '/100g', category: 'Masale' },
      { name: 'Mirchi Powder', price: 35, unit: '/100g', category: 'Masale' },
      { name: 'Garam Masala', price: 55, unit: '/100g', category: 'Masale' },
    ],
  },
  {
    id: 'boutique',
    demoLabel: 'Demo 2 - Boutique / Saree Shop',
    name: 'Boutique / Saree Shop',
    tagline: 'Saree, Suits, Blouse — Stitching Available',
    emoji: '👗',
    gradient: 'from-pink-500 to-rose-600',
    soft: 'bg-pink-50',
    categories: ['Sarees', 'Suits', 'Blouse', 'Lehenga & Kurti'],
    colors: ['Red', 'Blue', 'Green', 'Pink', 'Yellow'],
    banner: 'OFFER: Free Stitching on Suits',
    bannerType: 'offer',
    features: ['Colour Filter', 'Photo + Price', 'Stitching Available'],
    products: [
      { name: 'Kanjivaram Silk Saree', price: 4500, category: 'Sarees', color: 'Red' },
      { name: 'Banarasi Saree', price: 2800, category: 'Sarees', color: 'Blue' },
      { name: 'Cotton Saree', price: 1200, category: 'Sarees', color: 'Green' },
      { name: 'Chiffon Saree', price: 999, category: 'Sarees', color: 'Pink' },
      { name: 'Chudidar Suit', price: 1500, category: 'Suits', color: 'Yellow' },
      { name: 'Anarkali Suit', price: 2200, category: 'Suits', color: 'Pink' },
      { name: 'Designer Blouse', price: 800, category: 'Blouse', color: 'Red' },
      { name: 'Readymade Blouse', price: 500, category: 'Blouse', color: 'Blue' },
      { name: 'Bridal Lehenga', price: 5500, category: 'Lehenga & Kurti', color: 'Red' },
      { name: 'Cotton Kurti', price: 700, category: 'Lehenga & Kurti', color: 'Yellow' },
    ],
  },
  {
    id: 'bakery',
    demoLabel: 'Demo 3 - Bakery / Food Court',
    name: 'Bakery / Food Court',
    tagline: 'Cake, Biryani, Tiffin — Table Booking',
    emoji: '🎂',
    gradient: 'from-orange-500 to-amber-600',
    soft: 'bg-amber-50',
    categories: ['Cakes', 'Biryani', 'Tiffin', 'Snacks'],
    hasVeg: true,
    banner: "Today's Special: Chicken Biryani only ₹180",
    bannerType: 'offer',
    features: ['Veg / Non-Veg Filter', 'Menu Card', 'Table Booking'],
    products: [
      { name: 'Chocolate Cake', price: 600, unit: '/lb', category: 'Cakes', veg: true },
      { name: 'Vanilla Cake', price: 500, unit: '/lb', category: 'Cakes', veg: true },
      { name: 'Red Velvet Cake', price: 750, unit: '/lb', category: 'Cakes', veg: true },
      { name: 'Chicken Biryani', price: 220, category: 'Biryani', veg: false },
      { name: 'Veg Biryani', price: 180, category: 'Biryani', veg: true },
      { name: 'Paneer Biryani', price: 190, category: 'Biryani', veg: true },
      { name: 'Idli Plate', price: 60, category: 'Tiffin', veg: true },
      { name: 'Dosa Plate', price: 70, category: 'Tiffin', veg: true },
      { name: 'Puri Tiffin', price: 60, category: 'Tiffin', veg: true },
      { name: 'Samosa', price: 20, category: 'Snacks', veg: true },
      { name: 'Chicken Tikka', price: 250, category: 'Snacks', veg: false },
      { name: 'Veg Meals', price: 120, category: 'Snacks', veg: true },
    ],
  },
  {
    id: 'mobile',
    demoLabel: 'Demo 4 - Mobile Shop',
    name: 'Mobile Shop',
    tagline: 'Mobile, Cover, Repair — EMI Available',
    emoji: '📱',
    gradient: 'from-blue-500 to-indigo-600',
    soft: 'bg-blue-50',
    categories: ['Mobiles', 'Covers', 'Accessories'],
    banner: 'EMI Available + Exchange Offer',
    bannerType: 'offer',
    features: ['EMI Available', 'Exchange Offer', 'Repair Booking Form'],
    products: [
      { name: 'Samsung Galaxy M14', price: 13999, category: 'Mobiles' },
      { name: 'Redmi Note 12', price: 12999, category: 'Mobiles' },
      { name: 'Realme C55', price: 10999, category: 'Mobiles' },
      { name: 'iPhone 13', price: 42999, category: 'Mobiles' },
      { name: 'OnePlus Nord', price: 24999, category: 'Mobiles' },
      { name: 'Silicone Cover', price: 199, category: 'Covers' },
      { name: 'Fancy Cover', price: 299, category: 'Covers' },
      { name: 'Tempered Glass', price: 149, category: 'Accessories' },
      { name: 'Fast Charger', price: 499, category: 'Accessories' },
      { name: 'Earbuds', price: 1299, category: 'Accessories' },
      { name: 'Power Bank', price: 999, category: 'Accessories' },
      { name: 'Mobile Repair', price: 499, category: 'Accessories' },
    ],
  },
  {
    id: 'salon',
    demoLabel: 'Demo 5 - Beauty Parlour / Salon',
    name: 'Beauty Parlour / Salon',
    tagline: 'Hair Cut, Facial, Mehndi — Date & Time Booking',
    emoji: '💄',
    gradient: 'from-rose-500 to-fuchsia-600',
    soft: 'bg-rose-50',
    categories: ['Hair', 'Facial & Beauty', 'Mehndi'],
    banner: 'OFFER: 20% Off on First Visit',
    bannerType: 'offer',
    features: ['Price List', 'Booking — Date & Time Select', 'WhatsApp Order'],
    products: [
      { name: 'Hair Cut', price: 150, category: 'Hair' },
      { name: 'Hair Spa', price: 500, category: 'Hair' },
      { name: 'Hair Colour', price: 350, category: 'Hair' },
      { name: 'Head Massage', price: 250, category: 'Hair' },
      { name: 'Facial', price: 700, category: 'Facial & Beauty' },
      { name: 'Threading', price: 50, category: 'Facial & Beauty' },
      { name: 'Waxing', price: 400, category: 'Facial & Beauty' },
      { name: 'Bridal Makeup', price: 3000, category: 'Facial & Beauty' },
      { name: 'Mehndi (Hands)', price: 300, category: 'Mehndi' },
      { name: 'Mehndi (Full Hands + Feet)', price: 800, category: 'Mehndi' },
    ],
  },
  {
    id: 'jewellery',
    demoLabel: 'Demo 6 - Jewellery Shop',
    name: 'Jewellery Shop',
    tagline: 'Gold, Silver, Artificial — Catalogue + Weight',
    emoji: '💍',
    gradient: 'from-yellow-500 to-amber-600',
    soft: 'bg-yellow-50',
    categories: ['Gold', 'Silver', 'Artificial'],
    banner: "Today's Gold Rate: 22K ₹7,200/g • 24K ₹7,850/g",
    bannerType: 'rate',
    features: ['Catalogue with Weight', "Today's Gold Rate", 'Enquiry Form'],
    products: [
      { name: 'Gold Ring (5g)', price: 36500, category: 'Gold' },
      { name: 'Gold Chain (12g)', price: 87600, category: 'Gold' },
      { name: 'Gold Earrings (8g)', price: 58400, category: 'Gold' },
      { name: 'Gold Biscuit 10g', price: 78500, category: 'Gold' },
      { name: 'Silver Ring (10g)', price: 950, category: 'Silver' },
      { name: 'Silver Chain (30g)', price: 2850, category: 'Silver' },
      { name: 'Silver Anklets (25g)', price: 2375, category: 'Silver' },
      { name: 'Artificial Necklace', price: 499, category: 'Artificial' },
      { name: 'Artificial Bangles', price: 299, category: 'Artificial' },
      { name: 'Artificial Earrings', price: 199, category: 'Artificial' },
    ],
  },
  {
    id: 'pharmacy',
    demoLabel: 'Demo 7 - Pharmacy / Medical',
    name: 'Pharmacy / Medical',
    tagline: 'Dawai, Home Delivery, Prescription Upload',
    emoji: '💊',
    gradient: 'from-teal-500 to-cyan-600',
    soft: 'bg-teal-50',
    categories: ['Medicines', 'Health Devices', 'Baby Care'],
    banner: 'Free Home Delivery in 30 Minutes',
    bannerType: 'offer',
    features: ['Home Delivery', 'Prescription Upload Photo Button', 'Emergency Call'],
    products: [
      { name: 'Paracetamol (Strip)', price: 30, category: 'Medicines' },
      { name: 'Azithromycin (Strip)', price: 90, category: 'Medicines' },
      { name: 'BP Tablets (Pack)', price: 120, category: 'Medicines' },
      { name: 'Sugar Tablets (Pack)', price: 150, category: 'Medicines' },
      { name: 'Vitamin C Tablets', price: 45, category: 'Medicines' },
      { name: 'BP Monitor', price: 1800, category: 'Health Devices' },
      { name: 'Glucometer', price: 1200, category: 'Health Devices' },
      { name: 'Oximeter', price: 900, category: 'Health Devices' },
      { name: 'Baby Diapers', price: 400, category: 'Baby Care' },
      { name: 'Baby Lotion', price: 250, category: 'Baby Care' },
    ],
  },
  {
    id: 'footwear',
    demoLabel: 'Demo 8 - Footwear Shop',
    name: 'Footwear Shop',
    tagline: 'Chappal, Shoes, Sandals — Size 5 to 10',
    emoji: '👟',
    gradient: 'from-sky-500 to-blue-600',
    soft: 'bg-sky-50',
    categories: ['Chappal & Slippers', 'Shoes', 'Sandals'],
    sizes: [5, 6, 7, 8, 9, 10],
    colors: ['Black', 'White', 'Brown', 'Blue'],
    banner: 'OFFER: Buy 1 Get 1 on Chappal',
    bannerType: 'offer',
    features: ['Size Filter 5-10', 'Colour Filter', 'WhatsApp Order'],
    products: [
      { name: 'Bata Chappal', price: 499, category: 'Chappal & Slippers', size: 7, color: 'Black' },
      { name: 'Flip Flops', price: 299, category: 'Chappal & Slippers', size: 8, color: 'Blue' },
      { name: 'Home Slippers', price: 349, category: 'Chappal & Slippers', size: 6, color: 'White' },
      { name: 'Sports Shoes', price: 1299, category: 'Shoes', size: 9, color: 'Black' },
      { name: 'Running Shoes', price: 1799, category: 'Shoes', size: 8, color: 'Blue' },
      { name: 'Formal Shoes', price: 1999, category: 'Shoes', size: 7, color: 'Brown' },
      { name: 'Canvas Shoes', price: 699, category: 'Shoes', size: 10, color: 'White' },
      { name: 'Leather Sandals', price: 999, category: 'Sandals', size: 7, color: 'Brown' },
      { name: 'Ladies Heels', price: 1299, category: 'Sandals', size: 6, color: 'Black' },
      { name: 'Kids Sandals', price: 449, category: 'Sandals', size: 5, color: 'Blue' },
    ],
  },
  {
    id: 'gift',
    demoLabel: 'Demo 9 - Gift / Fancy Store',
    name: 'Gift / Fancy Store',
    tagline: 'Gift, Toys, Flowers — Occasion Filter',
    emoji: '🎁',
    gradient: 'from-fuchsia-500 to-pink-600',
    soft: 'bg-fuchsia-50',
    categories: ['Gifts', 'Toys', 'Flowers'],
    occasions: ['Birthday', 'Wedding', 'Festival', 'Anniversary'],
    banner: 'OFFER: Free Gift Wrapping',
    bannerType: 'offer',
    features: ['Occasion Filter — Birthday, Wedding, Festival', 'Toys & Flowers', 'WhatsApp Order'],
    products: [
      { name: 'Teddy Bear', price: 299, category: 'Toys', occasion: 'Birthday' },
      { name: 'Board Game', price: 349, category: 'Toys', occasion: 'Birthday' },
      { name: 'Soft Toy (Large)', price: 599, category: 'Toys', occasion: 'Anniversary' },
      { name: 'Rose Bouquet', price: 499, category: 'Flowers', occasion: 'Anniversary' },
      { name: 'Flower Basket', price: 799, category: 'Flowers', occasion: 'Wedding' },
      { name: 'Birthday Gift Hamper', price: 899, category: 'Gifts', occasion: 'Birthday' },
      { name: 'Wedding Gift Set', price: 1499, category: 'Gifts', occasion: 'Wedding' },
      { name: 'Diwali Gift Box', price: 699, category: 'Gifts', occasion: 'Festival' },
      { name: 'Photo Frame', price: 399, category: 'Gifts', occasion: 'Wedding' },
      { name: 'Perfume Gift Pack', price: 599, category: 'Gifts', occasion: 'Festival' },
    ],
  },
  {
    id: 'clinic',
    demoLabel: 'Demo 10 - Clinic',
    name: "Mamatha's Homeopathy Clinic",
    tagline: 'Doctor Profile, Treatments, Book Appointment',
    emoji: '🩺',
    gradient: 'from-cyan-500 to-sky-600',
    soft: 'bg-cyan-50',
    categories: ['Hair & Skin', 'Digestion', 'Respiratory', "Women's Health", 'Joint & Pain', 'Child Care'],
    banner: 'Consultation Fee ₹300 • Mon-Sat 10am to 8pm',
    bannerType: 'rate',
    features: ['Doctor Profile', '100 Treatments — System Wise', 'Book Appointment'],
    products: [
      { name: 'Hair Fall Treatment', price: 1500, category: 'Hair & Skin' },
      { name: 'Acne / Pimples Treatment', price: 1200, category: 'Hair & Skin' },
      { name: 'Eczema Treatment', price: 1800, category: 'Hair & Skin' },
      { name: 'Gastritis Treatment', price: 1400, category: 'Digestion' },
      { name: 'Piles Treatment', price: 1600, category: 'Digestion' },
      { name: 'Asthma Treatment', price: 1800, category: 'Respiratory' },
      { name: 'Sinusitis Treatment', price: 1500, category: 'Respiratory' },
      { name: 'Tonsillitis Treatment', price: 1300, category: 'Respiratory' },
      { name: 'PCOD Treatment', price: 2500, category: "Women's Health" },
      { name: 'Infertility Treatment', price: 4000, category: "Women's Health" },
      { name: 'Arthritis Treatment', price: 2000, category: 'Joint & Pain' },
      { name: 'Back Pain Treatment', price: 1600, category: 'Joint & Pain' },
      { name: 'Child Cough & Cold', price: 1100, category: 'Child Care' },
      { name: 'Child Immunity Treatment', price: 1400, category: 'Child Care' },
    ],
  },
];

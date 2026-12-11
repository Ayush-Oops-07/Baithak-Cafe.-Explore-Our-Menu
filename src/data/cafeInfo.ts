export const CAFE_INFO = {
  name: 'Baithak Cafe',
  ownerName: 'Raj',
  tagline: 'YOUR HAPPY PLACE TO HANG OUT.',
  heroSubtitle:
    'Shake it, sip it, snack on it. Discover your favourite flavours at Baithak Cafe.',
  aboutStatement:
    'More than just a cafe, Baithak is a place to pause, connect and enjoy every sip and bite.',
  address: {
    line1: 'In front of Shivam Palace,',
    line2: 'Kurra Road, Rath,',
    line3: 'Uttar Pradesh – 210431, India.',
    full: 'In front of Shivam Palace, Kurra Road, Rath, Uttar Pradesh – 210431, India.',
  },
  phoneDisplay: '+91 95552 10971',
  phoneRaw: '919555210971',
  whatsappUrl: 'https://wa.me/919555210971',
  email: 'thebaithakcaferath@gmail.com',
  instagramUrl: 'https://www.instagram.com/thebaithakcafe_rath/',
  instagramHandle: '@thebaithakcafe_rath',
  googleMapsUrl: 'https://maps.app.goo.gl/j3bkbNZSirH72UUv6',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Baithak+Cafe+Kurra+Road+Rath+Uttar+Pradesh+210431&output=embed',
  freeDeliveryThreshold: 499,
  credits: {
    developerName: 'Ayush',
    developerUrl: 'https://ayushops.in',
    studioName: 'AKA AI Studio',
    studioUrl: 'https://akaaistudio.in',
  },
};

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: 'ambience' | 'hangout' | 'kitchen';
  span?: 'tall' | 'wide' | 'square';
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'ambience-2',
    src: '/assets/cafe/ambiance-2.webp',
    alt: 'Chocolate-drizzled cold coffee shakes beside a chessboard and tic-tac-toe at Baithak Cafe',
    caption: 'Thick chocolate shakes & board games at our signature marble tables',
    category: 'hangout',
    span: 'tall',
  },
  {
    id: 'ambience-7',
    src: '/assets/cafe/ambiance-7.webp',
    alt: 'Cozy velvet armchairs and chalkboard food mural inside Baithak Cafe Rath',
    caption: 'Warm armchair seating beneath our hand-drawn cafe mural',
    category: 'ambience',
    span: 'tall',
  },
  {
    id: 'ambience-6',
    src: '/assets/cafe/ambiance-6.webp',
    alt: 'Friends laughing and playing UNO cards with hot Maggi at Baithak Cafe',
    caption: 'Where friends gather — UNO nights, laughter & hot snacks',
    category: 'hangout',
    span: 'wide',
  },
  {
    id: 'ambience-1',
    src: '/assets/cafe/ambiance-1.webp',
    alt: 'Warm golden pendant lights casting shadows inside Baithak Cafe',
    caption: 'Moody amber pendant lighting & curated wall art',
    category: 'ambience',
    span: 'tall',
  },
  {
    id: 'ambience-4',
    src: '/assets/cafe/ambiance-4.webp',
    alt: 'Baithak Cafe service counter with marble finish and warm spotlights',
    caption: 'The brew & bake bar — fresh orders prepared live',
    category: 'kitchen',
    span: 'square',
  },
  {
    id: 'ambience-5',
    src: '/assets/cafe/ambiance-5.webp',
    alt: 'Speckled ceramic teacups, kettle, and potted greens on glass shelves',
    caption: 'Artisanal chai service & warm sunlit shelves',
    category: 'ambience',
    span: 'tall',
  },
  {
    id: 'ambience-3',
    src: '/assets/cafe/ambiance-3.webp',
    alt: 'Inside the Baithak Cafe bar with chalk doodle art and spotlights',
    caption: 'Evening vibes behind the Baithak bar',
    category: 'kitchen',
    span: 'square',
  },
  {
    id: 'dish-pizza',
    src: '/assets/cafe/real-pizza.webp',
    alt: 'Freshly loaded cheese and paneer pizza from Baithak Cafe kitchen',
    caption: 'Fresh from the kitchen — loaded mozzarella & spice-dusted crust',
    category: 'kitchen',
    span: 'square',
  },
  {
    id: 'dish-garlic-bread',
    src: '/assets/cafe/real-garlic-bread.webp',
    alt: 'Toasted cheese garlic bread topped with black olives at Baithak Cafe',
    caption: 'Golden toasted garlic bread with olives & signature drizzle',
    category: 'kitchen',
    span: 'square',
  },
  {
    id: 'dish-maggie',
    src: '/assets/cafe/real-maggie.webp',
    alt: 'Steaming masala Maggi topped with chilli flakes at Baithak Cafe',
    caption: 'Signature spiced Masala Maggi — an all-time Baithak favourite',
    category: 'kitchen',
    span: 'square',
  },
];

export const ORIGINAL_MENU_CARDS = [
  {
    id: 'menu-mocktails',
    title: 'Mocktail Menu Card',
    subtitle: 'Original Printed Mocktail Selection',
    src: '/assets/menu-cards/menu-mocktails.webp',
  },
  {
    id: 'menu-shakes',
    title: 'Shakes, Tea & Coffee Card',
    subtitle: 'Milkshakes, Cold Coffee & Hot Brews',
    src: '/assets/menu-cards/menu-shakes.webp',
  },
  {
    id: 'menu-food',
    title: 'Snacks, Maggi, Sandwich & Pizza Card',
    subtitle: 'Fresh Bites & Stone-Baked Pizzas',
    src: '/assets/menu-cards/menu-food.webp',
  },
];

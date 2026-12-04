export const HOTEL_INFO = {
  name: 'Crescent The Fern Budhni',
  shortName: 'CRESCENT',
  brandSub: 'The Fern · Budhni',
  phone: '07562351616',
  phoneHref: 'tel:07562351616',
  address: 'NH 46, Bhopal Nagpur Highway, Bansapur, Madhya Pradesh 466445',
  shortAddress: 'NH 46, Bansapur, Budhni, MP 466445',
  email: 'reservations@crescentfernbudhni.com',
  checkIn: '2:00 PM',
  checkOut: '12:00 PM',
  tagline: 'Modern architectural hospitality along NH 46, crafted for serene stays, fine dining, and executive retreats.',
};

export const NAV_LINKS = [
  { label: 'Spaces', href: '#spaces' },
  { label: 'Amenities', href: '#why-us' },
  { label: 'Dining', href: '#spaces', filter: 'Dining' },
  { label: 'Meetings', href: '#spaces', filter: 'Events' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_DATA = {
  headline: ['Refined Hospitality', 'Amidst Serene Greens', 'in Budhni'],
  subheadline:
    'Contemporary architecture meets warm Madhya Pradesh hospitality. Designed for restful stays, culinary experiences, and seamless business gatherings on NH 46.',
  primaryCta: 'Book Your Stay',
  secondaryCta: 'Explore Property Tour',
  heroImage: '/images/caption.jpg',
  highlightCard: {
    image: '/images/lobby-reception-area.jpg',
    title: 'Personalized Stays & Curated Comfort',
    linkLabel: 'Learn more',
  },
};

export const WHY_CHOOSE_US = {
  eyebrow: 'WHY CHOOSE CRESCENT',
  heading: ['Elegance. Comfort.', 'Attention to Detail.'],
  description:
    'We create stays guests remember — from sunlit balcony rooms and multi-cuisine dining to dedicated highway convenience.',
  cards: [
    {
      id: 'rooms',
      icon: 'BedDouble',
      title: 'Hill-View King Rooms',
      description:
        'Spacious contemporary guestrooms with private glass balconies overlooking lush forested hills.',
      stat: 'King',
      statLabel: 'Private balcony suites',
    },
    {
      id: 'dining',
      icon: 'Utensils',
      title: 'Curated All-Day Dining',
      description:
        'Sophisticated restaurant interiors serving regional specialties and global favorites with pool views.',
      stat: 'All-Day',
      statLabel: 'Multi-cuisine dining',
    },
    {
      id: 'events',
      icon: 'Briefcase',
      title: 'Executive Boardroom',
      description:
        'Warm wood-paneled U-shaped meeting space tailored for leadership offsites and corporate briefings.',
      stat: 'AV-Ready',
      statLabel: 'Dedicated boardroom',
    },
    {
      id: 'service',
      icon: 'Headphones',
      title: '24/7 Front Desk & Care',
      description:
        'Always welcoming on NH 46 with prompt concierge assistance, fitness access, and effortless check-in.',
      stat: '24/7',
      statLabel: 'Guest assistance',
    },
  ],
};

export const SPACES = [
  {
    id: 'king-balcony-room',
    category: 'Stays',
    title: 'King Balcony Guestroom',
    specs: ['King Bed', 'Private Balcony', 'Forest Hill View'],
    image: '/images/guestroom-king-bed-balcony.jpg',
    shortDesc:
      'Serene pastel tones, plush king bedding, lounge seating, and floor-to-ceiling sliding glass opening onto green hills.',
    highlights: [
      'Private furnished balcony with panoramic green views',
      'Plush king-size bed with premium linens',
      'Dedicated dining/work nook & smart flat-screen TV',
      'Cozy teal lounge sofa & ambient cove lighting',
    ],
  },
  {
    id: 'fine-dining-restaurant',
    category: 'Dining',
    title: 'Signature Dining Room',
    specs: ['Multi-Cuisine', 'Poolside Vista', 'Curated Menu'],
    image: '/images/restaurant.jpg',
    secondaryImage: '/images/restaurant (1).jpg',
    shortDesc:
      'Black marble columns, sculpted burnt-terracotta banquettes, and sunlit arched windows overlooking the landscaped grounds.',
    highlights: [
      'Breakfast, lunch, and dinner service daily',
      'Plush curved banquette & private table seating',
      'Warm ambient sconces & marble dining tables',
      'Views overlooking the central courtyard & pool',
    ],
  },
  {
    id: 'executive-boardroom',
    category: 'Events',
    title: 'Executive Boardroom',
    specs: ['U-Shape Table', 'Wood Paneling', 'Corporate Ready'],
    image: '/images/boardroom.jpg',
    shortDesc:
      'An intimate, acoustically calm conference suite featuring a sleek U-shaped table and rich walnut wall detailing.',
    highlights: [
      'Ergonomic executive armchairs around U-shape table',
      'Custom recessed ceiling lighting for presentations',
      'High-speed Wi-Fi & seamless meeting support',
      'Tailored refreshment & business lunch service',
    ],
  },
  {
    id: 'grand-atrium-lobby',
    category: 'Spaces',
    title: 'Grand Atrium & Lounge',
    specs: ['Double-Height', 'Marble Medallion', 'Art Chandelier'],
    image: '/images/lobby-lounge.jpg',
    shortDesc:
      'A dramatic double-height arrival atrium anchored by inlaid black-and-white marble floors and a bespoke glass sculpture.',
    highlights: [
      'Bespoke suspended glass chandelier centerpiece',
      'Mezzanine gallery & plush lounge seating corners',
      'Seamless arrival and valet welcome experience',
      'Direct flow to reception, dining, and elevators',
    ],
  },
  {
    id: 'reception-concierge',
    category: 'Spaces',
    title: 'Reception & Concierge',
    specs: ['24/7 Desk', 'Chevron Brass', 'Express Check-In'],
    image: '/images/lobby-reception-area.jpg',
    shortDesc:
      'Opulent black marble and gold-chevron reception counter backed by backlit book-matched stone and sculptural accents.',
    highlights: [
      '24-hour front desk & local travel assistance',
      'Express check-in and luggage support',
      'Signature crystal branch chandelier & art gallery feel',
      'Direct phone support at 07562351616',
    ],
  },
  {
    id: 'fitness-studio',
    category: 'Wellness',
    title: 'Modern Fitness Studio',
    specs: ['Cardio & Weights', 'Garden Light', 'Open Daily'],
    image: '/images/fitness-center.jpg',
    shortDesc:
      'Bright, wood-accented workout studio equipped with commercial treadmills, multi-station strength gear, and free weights.',
    highlights: [
      'Precor treadmills facing sunlit leafy windows',
      'Multi-function cable machine & free weight rack',
      'Full-wall mirrors & warm oak-slat acoustics',
      'Complimentary access for all resident guests',
    ],
  },
];

export const GALLERY_IMAGES = [
  {
    src: '/images/caption.jpg',
    title: 'Architectural Exterior',
    caption: 'Iconic geometric facade & landscaped water court along NH 46',
  },
  {
    src: '/images/lobby-lounge.jpg',
    title: 'Double-Height Atrium',
    caption: 'Inlaid marble medallion floor & suspended glass installation',
  },
  {
    src: '/images/lobby-reception-area.jpg',
    title: 'Concierge & Reception',
    caption: 'Gold-chevron desk with book-matched marble & warm lighting',
  },
  {
    src: '/images/guestroom-king-bed-balcony.jpg',
    title: 'King Balcony Room',
    caption: 'Hilltop forest views from a tranquil private balcony',
  },
  {
    src: '/images/restaurant.jpg',
    title: 'All-Day Restaurant',
    caption: 'Contemporary marble and terracotta seating for relaxed dining',
  },
  {
    src: '/images/restaurant (1).jpg',
    title: 'Dining Panorama',
    caption: 'Sunlit dining hall looking out onto the courtyard gardens',
  },
  {
    src: '/images/boardroom.jpg',
    title: 'Executive Boardroom',
    caption: 'Private U-shaped conference room for focused discussions',
  },
  {
    src: '/images/fitness-center.jpg',
    title: 'Fitness Studio',
    caption: 'Natural-light cardio & strength training space',
  },
];

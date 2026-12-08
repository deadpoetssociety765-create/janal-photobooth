export interface BoothOption {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  price: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  secondaryImage: string;
  secondaryAlt: string;
}

export interface HowItWorksStep {
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Photo Strips' | 'The Booth' | 'Keepsakes' | 'Press';
  caption: string;
  image: string;
  alt: string;
  frameStyle: 'strip' | 'polaroid' | 'editorial';
  rotation: number;
}

export interface ReviewItem {
  id: string;
  author: string;
  visitContext: string;
  rating: number;
  text: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface InstagramPost {
  id: string;
  image: string;
  alt: string;
  caption: string;
  likes: string;
}

export const JANNAL_CONTACT = {
  brandName: 'JANNAL',
  tamilName: 'ஜன்னல்',
  tagline: 'A Window of Memories',
  phoneDisplay: '088258 14021',
  phoneHref: 'tel:+918825814021',
  whatsappHref:
    'https://wa.me/918825814021?text=Hi%20JANNAL!%20I%20would%20love%20to%20know%20more%20about%20the%20photo%20booth%20at%20Express%20Avenue%20Mall.',
  instagramHandle: '@the.jannal',
  instagramUrl: 'https://www.instagram.com/the.jannal/',
  googleListingUrl: 'https://share.google/fmlWCqFr2QhyxiGT2',
  addressLine1: '3rd Floor, Express Avenue Mall (Near Escalators & Lifestyle)',
  addressLine2: 'Whites Road, Royapettah, Chennai, Tamil Nadu 600014',
  hoursDisplay: 'Open Daily · 10:00 AM – 10:00 PM',
  priceHeadline: '₹299 for 2 Instant Strips',
  ratingSummary: '4.9 ★ on Google · Express Avenue Mall',
};

export const HERO_COLLAGE_PHOTOS = [
  {
    src: './images/strips-wall.webp',
    alt: 'Friends holding freshly printed golden-border JANNAL photo strips in front of the studio wall',
    label: '2 Instant Strips · ₹299',
  },
  {
    src: './images/booth-heritage-exterior.webp',
    alt: 'Exterior of JANNAL heritage wooden photo booth with marquee sign and strip gallery wall',
    label: 'Heritage Cabin',
  },
  {
    src: './images/keepsake-envelope.webp',
    alt: 'JANNAL burgundy gold-foiled strip sleeve beside a kraft wax-sealed Anjal envelope',
    label: 'Gold-Foil Sleeves',
  },
  {
    src: './images/magnetic-frames.webp',
    alt: 'Carved wooden magnetic frames displaying four-pose JANNAL photo strips',
    label: 'Magnetic Frames',
  },
];

export const BOOTHS_SLIDER_DATA: BoothOption[] = [
  {
    id: 'classic-booth',
    tag: 'Signature Analog Experience · ₹299',
    title: 'Classic Photo Booth',
    subtitle: 'Velvet curtains, studio flash & twin film strips',
    price: '₹299 / 2 Strips',
    description:
      'Step behind heavy crimson velvet curtains into our 1960s South-Indian heritage cabin. Powered by a crisp DSLR studio rig, four rapid-fire poses print out in seconds as two classic film-perforated photo strips you can split with your favorite person.',
    highlights: [
      '4 poses per session with 3-2-1 live screen countdown',
      'Choice of warm vintage colour, classic B&W, or signature saffron frame',
      'Two physical glossy photo strips printed instantly on-site',
      'Optional carved wooden magnetic frames, keychains & Anjal sleeves',
    ],
    image: './images/booth-heritage-exterior.webp',
    imageAlt: 'JANNAL Classic Photo Booth wooden heritage cabin exterior with glowing marquee sign',
    secondaryImage: './images/strips-wall.webp',
    secondaryAlt: 'Hand holding two matching classic JANNAL four-pose photo strips',
  },
  {
    id: 'mirror-selfie-booth',
    tag: 'Interactive Reflection Station · Express Avenue',
    title: 'Mirror & Selfie Booth',
    subtitle: 'Stained-glass charm meets full-frame mirror framing',
    price: 'Walk-In Ready',
    description:
      'Designed for spontaneous group fits, pre-movie hangouts, and couple portraits inside Express Avenue Mall. Check your look in real time through our stained-glass inspired mirror framing, pick your custom Chennai border template, and walk away with studio-lit prints.',
    highlights: [
      'Live full-reflection preview so every smile & angle lands cleanly',
      'Soft, flattering warm studio lighting calibrated inside the booth',
      'Fits solo portraits, couples, or squished groups of friends',
      'Direct walk-in kiosk on the 3rd Floor — zero booking required',
    ],
    image: './images/booth-ea-front.webp',
    imageAlt: 'JANNAL booth storefront at Express Avenue Mall with stained glass window door and warm lanterns',
    secondaryImage: './images/booth-velvet-curtain.webp',
    secondaryAlt: 'Close-up of JANNAL crimson velvet curtain entrance and terracotta roof tiles',
  },
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    number: '01',
    title: 'Walk in',
    description:
      'Spot our tiled heritage booth on the 3rd Floor of Express Avenue Mall, Royapettah—no prior appointment needed.',
    image: './images/booth-ea-front.webp',
    imageAlt: 'Front view of the JANNAL booth inside Express Avenue Mall beside the escalators',
  },
  {
    number: '02',
    title: 'Pick your booth & frame',
    description:
      'Step behind the crimson curtain or mirror setup and select classic monochrome, warm sepia, or our signature Chennai saffron strip.',
    image: './images/booth-velvet-curtain.webp',
    imageAlt: 'Crimson velvet curtains guarding the entrance to JANNAL photo booth',
  },
  {
    number: '03',
    title: 'Strike a pose',
    description:
      'Watch the live viewfinder, hear the 3-2-1 countdown, and snap four candid frames under flattering studio lighting.',
    image: './images/strips-wall.webp',
    imageAlt: 'Friends posing happily in four frames on a golden JANNAL photo strip',
  },
  {
    number: '04',
    title: 'Take home your prints',
    description:
      'Collect two freshly printed strips from the slot in seconds—and dress them in gold-foiled sleeves, keychains, or magnetic wood frames.',
    image: './images/keepsake-envelope.webp',
    imageAlt: 'JANNAL maroon gold-embossed photo strip sleeve and wax-sealed kraft envelope',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Twin Golden Strips',
    category: 'Photo Strips',
    caption: 'Four poses, two matching perforated film strips — one for you, one for your best friend.',
    image: './images/strips-wall.webp',
    alt: 'Two friends holding golden JANNAL photo strips against the dark studio memory wall',
    frameStyle: 'strip',
    rotation: -2.2,
  },
  {
    id: 'gal-2',
    title: 'The Carved Magnetic Frame',
    category: 'Keepsakes',
    caption: 'Intricately carved dark-wood magnetic frames built to stick straight onto your fridge or cupboard.',
    image: './images/magnetic-frames.webp',
    alt: 'Hands holding a carved wooden magnetic frame showcasing a four-pose JANNAL strip',
    frameStyle: 'polaroid',
    rotation: 1.8,
  },
  {
    id: 'gal-3',
    title: 'Gold-Foil Sleeve & Anjal',
    category: 'Keepsakes',
    caption: 'Signature burgundy foil-stamped strip sleeves paired with wax-sealed kraft Anjal letter envelopes.',
    image: './images/keepsake-envelope.webp',
    alt: 'Burgundy JANNAL sleeve with gold crest beside a wax-sealed kraft Anjal envelope',
    frameStyle: 'polaroid',
    rotation: -1.4,
  },
  {
    id: 'gal-4',
    title: 'Express Avenue Kiosk',
    category: 'The Booth',
    caption: 'Our Chennai heritage facade right next to the 3rd Floor escalators at Express Avenue Mall.',
    image: './images/booth-ea-front.webp',
    alt: 'JANNAL photo booth front elevation at Express Avenue Mall with brass lanterns and stained glass panels',
    frameStyle: 'editorial',
    rotation: 1.5,
  },
  {
    id: 'gal-5',
    title: 'Behind the Velvet Curtain',
    category: 'The Booth',
    caption: 'Terracotta roof tiles, warm hanging brass lanterns, and a plush red curtain that shuts out the mall rush.',
    image: './images/booth-velvet-curtain.webp',
    alt: 'Evening atmospheric view of JANNAL red velvet curtain doorway and lantern',
    frameStyle: 'strip',
    rotation: -1.9,
  },
  {
    id: 'gal-6',
    title: 'Featured in The Hindu',
    category: 'Press',
    caption: '"Photo-booths have come to stay in Chennai" — founders Amritha Sivasamy & Hemcharan Pammi in The Hindu.',
    image: './images/press-the-hindu.webp',
    alt: 'The Hindu newspaper article featuring JANNAL founders Amritha Sivasamy and Hemcharan Pammi',
    frameStyle: 'editorial',
    rotation: 1.2,
  },
];

export const GOOGLE_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Ranjana T.',
    visitContext: 'Express Avenue Mall · Weekend Visit',
    rating: 5,
    text: 'It is all about the nostalgia trip—stepping inside feels like travelling straight back to the 1980s. The instant strips came out super crisp and warm.',
  },
  {
    id: 'rev-2',
    author: 'Kavya & Siddharth',
    visitContext: 'Date Night at EA · Classic Booth',
    rating: 5,
    text: 'Hands down the cutest stop on the 3rd floor of Express Avenue. ₹299 gives you two strips so we did not even have to fight over who keeps the photo!',
  },
  {
    id: 'rev-3',
    author: 'Nandhini M.',
    visitContext: 'Girls Day Out · Magnetic Frame',
    rating: 5,
    text: 'Loved the South-Indian vintage jannal look with the tiled roof and brass lanterns. We grabbed the carved magnetic wooden frame too—looks gorgeous on my desk.',
  },
  {
    id: 'rev-4',
    author: 'Arjun Krishnan',
    visitContext: 'Pre-Movie Stop · Group of 4',
    rating: 5,
    text: 'Four of us squeezed behind the red velvet curtain before our Escape Cinemas show and laughed the entire 60 seconds. Quick, clean prints in seconds.',
  },
  {
    id: 'rev-5',
    author: 'Meenakshi Sundaram',
    visitContext: 'Family Visit · Anjal Keepsake',
    rating: 5,
    text: 'A refreshing analog keepsake in the middle of a busy mall. The burgundy gold-foil sleeve and wax-sealed envelope made it feel like a real treasure.',
  },
  {
    id: 'rev-6',
    author: 'Pranav & Diya',
    visitContext: 'Anniversary Walk-In · EA Mall',
    rating: 5,
    text: 'Lighting inside the booth is surprisingly flattering—no harsh shadows at all. The 3-2-1 countdown builds the best candid moments.',
  },
];

export const INSTAGRAM_FEED_POSTS: InstagramPost[] = [
  {
    id: 'ig-1',
    image: './images/strips-wall.webp',
    alt: 'Twin orange-gold film strips held in front of JANNAL photo wall',
    caption: 'Two strips, four frames, zero retakes needed. ₹299 at Express Avenue.',
    likes: '1,420',
  },
  {
    id: 'ig-2',
    image: './images/booth-heritage-exterior.webp',
    alt: 'JANNAL heritage wooden booth exterior and strip display wall',
    caption: 'Stepping behind the curtain feels like a little Chennai time capsule.',
    likes: '2,180',
  },
  {
    id: 'ig-3',
    image: './images/keepsake-envelope.webp',
    alt: 'JANNAL burgundy foil sleeve and wax sealed kraft envelope',
    caption: 'Slip your strips into a foil sleeve or seal them inside an Anjal letter.',
    likes: '985',
  },
  {
    id: 'ig-4',
    image: './images/magnetic-frames.webp',
    alt: 'Wooden magnetic frames with four-pose photo strips',
    caption: 'Our carved wooden magnetic frames are back in stock at EA Mall.',
    likes: '1,640',
  },
  {
    id: 'ig-5',
    image: './images/booth-ea-front.webp',
    alt: 'JANNAL Express Avenue Mall kiosk front with stained glass door',
    caption: 'Find the terracotta roof right beside the 3rd Floor escalators at EA.',
    likes: '1,890',
  },
  {
    id: 'ig-6',
    image: './images/press-the-hindu.webp',
    alt: 'The Hindu newspaper article spotlighting JANNAL Chennai',
    caption: 'Grateful to see Chennai embrace slow, tangible analog memories in The Hindu.',
    likes: '3,050',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Where exactly is JANNAL located inside Express Avenue Mall?',
    answer:
      'You will find us on the 3rd Floor of Express Avenue Mall, Whites Road, Royapettah, Chennai—right beside the main escalators near Lifestyle and Crocs. Look for our terracotta-tiled roof and warm hanging brass lanterns.',
  },
  {
    id: 'faq-2',
    question: 'What are your opening hours?',
    answer:
      'We are open every single day of the week—Monday through Sunday, including weekends and public holidays—from 10:00 AM to 10:00 PM matching Express Avenue Mall timings.',
  },
  {
    id: 'faq-3',
    question: 'How much does a photo booth session cost?',
    answer:
      'A classic automated photo booth session is ₹299 and includes two identical printed 4-pose photo strips so you can keep one and share the other. Carved wooden magnetic frames, acrylic keychains, and wax-sealed Anjal sleeves are available as add-ons.',
  },
  {
    id: 'faq-4',
    question: 'Do I need to book an appointment before visiting?',
    answer:
      'No appointment is needed! JANNAL is a completely walk-in studio experience. Just stroll up to the booth while you are shopping, grabbing coffee, or catching a movie at EA Mall.',
  },
  {
    id: 'faq-5',
    question: 'How many people can fit inside the booth at once?',
    answer:
      'Two to three people fit comfortably on the cushioned wooden bench, and playful groups of four friends squeeze in all the time for cosy, laugh-out-loud strips.',
  },
  {
    id: 'faq-6',
    question: 'How long does the whole experience take?',
    answer:
      'Under three minutes from stepping behind the curtain to holding warm printed strips in your hand! You get a crisp 3-2-1 countdown before each of the 4 poses, and prints dispense almost immediately.',
  },
  {
    id: 'faq-7',
    question: 'What is the difference between the Classic Booth and Mirror Booth?',
    answer:
      'The Classic Booth gives you the iconic curtained, seated vintage cabin with 4-pose perforated strips. Our Mirror / Selfie Booth lets you see your full reflection while framing larger group shots or outfit-check portraits with custom JANNAL borders.',
  },
  {
    id: 'faq-8',
    question: 'Can I book JANNAL or contact you for mall timings & collaborations?',
    answer:
      'Yes! Call or WhatsApp us directly on 088258 14021, or drop us a DM on Instagram at @the.jannal for quick questions, bulk keepsake enquiries, or private pop-up requests.',
  },
];

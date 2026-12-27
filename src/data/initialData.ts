/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  ServiceItem, 
  GalleryItem, 
  ReviewItem, 
  WebsiteSettings, 
  SiteContent 
} from '../types/index.ts';

export const INITIAL_SERVICE_CATEGORIES: string[] = [
  'PREMIUM PACKING & HAMPERS',
  'INTIMATE HOME DECOR'
];

export const INITIAL_GALLERY_CATEGORIES: string[] = [
  'Haldi',
  'Mehendi',
  'Roka',
  'Trousseau Packing',
  'Gift Hampers',
  'Wedding Decor'
];

export const INITIAL_SERVICES: ServiceItem[] = [
  // CATEGORY A: PREMIUM PACKING & HAMPERS
  {
    id: 'srv-1',
    title: 'Exclusive Trousseau & Saree Packing Platters',
    description: 'Regal velvet and antique zardozi-bordered platters tailored for the bride’s sarees, lehengas, and couture garments. Embellished with bespoke royal brooch pins and hand-folded silk accents.',
    category: 'PREMIUM PACKING & HAMPERS',
    imageUrl: '/images/trousseau_packing_hamper_1793530651439.jpg',
    startingPrice: '₹1,499 per platter',
    inclusions: [
      'Handcrafted deep velvet base with gold trim',
      'Custom color theme coordination (Maroon, Ivory, Rose Gold)',
      'Moisture-safe garment protection wraps',
      'Personalized family initials monogram tags'
    ],
    isPublished: true,
    createdAt: '2026-01-15T10:00:00.000Z'
  },
  {
    id: 'srv-2',
    title: 'Designer Ring Ceremony Trays & Platters',
    description: 'Statement engagement ring trays featuring velvet cases, fresh baby’s breath florals, champagne gold lotus motifs, and luminous crystal details for unforgettable ring exchange memories.',
    category: 'PREMIUM PACKING & HAMPERS',
    imageUrl: '/images/ring_ceremony_tray_1793530652590.jpg',
    startingPrice: '₹2,999 onwards',
    inclusions: [
      'Twin luxury velvet ring presentation boxes',
      'Fresh floral ring bed styling with exotic fillers',
      'LED ambient illumination base',
      'Customized acrylic couple nameplate'
    ],
    isPublished: true,
    createdAt: '2026-01-16T11:00:00.000Z'
  },
  {
    id: 'srv-3',
    title: 'Sagan Baskets & Creative Invitation Hampers',
    description: 'Artisanal sagan baskets filled with dry fruits, gourmet sweets, and royal wedding invitation cards enclosed in embroidered raw silk and brocade potlis.',
    category: 'PREMIUM PACKING & HAMPERS',
    imageUrl: '/images/trousseau_packing_hamper_1793530651439.jpg',
    startingPrice: '₹899 per hamper',
    inclusions: [
      'Sturdy handcrafted cane and metal baskets',
      'Bespoke gift arrangement and organza ribbon styling',
      'Custom shagun silver coin holders',
      'Customized greeting stationery'
    ],
    isPublished: true,
    createdAt: '2026-01-17T12:00:00.000Z'
  },
  {
    id: 'srv-4',
    title: 'Customized Shagun Envelopes & Potli Bags',
    description: 'Opulent shagun lifafas and embellished potli bags adorned with pearl tassels, zari embroidery, gota patti work, and royal crest stamps for your closest blessings.',
    category: 'PREMIUM PACKING & HAMPERS',
    imageUrl: '/images/trousseau_packing_hamper_1793530651439.jpg',
    startingPrice: '₹150 per unit (sets of 25+)',
    inclusions: [
      'Heavy textured 350 GSM handmade paper with velvet linings',
      'Hand-stitched pearl and gotta latkans',
      'Custom wax seal stamped with bride/groom initials'
    ],
    isPublished: true,
    createdAt: '2026-01-18T13:00:00.000Z'
  },

  // CATEGORY B: INTIMATE HOME DECOR
  {
    id: 'srv-5',
    title: 'Terrace & Living Room Haldi/Mehendi Setups',
    description: 'Turn your home terrace or living hall into an Instagram-worthy paradise with cascading marigold canopies, brass urli centerpieces, vibrant cushions, and floral jharokhas.',
    category: 'INTIMATE HOME DECOR',
    imageUrl: '/images/haldi_mehendi_setup_1793530653738.jpg',
    startingPrice: '₹14,999 onwards',
    inclusions: [
      'Authentic fresh genda phool (orange & yellow) curtain backdrops',
      'Hand-carved brass urli seating focal point with floating diyas',
      'Boho-traditional floor low-seating mattress and bolsters',
      'Fairy lights setup and festive hanging bells'
    ],
    isPublished: true,
    createdAt: '2026-01-19T14:00:00.000Z'
  },
  {
    id: 'srv-6',
    title: 'Roka & Engagement Backdrop Decoration',
    description: 'Bespoke backdrop setups crafted with lush tuberose trails, blush drapes, antique brass lamp stands, and customized warm neon couple name signs for intimate home rituals.',
    category: 'INTIMATE HOME DECOR',
    imageUrl: '/images/hero_wedding_decor_1793530650227.jpg',
    startingPrice: '₹19,999 onwards',
    inclusions: [
      '8x8 ft royal wooden arch / velvet drape backdrop',
      'Fresh floral arrangements (Roses, Carnations, Tuberoses)',
      'Warm ambient LED uplighting and warm chandeliers',
      'Customized acrylic / neon couple name sign'
    ],
    isPublished: true,
    createdAt: '2026-01-20T15:00:00.000Z'
  },
  {
    id: 'srv-7',
    title: 'Traditional Gate & Entry Floral Decor',
    description: 'Welcome wedding guests with regal torans of red roses, rajnigandha, traditional hanging brass bells, and auspicious floor rangoli with candle clusters at your home doorway.',
    category: 'INTIMATE HOME DECOR',
    imageUrl: '/images/royal_entry_decor_1793530653573.jpg',
    startingPrice: '₹7,999 onwards',
    inclusions: [
      'Full door arch fresh floral framing (roses + tuberoses)',
      'Hanging brass temple bells and antique glass lanterns',
      'Floor fresh petal rangoli with brass oil lamps',
      'Customized welcoming easel stand'
    ],
    isPublished: true,
    createdAt: '2026-01-21T16:00:00.000Z'
  },
  {
    id: 'srv-8',
    title: 'Bridal Entry Chadar & Photo Props',
    description: 'Magical floral entry chadar woven with fresh white blossoms, hanging kaleere, LED fairy strands, and custom quirky photobooth signage for home wedding photography.',
    category: 'INTIMATE HOME DECOR',
    imageUrl: '/images/haldi_mehendi_setup_1793530653738.jpg',
    startingPrice: '₹4,999 onwards',
    inclusions: [
      'Lightweight wooden entry chadar with fresh tuberose & rose hangings',
      'Battery-operated micro fairy light weaving',
      'Set of 8 quirky hand-painted photo props (Ladkiwale, Desi Swag, etc.)',
      'Easy carry handles with velvet grip'
    ],
    isPublished: true,
    createdAt: '2026-01-22T17:00:00.000Z'
  }
];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Terrace Haldi Celebration at Model Town',
    description: 'Vibrant marigold drapes, brass urli with rose water, and festive Indian print cushions on an open terrace.',
    category: 'Haldi',
    imageUrl: '/images/haldi_mehendi_setup_1793530653738.jpg',
    featured: true,
    createdAt: '2026-02-01T10:00:00.000Z'
  },
  {
    id: 'gal-2',
    title: 'Royal Bridal Trousseau Saree Trays',
    description: 'Velvet platters with antique gold zardozi borders, embellished shagun potli bags, and personalized tags.',
    category: 'Trousseau Packing',
    imageUrl: '/images/trousseau_packing_hamper_1793530651439.jpg',
    featured: true,
    createdAt: '2026-02-03T11:00:00.000Z'
  },
  {
    id: 'gal-3',
    title: 'Bespoke Sagan Ceremony Platter & Hampers',
    description: 'Wine red velvet bases with champagne gold lotus motifs and twin ring boxes styled with fresh flowers.',
    category: 'Gift Hampers',
    imageUrl: '/images/ring_ceremony_tray_1793530652590.jpg',
    featured: true,
    createdAt: '2026-02-05T12:00:00.000Z'
  },
  {
    id: 'gal-4',
    title: 'Courtyard Traditional Entryway Toran',
    description: 'Grand floral arch framing carved teak doors with brass temple bells and glowing floor diya clusters.',
    category: 'Wedding Decor',
    imageUrl: '/images/royal_entry_decor_1793530653573.jpg',
    featured: true,
    createdAt: '2026-02-07T13:00:00.000Z'
  },
  {
    id: 'gal-5',
    title: 'Intimate Roka Backdrop & Floral Arch',
    description: 'Warm fairy-lit backdrop with rich burgundy and ivory drapes, brass urlis, and ambient royal charm.',
    category: 'Roka',
    imageUrl: '/images/hero_wedding_decor_1793530650227.jpg',
    featured: true,
    createdAt: '2026-02-09T14:00:00.000Z'
  },
  {
    id: 'gal-6',
    title: 'Intimate Home Mehendi Lounge',
    description: 'Joyful yellow and marigold floral cascades with traditional low seating and brass water urli bowl.',
    category: 'Mehendi',
    imageUrl: '/images/haldi_mehendi_setup_1793530653738.jpg',
    featured: true,
    createdAt: '2026-02-11T15:00:00.000Z'
  }
];

export const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    customerName: 'Ananya & Shreyas Sharma',
    rating: 5,
    eventContext: 'Home Haldi & Mehendi Celebration',
    reviewText: 'Reetti Riwaaj turned our simple terrace into a Bollywood dream setup! The fresh genda phool fragrance, the authentic brass urli, and the attention to detail blew all our relatives away. Best of all, it didn’t cost a fortune like typical banquet hall vendors.',
    status: 'approved',
    createdAt: '2026-02-14T09:30:00.000Z'
  },
  {
    id: 'rev-2',
    customerName: 'Priya Mehra',
    rating: 5,
    eventContext: 'Bridal Trousseau & Saree Packing',
    reviewText: 'Every single saree platter and potli was packaged with royal perfection. The velvet borders and personalized monograms were so aesthetic that everyone in my in-laws family kept asking who did the packing! Thank you Reetti Riwaaj!',
    status: 'approved',
    createdAt: '2026-02-18T14:15:00.000Z'
  },
  {
    id: 'rev-3',
    customerName: 'Vikram & Radhika Goel',
    rating: 5,
    eventContext: 'Roka & Ring Ceremony Platter',
    reviewText: 'The ring tray was majestic! The lotus motif velvet base with fresh baby breath looked so royal in our official ring exchange photos. Highly recommended for any couple wanting classy, traditional vibes.',
    status: 'approved',
    createdAt: '2026-02-22T17:45:00.000Z'
  },
  {
    id: 'rev-4',
    customerName: 'Sunita Singhania',
    rating: 5,
    eventContext: 'Sagan Baskets & Invitation Packaging',
    reviewText: 'From shagun envelopes to 60 dry fruit hampers, the team delivered everything right on schedule with immaculate neatness. True to their motto: Shadi Aapki, Sajawat Hamari!',
    status: 'approved',
    createdAt: '2026-02-25T11:20:00.000Z'
  }
];

export const INITIAL_SETTINGS: WebsiteSettings = {
  brandName: 'REETTI RIWAAJ',
  hindiName: 'रीति रिवाज',
  primaryTagline: 'Shadi Aapki, Sajawat Hamari!',
  secondaryTagline: 'Ghar Ki Haldi Se Dulhan Ki Packing Tak.',
  phone: '+91 98765 43210',
  whatsapp: '+91 98765 43210',
  email: 'celebrations@reetiriwaaj.com',
  supportEmail: 'support@reetiriwaaj.com',
  consultationHours: 'Monday – Sunday: 9:30 AM – 8:30 PM (IST)',
  businessAddress: 'B-14, Heritage Arcade, Near Hawa Mahal Road, Jaipur / Delhi NCR Hub, India',
  cityState: 'Jaipur, Rajasthan & Delhi NCR',
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d113911.38573983713!2d75.71966144866946!3d26.91243364440073!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396c4adf4c57e281%3A0xce1c63a0cf22e09!2sJaipur%2C%20Rajasthan!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
  mapDirectionsUrl: 'https://maps.google.com/?q=Jaipur+Rajasthan',
  instagramUrl: 'https://instagram.com/reetiriwaaj.official',
  facebookUrl: 'https://facebook.com/reetiriwaaj',
  pinterestUrl: 'https://pinterest.com/reetiriwaaj',
  youtubeUrl: 'https://youtube.com/@reetiriwaaj',
  whatsappUrl: 'https://wa.me/919876543210',
  twitterUrl: 'https://x.com/reetiriwaaj',
  linkedinUrl: 'https://linkedin.com/company/reetiriwaaj',
  googleSheetsWebhookUrl: 'https://script.google.com/macros/s/AKfycbzAtTE_wZECpllOeNICsZ4PsKCD4E73ftPlb2Q3NgQHGgTInOFU3c1lBKg7fsuXwxPL/exec'
};

export const INITIAL_SITE_CONTENT: SiteContent = {
  announcement: {
    enabled: true,
    text: '🌸 Wedding Season Special: Enjoy 15% Savings on Home Decor + Trousseau Packing Combos!',
    linkText: 'Claim Offer',
    linkUrl: '/contact'
  },
  sectionVisibility: {
    announcement: true,
    hero: true,
    welcome: true,
    services: true,
    whyChooseUs: true,
    gallery: true,
    reviews: true,
    ctaBanner: true
  },
  hero: {
    badge: 'देसी रीति रिवाज, नए और मॉडर्न अंदाज़ में',
    title: 'Shadi Aapki, Sajawat Hamari!',
    subtitle: '"घर की हल्दी से दुल्हन की पैकिंग तक"',
    description: 'Celebrating sacred traditions, creating memories, and adding a royal touch to your intimate home functions, Haldi-Mehendi ceremonies, and bespoke bridal trousseau hampers.',
    primaryCtaText: 'Explore Our Services',
    primaryCtaLink: '/services',
    secondaryCtaText: 'Book Consultation',
    backgroundImage: '/images/hero_wedding_decor_1793530650227.jpg'
  },
  welcome: {
    badge: 'Our Philosophy & Roots',
    title: 'Where Traditions Meet Elegance',
    hindiSubtitle: 'रीति रिवाज में आपका स्वागत है!',
    paragraph1: 'Welcome to Reetti Riwaaj! At Reetti Riwaaj, we specialize in making your home weddings and celebrations truly magical and unforgettable.',
    paragraph2: 'We believe that a wedding is not just a union of two souls, but a beautiful festival filled with sacred rituals, rich traditions, and deep emotions. On this special occasion, every single gift you give and every function you host deserves that extra touch of elegance and joy!',
    visionTitle: 'Our Vision: Forget Banquet Hall Markups!',
    visionText: 'Forget the heavy budgets of massive banquet hall decorators! The mission of Reetti Riwaaj is to transform your intimate home functions—like Haldi, Mehendi, and Roka—into grand, Instagram-worthy celebrations without breaking the bank.',
    closingNote: 'From the vibrant yellow hues of your home Haldi to the premium boutique packaging of the bridal trousseau, we handle everything with love and absolute perfection. You focus on welcoming your guests, and leave all the decor and packaging worries to us!',
    imageUrl: '/images/royal_entry_decor_1793530653573.jpg',
    badgeTitle: 'Intimate Home Weddings',
    badgeSubtitle: 'Grand Aesthetics, Friendly Budgets',
    ctaText: 'Plan Your Home Decor'
  },
  servicesSection: {
    badge: 'Handcrafted Decor & Bespoke Packaging',
    title: 'Our Signature Services',
    subtitle: 'From exquisite bride & groom trousseau platters to vibrant terrace Haldi setups, explore our curated collections loaded dynamically.',
    ctaText: 'View All Services & Packages'
  },
  whyChooseUs: {
    badge: 'The Reetti Riwaaj Promise',
    title: 'Why Celebrations Choose Us',
    subtitle: 'A fusion of royal heritage aesthetics, transparent pricing, and attentive personal craftsmanship.',
    features: [
      {
        id: 'feat-1',
        title: 'Affordable Luxury',
        description: 'Grand banquet-grade aesthetics at a fraction of hotel decorator markups. We optimize your intimate spaces without budget strain.',
        icon: 'Crown'
      },
      {
        id: 'feat-2',
        title: 'Traditional with Modern Touch',
        description: 'Authentic Indian customs and rituals preserved with contemporary minimalism, chic pastel accents, and Instagram-worthy framing.',
        icon: 'Sparkles'
      },
      {
        id: 'feat-3',
        title: 'Personalized Designs',
        description: 'Every platter, hamper, and floral gate is customized to your outfit colors, bride/groom monograms, and personal celebration story.',
        icon: 'Palette'
      },
      {
        id: 'feat-4',
        title: 'Attention to Every Detail',
        description: 'From neat ribbon knots to fresh morning-picked marigolds and spotless velvet trays, we take pride in flawless execution.',
        icon: 'Heart'
      }
    ]
  },
  gallerySection: {
    badge: 'Celebration Portfolio',
    title: 'Moments Crafted by Reetti Riwaaj',
    subtitle: 'Explore authentic moments from intimate celebrations, real Haldi backdrops, and handcrafted bridal hampers.',
    ctaText: 'Explore Complete Gallery'
  },
  reviewsSection: {
    badge: 'Heartfelt Words',
    title: 'Love & Blessings from Our Customers',
    subtitle: 'Real stories and verified experiences from families whose celebrations we have had the honor to style.'
  },
  ctaBanner: {
    badge: 'Reserve Your Date Today',
    title: "Let's Make Your Celebrations Unforgettable!",
    subtitle: '"From the smallest rituals to the grandest celebrations, let us add a touch of Reetti Riwaaj to your special moments."',
    primaryButtonText: 'Book Your Consultation',
    secondaryButtonText: 'Contact Us'
  },
  aboutPage: {
    badge: 'Our Roots & Story',
    title: 'Celebrating Traditions, Crafting Memories',
    subtitle: '"घर की हल्दी से दुल्हन की पैकिंग तक"',
    introLead: 'Reetti Riwaaj was founded with a profound mission: restoring heartfelt intimacy and royal artistry to Indian wedding rituals.',
    introEnglish: 'We believe weddings are soulful festivals of love, sacred family traditions, and indelible memories. Rather than forcing families into rigid banquet decorator packages, Reetti Riwaaj brings master artisans, bespoke zardozi trays, and fresh morning floral designs right to your family doorstep.',
    introHindi: 'हमारा मानना है कि शादी केवल दो दिलों का मिलन नहीं, बल्कि पवित्र परंपराओं और खुशियों का उत्सव है। रीति रिवाज आपके घर के हर समारोह को शाही सुंदरता और आधुनिक आकर्षण से सजाता है।',
    timeline: [
      {
        id: 'time-1',
        step: '01',
        title: 'The Sacred Roka & Sagan',
        desc: 'Beginning the auspicious journey with customized shagun envelopes, dry fruit baskets, and engagement ring platters.',
        icon: '💍'
      },
      {
        id: 'time-2',
        step: '02',
        title: 'Vibrant Haldi & Genda Phool',
        desc: 'Drenching your terrace or courtyard with fresh yellow marigold curtains, brass urli centerpieces, and floral chadas.',
        icon: '🌼'
      },
      {
        id: 'time-3',
        step: '03',
        title: 'Joyful Intimate Mehendi',
        desc: 'Styling colorful floor mattress bolsters, brass lanterns, quirky photobooth frames, and evening fairy lighting.',
        icon: '🌿'
      },
      {
        id: 'time-4',
        step: '04',
        title: 'The Royal Bridal Trousseau',
        desc: 'Bespoke packing of sarees, bridal lehengas, footwear, and cosmetics into antique gold-bordered velvet trays.',
        icon: '🎁'
      }
    ],
    team: [
      {
        id: 'team-1',
        role: 'Founder',
        title: 'Founder & Creative Director',
        hindiRole: 'संस्थापक एवं क्रिएटिव डायरेक्टर',
        name: 'Jyoti Aggarwal',
        initials: 'JA',
        quote: '“Bringing royal banquet-grade aesthetics into the intimacy of family homes.”',
        bio: 'The creative visionary behind Reetti Riwaaj. Driven by a deep reverence for Indian cultural heritage, she conceptualized Reetti Riwaaj to democratize luxury decor and trousseau presentation without banquet hall markups.',
        skills: ['Bespoke Trousseau Design', 'Traditional Heritage Aesthetics', 'Creative Styling'],
        badgeColor: 'bg-[#790D25] text-white',
        icon: 'Crown'
      },
      {
        id: 'team-2',
        role: 'Manager',
        title: 'Operations & Client Relations Manager',
        hindiRole: 'प्रबंधक (ऑपरेशंस एवं क्लाइंट रिलेशन)',
        name: 'Aarav Singhania',
        initials: 'AS',
        quote: '“Flawless timelines, clear communication, and total peace of mind for families.”',
        bio: 'The organizational backbone of Reetti Riwaaj. Coordinates client consultations, event delivery schedules, customized packages, and vendor logistics for a stress-free journey.',
        skills: ['Client Concierge', 'Logistics & Timelines', 'Vendor Synchronization'],
        badgeColor: 'bg-[#B8863B] text-white',
        icon: 'Briefcase'
      },
      {
        id: 'team-3',
        role: 'Executor',
        title: 'On-Site Production & Execution Lead',
        hindiRole: 'मुख्य निष्पादक (ऑन-साइट प्रोडक्शन हेड)',
        name: 'Vikas Mehra',
        initials: 'VM',
        quote: '“Turning living rooms and courtyards into vibrant, Instagram-worthy mandaps.”',
        bio: 'Leading our seasoned team of local karigars and master florists, he transforms terraces, backyards, and living rooms with fresh marigold drapery, antique brass urlis, photobooths, and ambient evening lights.',
        skills: ['Rapid Home Staging', 'Fresh Floral Artistry', 'Artisan Karigar Direction'],
        badgeColor: 'bg-[#4B0718] text-[#D6B36A]',
        icon: 'Wrench'
      },
      {
        id: 'team-4',
        role: 'Developer',
        title: 'Lead Platform Engineer & Digital Architect',
        hindiRole: 'मुख्य डेवलपर (डिजिटल प्लेटफॉर्म आर्किटेक्ट)',
        name: 'Mohit Aggarwal',
        initials: 'MA',
        quote: '“Crafting seamless, high-performance technology worthy of royal traditions.”',
        bio: 'Architect of the digital ecosystem powering Reetti Riwaaj. Designed the full-stack architecture with React 19, Vite, real-time Google Sheets cloud sync, zero-trust admin security, and responsive UI.',
        skills: ['React 19 & Vite Stack', 'Cloud Database Architecture', 'Zero-Trust Admin Security'],
        badgeColor: 'bg-[#1E293B] text-[#D6B36A]',
        icon: 'Code2'
      }
    ]
  },
  contactPage: {
    badge: 'Get in Touch',
    title: "Let's Plan Your Celebration",
    subtitle: 'Tell us about your upcoming home Haldi, Mehendi, Roka, or bridal trousseau requirements. Our wedding stylist will craft a personalized quotation.',
    studioTitle: 'Heritage Studio',
    studioTagline: 'शादी आपकी, सजावट हमारी!',
    consultationHours: 'Monday – Sunday: 9:30 AM – 8:30 PM (IST)'
  }
};

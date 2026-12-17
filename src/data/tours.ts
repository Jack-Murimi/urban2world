export interface PricingTier {
  id: string;
  label: string;
  subtitle: string;
  priceKSh: number;
  priceNote?: string;
}

export interface LandmarkChapter {
  id: string;
  stepNumber: number;
  title: string;
  shortLabel: string;
  feelingHook: string;
  outcome: string;
  historicalStory: string[];
  coordinates: { lat: number; lng: number };
  mapPosition: [number, number, number];
  totemType: 'spire' | 'canopy' | 'arch' | 'rail' | 'memorial' | 'museum' | 'matatu';
  image: string;
  imageAlt: string;
  experienceSlug: string;
}

export interface TourExperience {
  slug: string;
  name: string;
  emotionalHeadline: string;
  outcomeSummary: string;
  whatYouFeel: string;
  whatYouLeaveWith: string[];
  duration: string;
  pace: string;
  meetingPoint: string;
  idealFor: string;
  heroImage: string;
  heroAlt: string;
  accentHex: string;
  stopIds: string[];
  included: string[];
  pleaseNote: string;
  seoTitle: string;
  seoDescription: string;
}

export interface TravelerOutcomeStory {
  id: string;
  travelerType: string;
  beforeFeeling: string;
  afterOutcome: string;
  momentOfShift: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'kenyan-citizen',
    label: 'Kenyan Citizens',
    subtitle: 'Valid national ID / passport',
    priceKSh: 1500,
  },
  {
    id: 'intl-student',
    label: 'International Students',
    subtitle: 'Valid student ID card',
    priceKSh: 2000,
  },
  {
    id: 'intl-visitor',
    label: 'International Visitors',
    subtitle: 'Standard adult guest rate',
    priceKSh: 2500,
  },
  {
    id: 'senior',
    label: 'Senior Citizens (60+)',
    subtitle: 'Relaxed, thoughtful pacing',
    priceKSh: 1000,
  },
  {
    id: 'child-6-12',
    label: 'Children (6–12 years)',
    subtitle: 'Engaging stories for young minds',
    priceKSh: 500,
  },
  {
    id: 'child-under-6',
    label: 'Children Under 6',
    subtitle: 'Free with a paying adult',
    priceKSh: 0,
    priceNote: 'Free',
  },
];

export const TOUR_INCLUSIONS: string[] = [
  'A dedicated local Nairobi tour guide',
  'Living historical & cultural storytelling',
  'Curated, safe guided walking experience',
  'Scenic photography stops & local framing tips',
];

export const TOUR_DISCLAIMER =
  'Attraction entrance fees, transport, meals, and personal expenses are not included. Any applicable entrance fees are clearly communicated upfront on WhatsApp before you confirm.';

export const LANDMARK_CHAPTERS: LandmarkChapter[] = [
  {
    id: 'kicc-rooftop',
    stepNumber: 1,
    title: 'KICC Rooftop Helipad',
    shortLabel: 'KICC Sky View',
    feelingHook: 'Watch Nairobi make sense all at once from 28 floors above the streets.',
    outcome: 'You orient yourself to the entire city—replacing first-day overwhelm with calm confidence.',
    historicalStory: [
      'Opened in 1973 in the heart of Nairobi, the Kenyatta International Convention Centre (KICC) stands as a landmark of Kenya’s independence, architectural ambition, and international identity.',
      'Your visit rises to the iconic circular rooftop helipad, where panoramic views reveal the busy city centre, the green canopy of Uhuru Park, surrounding glass towers, and the rolling Kenyan landscape beyond.',
    ],
    coordinates: { lat: -1.2884, lng: 36.8232 },
    mapPosition: [0.0, 0.35, 0.15],
    totemType: 'spire',
    image: '/images/hero-kicc-skyline.jpg',
    imageAlt: 'Golden-hour panoramic view from the KICC rooftop helipad overlooking the Nairobi skyline and Uhuru Park',
    experienceSlug: 'nairobi-heritage-walking-tour',
  },
  {
    id: 'uhuru-park',
    stepNumber: 2,
    title: 'Uhuru Park Sanctuary',
    shortLabel: 'Uhuru Park',
    feelingHook: 'Step beneath acacia shade and breathe in the quiet green heart of the capital.',
    outcome: 'You feel the everyday rhythm of Nairobians unwinding—and carry home the story of one woman who saved this park.',
    historicalStory: [
      'Right beside Nairobi’s bustling centre, Uhuru Park offers mature trees, open green lawns, a tranquil lake, and sweeping skyline views.',
      'In 1989, the late Nobel Laureate Professor Wangari Maathai led a courageous campaign to protect Uhuru Park from high-rise development, preserving this living sanctuary for Nairobi’s people and future generations.',
    ],
    coordinates: { lat: -1.2903, lng: 36.8165 },
    mapPosition: [-2.1, 0.1, 0.55],
    totemType: 'canopy',
    image: '/images/uhuru-park.jpg',
    imageAlt: 'Sunlit acacia trees and calm lake at Uhuru Park with Nairobi skyscrapers rising in the distance',
    experienceSlug: 'nairobi-heritage-walking-tour',
  },
  {
    id: 'kipande-house',
    stepNumber: 3,
    title: 'Kipande House',
    shortLabel: 'Kipande House',
    feelingHook: 'Stand before century-old cut stone where Kenya’s colonial pass system touched every life.',
    outcome: 'Everyday city corners turn into vivid human memory you would walk past blindly on your own.',
    historicalStory: [
      'Built in 1913 along Kenyatta Avenue, Kipande House is one of Nairobi’s earliest surviving colonial-era buildings, closely tied to the railway administration and colonial governance.',
      'With your guide, uncover the story of the Kipande identity pass system, how it shaped movement and labour for Africans under colonial rule, and how Kenyans resisted and rebuilt their identity.',
    ],
    coordinates: { lat: -1.2845, lng: 36.8195 },
    mapPosition: [-1.15, 0.2, -0.75],
    totemType: 'arch',
    image: '/images/heritage-monuments.jpg',
    imageAlt: 'Historic early twentieth-century cut-stone heritage architecture and monument plaza in downtown Nairobi',
    experienceSlug: 'nairobi-heritage-walking-tour',
  },
  {
    id: 'old-railway-station',
    stepNumber: 4,
    title: 'Old Nairobi Railway Station',
    shortLabel: 'Railway Birthplace',
    feelingHook: 'Hear how a single steel line in 1899 turned highland marshland into East Africa’s capital.',
    outcome: 'You connect Nairobi’s bustling energy today to the workers and communities who forged its beginnings.',
    historicalStory: [
      'Before Nairobi became a metropolis, it began in 1899 as a Uganda Railway depot and workers’ camp connecting Mombasa on the coast to the East African interior.',
      'Behind the tracks lie the deeply human stories of thousands of Indian labourers and local African communities whose resilience, sacrifice, and daily lives gave birth to the city.',
    ],
    coordinates: { lat: -1.2909, lng: 36.8278 },
    mapPosition: [1.35, 0.15, 1.35],
    totemType: 'rail',
    image: '/images/railway-heritage.jpg',
    imageAlt: 'Vintage East African steam locomotive and brick colonial-era canopy at Nairobi Railway Station in morning light',
    experienceSlug: 'nairobi-heritage-walking-tour',
  },
  {
    id: 'african-war-memorial',
    stepNumber: 5,
    title: 'African War Memorial (Askari Monument)',
    shortLabel: 'Askari Memorial',
    feelingHook: 'Pause along Kenyatta Avenue to honour forgotten heroes whose names rarely made textbooks.',
    outcome: 'You feel a quiet, unforgettable sense of respect for East Africa’s untold global history.',
    historicalStory: [
      'Standing along Kenyatta Avenue, the African War Memorial—also known as the Askari Monument—commemorates the African soldiers and carriers who served in East Africa during the First World War (1914–1918).',
      'These men hauled supplies across unforgiving terrain and endured immense hardship, many never returning home. Your local guide brings their overlooked courage back into the light.',
    ],
    coordinates: { lat: -1.2849, lng: 36.8211 },
    mapPosition: [-0.65, 0.25, -0.45],
    totemType: 'memorial',
    image: '/images/heritage-monuments.jpg',
    imageAlt: 'Bronze war memorial and historic avenue trees glowing in late-afternoon Nairobi sunlight',
    experienceSlug: 'nairobi-heritage-walking-tour',
  },
  {
    id: 'dedan-kimathi-monument',
    stepNumber: 6,
    title: 'Dedan Kimathi Monument',
    shortLabel: 'Dedan Kimathi',
    feelingHook: 'Feel the courage of a freedom fighter immortalized in bronze at the city’s crossroads.',
    outcome: 'You gain an emotional appreciation that Kenya’s freedom was never handed over—it was earned.',
    historicalStory: [
      'Field Marshal Dedan Kimathi Waciuri led the Mau Mau resistance against British colonial rule through the 1950s. Captured in 1956 and executed on 18 February 1957 at Kamiti Prison, his legacy became inseparable from Kenyan independence.',
      'Unveiled in 2007 fifty years after his execution, the bronze statue depicts Kimathi holding a rifle and a dagger—a tribute to resilience, sacrifice, and unbroken spirit.',
    ],
    coordinates: { lat: -1.2841, lng: 36.8253 },
    mapPosition: [0.65, 0.3, -0.85],
    totemType: 'memorial',
    image: '/images/local-guide-experience.jpg',
    imageAlt: 'Local Kenyan guide sharing independence stories with travelers along a sunlit downtown Nairobi avenue',
    experienceSlug: 'nairobi-heritage-walking-tour',
  },
  {
    id: 'tom-mboya-monument',
    stepNumber: 7,
    title: 'Tom Mboya Monument',
    shortLabel: 'Tom Mboya',
    feelingHook: 'Meet the visionary whose African Airlift helped shape generations across two continents.',
    outcome: 'You leave inspired by Kenya’s global connections and modern leadership spirit.',
    historicalStory: [
      'A brilliant trade unionist, Pan-Africanist, and independence-era statesman, Thomas Joseph Mboya championed the famous African Airlift programme that opened U.S. university doors to young East Africans.',
      'Assassinated along Moi Avenue on 5 July 1969 at just 38 years old, Mboya’s monument stands near the spot where his vision continues to inspire visitors from around the world.',
    ],
    coordinates: { lat: -1.2846, lng: 36.8261 },
    mapPosition: [0.95, 0.25, -0.55],
    totemType: 'memorial',
    image: '/images/heritage-monuments.jpg',
    imageAlt: 'Sunlit downtown Nairobi monument plaza surrounded by historic architecture and urban energy',
    experienceSlug: 'nairobi-heritage-walking-tour',
  },
  {
    id: 'museum-and-gallery',
    stepNumber: 8,
    title: 'Nairobi National Museum & Nairobi Gallery',
    shortLabel: 'Art & Museum',
    feelingHook: 'Step inside Kenya’s living archive—from human origins to Point Zero and the Murumbi Collection.',
    outcome: 'You touch the creative soul of Kenya, bridging ancient heritage with bold contemporary art.',
    historicalStory: [
      'At Museum Hill, the Nairobi National Museum traces Kenya’s story through human evolution, wildlife, traditional communities, and independence-era heritage.',
      'In the city centre, the 1913 Nairobi Gallery preserves African art and the celebrated Murumbi Collection alongside Point Zero—the historic stone marker from which distances across Kenya were measured.',
    ],
    coordinates: { lat: -1.2744, lng: 36.8146 },
    mapPosition: [-1.85, 0.3, -1.75],
    totemType: 'museum',
    image: '/images/museum-gallery.jpg',
    imageAlt: 'Sunlit Kenyan art and heritage museum gallery showcasing wooden sculptures, woven textiles, and contemporary paintings',
    experienceSlug: 'heritage-art-and-culture',
  },
  {
    id: 'matatu-culture',
    stepNumber: 9,
    title: 'Nairobi Matatu Culture Experience',
    shortLabel: 'Matatu Pulse',
    feelingHook: 'Ride inside Nairobi’s rolling street-art galleries—safely, joyfully, like a true local.',
    outcome: 'What once seemed chaotic from a taxi window becomes your favourite Nairobi memory.',
    historicalStory: [
      'Nairobi’s matatus are moving works of art—custom-painted in vibrant graffiti, powered by urban music, and pulsing with youth creativity and street pride.',
      'With your local guide choosing safe routes and trusted stops, you experience the artwork up close, feel the music, and understand how matatus choreograph daily life across the city.',
    ],
    coordinates: { lat: -1.2862, lng: 36.8286 },
    mapPosition: [1.95, 0.25, 0.35],
    totemType: 'matatu',
    image: '/images/matatu-culture.jpg',
    imageAlt: 'Vibrant custom-painted Nairobi matatu covered in bold Kenyan street-art graffiti cruising down a sunlit avenue',
    experienceSlug: 'nairobi-matatu-culture',
  },
];

export const TOUR_EXPERIENCES: TourExperience[] = [
  {
    slug: 'nairobi-heritage-walking-tour',
    name: 'Nairobi Heritage Walking Tour',
    emotionalHeadline: 'Go from feeling like an outsider in a fast city to walking Nairobi like an old friend.',
    outcomeSummary:
      'In one unhurried half-day walk, Nairobi’s skyline, parks, railway roots, and freedom monuments weave into one unforgettable human story.',
    whatYouFeel:
      'Awe from the KICC rooftop breeze, calm under Uhuru Park’s acacias, and deep connection as bronze monuments come alive through local storytelling.',
    whatYouLeaveWith: [
      'Crystal-clear orientation of downtown Nairobi from 28 floors above',
      'The untold stories behind 7 iconic landmarks most visitors rush past',
      'Authentic street-level photos & confidence exploring the city',
    ],
    duration: 'Approx. 3 to 3.5 hours',
    pace: 'Relaxed, flat walking with shade & photo stops',
    meetingPoint: 'KICC Courtyard / Central Nairobi CBD (exact pin sent on WhatsApp)',
    idealFor: 'First-time Nairobi visitors, solo travelers, couples, families & curious locals',
    heroImage: '/images/hero-kicc-skyline.jpg',
    heroAlt: 'Panoramic golden-hour skyline view from KICC rooftop overlooking Nairobi and Uhuru Park',
    accentHex: '#D99B26',
    stopIds: [
      'kicc-rooftop',
      'uhuru-park',
      'kipande-house',
      'old-railway-station',
      'african-war-memorial',
      'dedan-kimathi-monument',
      'tom-mboya-monument',
    ],
    included: TOUR_INCLUSIONS,
    pleaseNote: TOUR_DISCLAIMER,
    seoTitle: 'Nairobi Heritage Walking Tour & KICC Rooftop',
    seoDescription:
      'Feel the real Nairobi on a guided heritage walking tour from KICC Rooftop to Uhuru Park, Kipande House, and independence monuments. From KSh 1,500.',
  },
  {
    slug: 'heritage-art-and-culture',
    name: 'Nairobi Heritage, Art & Culture Journey',
    emotionalHeadline: 'Touch the creative heartbeat of Kenya across centuries of craft, memory, and art.',
    outcomeSummary:
      'Move past souvenir stalls into Kenya’s defining cultural spaces—discovering why Kenyan art, heritage, and storytelling resonate worldwide.',
    whatYouFeel:
      'Wonder inside sunlit museum halls, quiet pride standing at Point Zero, and genuine inspiration from the Murumbi Collection.',
    whatYouLeaveWith: [
      'Deep understanding of Kenya’s peoples, wildlife heritage & independence art',
      'Guided access to the Murumbi Collection & historic 1913 Nairobi Gallery',
      'Curated recommendations for local galleries, coffee spots & artisans',
    ],
    duration: 'Approx. 3 hours',
    pace: 'Gentle indoor/outdoor cultural exploration',
    meetingPoint: 'Nairobi Gallery (Point Zero) or Museum Hill (confirmed on booking)',
    idealFor: 'Art lovers, cultural travelers, photographers & thoughtful explorers',
    heroImage: '/images/museum-gallery.jpg',
    heroAlt: 'Sunlit Kenyan museum and art gallery exhibition featuring wooden sculptures and contemporary paintings',
    accentHex: '#1F6B52',
    stopIds: ['museum-and-gallery'],
    included: TOUR_INCLUSIONS,
    pleaseNote:
      'Museum and Gallery official citizen/resident/non-resident entrance tickets are paid separately at the gate and communicated clearly before you book.',
    seoTitle: 'Nairobi Museum, Art & Culture Guided Tour',
    seoDescription:
      'Explore Nairobi National Museum, the 1913 Nairobi Gallery, and the Murumbi Collection with a local storyteller. Immersive art & heritage walk.',
  },
  {
    slug: 'nairobi-matatu-culture',
    name: 'Nairobi Matatu Culture Experience',
    emotionalHeadline: 'Trade tourist glass windows for the electric colour, music, and joy of Nairobi’s streets.',
    outcomeSummary:
      'Experience Kenya’s world-famous rolling street-art culture safely alongside a local guide who knows every route, artist crew, and rhythm.',
    whatYouFeel:
      'Pure street-level exhilaration—vibrant graffiti, warm conversation with crew and locals, and effortless safety in trusted hands.',
    whatYouLeaveWith: [
      'Safe, curated ride along vetted matatu routes with trusted stops',
      'Insight into the street artists, music culture & urban slang behind the art',
      'Unforgettable energy & candid portraits from Nairobi’s creative pulse',
    ],
    duration: 'Approx. 2 to 2.5 hours',
    pace: 'Lively urban ride & street-art stops at trusted hubs',
    meetingPoint: 'Central Nairobi CBD hub (shared live via WhatsApp)',
    idealFor: 'Adventurous travelers, creatives, photographers & music lovers',
    heroImage: '/images/matatu-culture.jpg',
    heroAlt: 'Custom-painted Nairobi matatu covered in colorful Kenyan street-art murals along a sunlit street',
    accentHex: '#C85A32',
    stopIds: ['matatu-culture'],
    included: [
      'Dedicated local Nairobi guide & route host',
      'Safe, vetted matatu route & trusted stops',
      'Street-art & urban music storytelling',
      'Photography guidance at safe hubs',
    ],
    pleaseNote:
      'Standard local matatu fare and personal refreshments are paid locally (typically only a few hundred KSh) and explained transparently before departure.',
    seoTitle: 'Nairobi Matatu Culture Street-Art Tour',
    seoDescription:
      'Discover Nairobi’s famous graffiti matatus safely with a local guide. Experience rolling street art, urban music, and vibrant city energy.',
  },
];

export const EMOTIONAL_PILLARS = [
  {
    title: 'Walk With Calm Confidence',
    description:
      'Nairobi can feel electric and intimidating from behind a hotel window. Walking beside a trusted local turns unfamiliar streets into welcoming neighbourhoods.',
  },
  {
    title: 'Stories That Stay With You',
    description:
      'Instead of dry dates read off a placard, hear the human courage, humour, and pride that shaped every building, park tree, and street corner.',
  },
  {
    title: 'Return Home Changed',
    description:
      'You leave with more than skyline photos—you leave knowing how Nairobi feels, breathes, creates, and welcomes guests like family.',
  },
];

export const TRAVELER_OUTCOMES: TravelerOutcomeStory[] = [
  {
    id: 'solo-arrival',
    travelerType: 'Solo Traveler on Day One',
    beforeFeeling: '“Nairobi looked overwhelming from my taxi—I almost stayed inside my hotel before my safari.”',
    momentOfShift: 'Standing on the KICC rooftop as our guide pointed out every neighbourhood below, followed by a quiet walk under Uhuru Park’s trees.',
    afterOutcome: '“By afternoon I knew the streets by name, felt genuinely safe, and wished I had booked two more days in the city.”',
  },
  {
    id: 'returning-kenyan',
    travelerType: 'Kenyan & Diaspora Explorer',
    beforeFeeling: '“I had walked past Kipande House and the Askari Monument a hundred times without ever slowing down.”',
    momentOfShift: 'Hearing the interconnected stories of the 1899 railway workers, Wangari Maathai’s 1989 stand, and Tom Mboya’s legacy on one cohesive route.',
    afterOutcome: '“It transformed familiar downtown streets into living pride. You fall in love with Nairobi all over again.”',
  },
  {
    id: 'creative-couple',
    travelerType: 'Creative & Culture Seekers',
    beforeFeeling: '“We wanted the real contemporary Nairobi—not a generic souvenir bus tour.”',
    momentOfShift: 'Seeing the Murumbi Collection at Nairobi Gallery and stepping aboard a hand-painted matatu along a safe local route.',
    afterOutcome: '“The colours, music, and warmth of the people we met made this the emotional highlight of our entire trip to Kenya.”',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'Is walking downtown Nairobi and riding a matatu safe for visitors?',
    answer:
      'Yes. Your local Urban 2 World guide leads every step along well-known daylight routes, manages pacing and street crossings, and selects only safe, vetted matatu routes and trusted stops. We keep group sizes intimate so you always feel cared for and relaxed.',
  },
  {
    question: 'Are attraction entrance fees included in the KSh tour price?',
    answer:
      'Our tour price (from KSh 1,500 for Kenyan Citizens to KSh 2,500 for International Visitors) covers your dedicated local guide, storytelling, guided walk, and photography stops. Official venue entrance tickets (such as KICC rooftop or the National Museum), transport, and meals are separate—and we send you the exact breakdown on WhatsApp before you confirm so there are zero surprises.',
  },
  {
    question: 'How do I book, and how quickly do you confirm?',
    answer:
      'Use our quick price estimator on this page and tap "Confirm on WhatsApp" (or reach us directly at +254 184 603 330 or Urban2World@gmail.com). Your message arrives pre-filled with your preferred experience, guest mix, and date, and we confirm your meeting pin and schedule promptly.',
  },
  {
    question: 'Can I combine the Heritage Walk with the Matatu Culture or Museum experience?',
    answer:
      'Absolutely. Many travelers start with the morning Nairobi Heritage Walking Tour and add either the Nairobi Gallery / Museum chapter or a late-afternoon Matatu Culture ride. Mention your interest when messaging us on WhatsApp and we will tailor the flow to your energy and schedule.',
  },
  {
    question: 'What should I wear and bring for the walking tour?',
    answer:
      'Wear comfortable walking shoes, light breathable layers (Nairobi mornings can start cool and turn sunny by midday), sun protection, a reusable bottle of water, and your phone or camera. Valid ID or student card is helpful if booking citizen or student rates.',
  },
];

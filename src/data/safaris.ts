import { IMAGE_CONTENT } from './imageContent';

export type SafariCountryId =
  | 'kenya'
  | 'uganda'
  | 'tanzania'
  | 'botswana'
  | 'namibia'
  | 'south-africa';

export type SafariSeasonId = 'low' | 'mid' | 'high';

export type AccommodationTierId = 'silver' | 'gold' | 'platinum';

export type CurrencyCode = 'USD' | 'EUR' | 'GBP';

export interface SafariDestination {
  id: SafariCountryId;
  name: string;
  region: 'East Africa' | 'Southern Africa';
  headline: string;
  summary: string;
  iconicParks: string[];
  bestMonths: string;
  startingPriceUsd: number;
  image: string;
  imageAlt: string;
}

export interface SafariSeasonalPrice {
  season: SafariSeasonId;
  label: string;
  months: string;
  twoTravellersUsd: number;
  fourTravellersUsd: number;
  sixTravellersUsd: number;
}

export interface SafariDayStop {
  dayLabel: string;
  title: string;
  description: string;
  highlights?: string[];
  accommodations?: {
    silver: string;
    gold: string;
    platinum: string;
  };
}

export interface SafariPackage {
  slug: string;
  countryId: SafariCountryId;
  countryName: string;
  region: 'East Africa' | 'Southern Africa';
  title: string;
  highlightTag: string;
  days: number;
  priceUsdFrom: number;
  featuredOnHome?: boolean;
  travelStyles: string[];
  routeStops: string[];
  summary: string;
  heroImage: string;
  heroImageWidth: number;
  heroImageHeight: number;
  heroAlt: string;
  transportMode: string;
  seasonalPricing: SafariSeasonalPrice[];
  itinerary: SafariDayStop[];
  included: string[];
  excluded: string[];
  seoTitle: string;
  seoDescription: string;
}

export interface DiscoverAfricaPillar {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  filterQuery: string;
  image: string;
  imageAlt: string;
}

export interface AccommodationTierInfo {
  id: AccommodationTierId;
  name: string;
  rangePerRoomUsd: string;
  tagline: string;
  description: string;
  exampleProperties: string[];
}

export interface SafariFaqItem {
  question: string;
  answer: string;
}

export const CURRENCY_CONFIG: Record<
  CurrencyCode,
  { symbol: string; code: CurrencyCode; label: string; rateFromUsd: number }
> = {
  USD: { symbol: '$', code: 'USD', label: 'U.S. Dollar', rateFromUsd: 1 },
  EUR: { symbol: '€', code: 'EUR', label: 'Euro', rateFromUsd: 0.92 },
  GBP: { symbol: '£', code: 'GBP', label: 'British Pound', rateFromUsd: 0.79 },
};

export const SAFARI_SEASONS: Array<{
  id: SafariSeasonId;
  label: string;
  months: string;
  note: string;
}> = [
  {
    id: 'low',
    label: 'Low Season',
    months: 'Mar, Apr, May & Nov 1 – Dec 19',
    note: 'Lush emerald landscapes, fewer vehicles, and the best private rates.',
  },
  {
    id: 'mid',
    label: 'Mid Season',
    months: 'Feb, Jun & Oct',
    note: 'Balanced dry-weather wildlife viewing with gentle shoulder pricing.',
  },
  {
    id: 'high',
    label: 'High Season',
    months: 'Jan, Jul, Aug, Sep & Dec 20 – 31',
    note: 'Peak Great Migration river crossings and crisp dry-season skies.',
  },
];

export const TRAVEL_MONTHS: Array<{
  value: string;
  label: string;
  season: SafariSeasonId;
}> = [
  { value: 'January', label: 'January', season: 'high' },
  { value: 'February', label: 'February', season: 'mid' },
  { value: 'March', label: 'March', season: 'low' },
  { value: 'April', label: 'April', season: 'low' },
  { value: 'May', label: 'May', season: 'low' },
  { value: 'June', label: 'June', season: 'mid' },
  { value: 'July', label: 'July', season: 'high' },
  { value: 'August', label: 'August', season: 'high' },
  { value: 'September', label: 'September', season: 'high' },
  { value: 'October', label: 'October', season: 'mid' },
  { value: 'November', label: 'November', season: 'low' },
  { value: 'December', label: 'December', season: 'high' },
];

export const SAFARI_PROMISES = [
  {
    title: '100% Tailor-Made Trips',
    description:
      'Every sample itinerary is a starting point—adjust nights per park, pace, and lodges around your travel style.',
  },
  {
    title: 'Best Value for Money',
    description:
      'Transparent seasonal pricing across Silver, Gold, and Platinum camps with clear per-person breakdowns.',
  },
  {
    title: 'Local Experts on the Ground',
    description:
      'Designed from Nairobi with firsthand knowledge of Kenya, East Africa, and Southern Africa routes.',
  },
  {
    title: 'We Take Care of Everything',
    description:
      'Airport meet-and-greet, private 4×4 vehicles, park permits, domestic flights, and 24/7 trip support.',
  },
];

export const SAFARI_CLIENT_BRIEF_CHECKLIST = [
  {
    step: '01',
    title: 'Travellers & Ages',
    detail:
      'Number of adults (12+) and children (0–11), so we match family rooms, private 4×4 seating, and child park rates.',
  },
  {
    step: '02',
    title: 'Travel Month & Season',
    detail:
      'Preferred arrival month or flexible window—park and lodge rates shift across Low, Mid, and High seasons.',
  },
  {
    step: '03',
    title: 'Countries & Signature Parks',
    detail:
      'Whether you want Kenya’s Big Five & Diani coast, Uganda gorilla permits, Serengeti crossings, or Southern Africa.',
  },
  {
    step: '04',
    title: 'Accommodation Comfort Tier',
    detail:
      'Silver (charming lodges & camps), Gold (upmarket wilderness lodges), or Platinum (exclusive luxury suites).',
  },
  {
    step: '05',
    title: 'Pace & Beach Extensions',
    detail:
      'Classic 4–7 day wildlife sprints, unhurried 10–14 day circuits, or safari-plus-coast stays in Diani, Watamu, or Zanzibar.',
  },
  {
    step: '06',
    title: 'Special Occasions & Excursions',
    detail:
      'Honeymoons, hot-air balloon flights, Maasai/Samburu cultural visits, boat safaris, or private bush sundowners.',
  },
];

export const ACCOMMODATION_TIERS: AccommodationTierInfo[] = [
  {
    id: 'silver',
    name: 'Silver Collection',
    rangePerRoomUsd: '$200 – $500 / room',
    tagline: 'Authentic, comfortable safari lodges & tented camps',
    description:
      'Warm hospitality, prime park-gate access, en-suite tents or stone cottages, and full-board dining with excellent value.',
    exampleProperties: [
      'Sweetwaters Serena Camp',
      'Samburu Sopa Lodge',
      'Mara Big Five Camp',
      'Lake Nakuru Sopa Lodge',
    ],
  },
  {
    id: 'gold',
    name: 'Gold Collection',
    rangePerRoomUsd: '$300 – $700 / room',
    tagline: 'Upmarket wilderness camps inside prime wildlife corridors',
    description:
      'Spacious canvas suites and elevated lodges overlooking riverbanks or waterholes, refined dining, and serene bush views.',
    exampleProperties: [
      'Serenity Mara Legends Camp',
      'Ashnil Surana Buffalo Springs',
      'Sarova Lion Hill Game Lodge',
      'Emara Ole Sereni',
    ],
  },
  {
    id: 'platinum',
    name: 'Platinum Collection',
    rangePerRoomUsd: '$700+ / room',
    tagline: 'Intimate architectural luxury in Africa’s finest reserves',
    description:
      'Exclusive small-footprint camps, private plunge decks, elevated gastronomy, and unmatched seclusion in the heart of the wild.',
    exampleProperties: [
      'Ilkeliani Mara Camp',
      'Elephant Bedroom Camp',
      'The Cliff Nakuru',
      'Enashipai Resort & Spa',
    ],
  },
];

export const SAFARI_DESTINATIONS: SafariDestination[] = [
  {
    id: 'kenya',
    name: 'Kenya',
    region: 'East Africa',
    headline: 'Big Five savannahs, rhino sanctuaries, and the Indian Ocean coast',
    summary:
      'From Nairobi’s skyline and Ol’ Pejeta’s last northern white rhinos to the Masai Mara Great Migration, Amboseli’s Kilimanjaro backdrop, and powder-white Diani Beach.',
    iconicParks: [
      'Masai Mara',
      'Amboseli',
      "Ol' Pejeta",
      'Samburu',
      'Lake Nakuru',
      'Tsavo East & West',
      'Diani Beach',
    ],
    bestMonths: 'Jan – Mar & Jun – Oct (Migration Jul – Oct)',
    startingPriceUsd: 700,
    image: IMAGE_CONTENT.safariKenyaMara.src,
    imageAlt: IMAGE_CONTENT.safariKenyaMara.alt,
  },
  {
    id: 'uganda',
    name: 'Uganda',
    region: 'East Africa',
    headline: 'Misty mountain gorilla forests, wild chimpanzees, and Nile falls',
    summary:
      'Track endangered mountain gorillas in Bwindi Impenetrable Forest, follow chimpanzees in Kibale, and explore remote wilderness in Kidepo Valley and Murchison Falls.',
    iconicParks: [
      'Bwindi Impenetrable',
      'Kibale Forest',
      'Queen Elizabeth',
      'Murchison Falls',
      'Kidepo Valley',
      'Ziwa Rhino Sanctuary',
    ],
    bestMonths: 'Dec – Feb & Jun – Sep',
    startingPriceUsd: 2478,
    image: IMAGE_CONTENT.safariUgandaGorilla.src,
    imageAlt: IMAGE_CONTENT.safariUgandaGorilla.alt,
  },
  {
    id: 'tanzania',
    name: 'Tanzania',
    region: 'East Africa',
    headline: 'Endless Serengeti horizons, Ngorongoro Crater, and Zanzibar',
    summary:
      'Witness Mara River crossings across the northern Serengeti, descend into the wildlife-rich Ngorongoro caldera, and finish beside Zanzibar’s turquoise reefs.',
    iconicParks: [
      'Serengeti',
      'Ngorongoro Crater',
      'Tarangire',
      'Lake Manyara',
      'Zanzibar',
    ],
    bestMonths: 'Jun – Oct & Jan – Feb',
    startingPriceUsd: 1586,
    image: IMAGE_CONTENT.safariTanzaniaSerengeti.src,
    imageAlt: IMAGE_CONTENT.safariTanzaniaSerengeti.alt,
  },
  {
    id: 'botswana',
    name: 'Botswana',
    region: 'Southern Africa',
    headline: 'Fly-in wilderness across the Okavango Delta and Chobe River',
    summary:
      'Glide by light aircraft between remote reed-lined waterways of Moremi and Khwai, big-cat plains of Savuti, elephant-rich Chobe, and dramatic Victoria Falls.',
    iconicParks: [
      'Okavango Delta',
      'Moremi',
      'Khwai',
      'Savuti Marsh',
      'Chobe Riverfront',
    ],
    bestMonths: 'May – Oct (Delta flood Jun – Aug)',
    startingPriceUsd: 3891,
    image: IMAGE_CONTENT.safariBotswanaOkavango.src,
    imageAlt: IMAGE_CONTENT.safariBotswanaOkavango.alt,
  },
  {
    id: 'namibia',
    name: 'Namibia',
    region: 'Southern Africa',
    headline: 'Sculptural crimson dunes, ancient rock art, and Etosha pans',
    summary:
      'Climb sunrise dunes at Sossusvlei and Deadvlei, explore Damaraland’s desert elephants and engravings, and track wildlife around Etosha’s vast shimmering salt pan.',
    iconicParks: [
      'Sossusvlei & Deadvlei',
      'Etosha National Park',
      'Damaraland',
      'Swakopmund',
      'Okonjima',
    ],
    bestMonths: 'May – Oct',
    startingPriceUsd: 1349,
    image: IMAGE_CONTENT.safariNamibiaSossusvlei.src,
    imageAlt: IMAGE_CONTENT.safariNamibiaSossusvlei.alt,
  },
  {
    id: 'south-africa',
    name: 'South Africa',
    region: 'Southern Africa',
    headline: 'Kruger Big Five, Blyde River Canyon, Cape Town, and Winelands',
    summary:
      'Pair accessible Big Five safaris in Kruger and the dramatic Panorama Route with Table Mountain views, Hermanus whale watching, and Stellenbosch vineyards.',
    iconicParks: [
      'Kruger National Park',
      'Blyde River Canyon',
      'Cape Town',
      'Hermanus',
      'Franschhoek & Stellenbosch',
    ],
    bestMonths: 'May – Sep (Kruger) & Nov – Mar (Cape)',
    startingPriceUsd: 945,
    image: IMAGE_CONTENT.safariSouthAfricaCape.src,
    imageAlt: IMAGE_CONTENT.safariSouthAfricaCape.alt,
  },
];

export const DISCOVER_AFRICA_PILLARS: DiscoverAfricaPillar[] = [
  {
    id: 'safaris',
    title: 'Private Safaris',
    subtitle: 'Witness the Big Five',
    description:
      'Dedicated 4×4 Land Cruisers with pop-up roofs and local driver-guides—set your own morning departures and linger at every sighting.',
    filterQuery: '?style=Private+Guide',
    image: IMAGE_CONTENT.safariTanzaniaSerengeti.src,
    imageAlt: IMAGE_CONTENT.safariTanzaniaSerengeti.alt,
  },
  {
    id: 'national-parks',
    title: 'National Parks',
    subtitle: 'Iconic reserves & conservancies',
    description:
      'From Masai Mara, Amboseli, and Ol’ Pejeta to Serengeti, Bwindi, Etosha, and Okavango Delta—curated around habitat diversity.',
    filterQuery: '',
    image: IMAGE_CONTENT.safariKenyaMara.src,
    imageAlt: IMAGE_CONTENT.safariKenyaMara.alt,
  },
  {
    id: 'accommodations',
    title: 'Accommodations',
    subtitle: 'Silver, Gold & Platinum stays',
    description:
      'Handpicked canvas tented camps, waterhole lodges, and coastal retreats matched to your comfort preference and budget.',
    filterQuery: '#accommodation-tiers',
    image: IMAGE_CONTENT.safariLuxuryLodge.src,
    imageAlt: IMAGE_CONTENT.safariLuxuryLodge.alt,
  },
  {
    id: 'activities',
    title: 'Signature Activities',
    subtitle: 'Beyond the game drive',
    description:
      'Sunrise hot-air balloon flights, Lake Naivasha hippo boat safaris, Crescent Island walks, cultural visits, and Indian Ocean dhow cruises.',
    filterQuery: '?style=Safari+%26+Beach',
    image: IMAGE_CONTENT.safariKenyaCoast.src,
    imageAlt: IMAGE_CONTENT.safariKenyaCoast.alt,
  },
  {
    id: 'great-migration',
    title: 'Great Migration',
    subtitle: 'Follow the wildebeest herds',
    description:
      'Time your itinerary between July and October in the Masai Mara and Northern Serengeti for dramatic Mara River crossings.',
    filterQuery: '?destination=tanzania',
    image: IMAGE_CONTENT.safariKenyaSamburu.src,
    imageAlt: IMAGE_CONTENT.safariKenyaSamburu.alt,
  },
  {
    id: 'gorilla-trekking',
    title: 'Gorilla Trekking',
    subtitle: 'Encounter mountain gorillas',
    description:
      'Permit-secured rainforest treks into Uganda’s Bwindi Impenetrable National Park paired with Kibale chimpanzees and savannah parks.',
    filterQuery: '?destination=uganda',
    image: IMAGE_CONTENT.safariUgandaGorilla.src,
    imageAlt: IMAGE_CONTENT.safariUgandaGorilla.alt,
  },
];

function exactSeasonalMatrix({
  low,
  mid,
  high,
}: {
  low: [number, number, number];
  mid: [number, number, number];
  high: [number, number, number];
}): SafariSeasonalPrice[] {
  return [
    {
      season: 'low',
      label: 'Low Season',
      months: 'Mar, Apr, May & Nov 1 – Dec 19',
      twoTravellersUsd: low[0],
      fourTravellersUsd: low[1],
      sixTravellersUsd: low[2],
    },
    {
      season: 'mid',
      label: 'Mid Season',
      months: 'Feb, Jun & Oct',
      twoTravellersUsd: mid[0],
      fourTravellersUsd: mid[1],
      sixTravellersUsd: mid[2],
    },
    {
      season: 'high',
      label: 'High Season',
      months: 'Jan, Jul, Aug, Sep & Dec 20 – 31',
      twoTravellersUsd: high[0],
      fourTravellersUsd: high[1],
      sixTravellersUsd: high[2],
    },
  ];
}

const STANDARD_EAST_AFRICA_INCLUDED = [
  'Private 4×4 safari Land Cruiser with pop-up roof',
  'Dedicated English-speaking local driver-guide throughout',
  'Handpicked lodges, tented camps, or beach resorts (Silver, Gold, or Platinum)',
  'Full-board meals on safari (breakfast, lunch/picnic boxes, and dinner)',
  'All national park, reserve, and conservancy entrance fees',
  'Airport arrival meet-and-greet and all inter-park transfers',
  'Chilled bottled drinking water in your safari vehicle',
  '24/7 local ground support before and during your journey',
];

const STANDARD_EXCLUDED = [
  'International flights (route guidance provided on request)',
  'Entry visas or Kenya eTA / regional travel authorizations',
  'Comprehensive travel & medical evacuation insurance',
  'Personal gratuities, alcoholic drinks, and laundry',
  'Optional excursions such as hot-air balloon safaris or village visits',
];

export const SAFARI_PACKAGES: SafariPackage[] = [
  // ======================== KENYA ========================
  {
    slug: '18-days-kenya-big-five-spectacle-and-beach',
    countryId: 'kenya',
    countryName: 'Kenya',
    region: 'East Africa',
    title: '18 Days Kenya: Big Five Spectacle & Beach',
    highlightTag: 'Big Five Spectacle',
    days: 18,
    priceUsdFrom: 4345,
    featuredOnHome: true,
    travelStyles: ['Private Guide', 'Safari & Beach', 'Honeymoon', 'Big Five'],
    routeStops: [
      'Nairobi',
      "Ol' Pejeta",
      'Samburu',
      'Solio',
      'Lake Nakuru',
      'Masai Mara',
      'Lake Naivasha',
      'Amboseli',
      'Tsavo West',
      'Tsavo East',
      'Mombasa',
      'Diani Beach',
    ],
    summary:
      'Kenya’s grand overland odyssey—linking ten legendary wildlife reserves from Samburu and the Masai Mara to Kilimanjaro-framed Amboseli, red-earth Tsavo, and three unhurried nights on Diani Beach.',
    heroImage: IMAGE_CONTENT.safariKenyaMara.src,
    heroImageWidth: 1152,
    heroImageHeight: 864,
    heroAlt: IMAGE_CONTENT.safariKenyaMara.alt,
    transportMode: 'Private 4×4 Safari Jeep & Coastal Transfers',
    seasonalPricing: exactSeasonalMatrix({
      low: [5572, 4616, 4345],
      mid: [6483, 5107, 4698],
      high: [6993, 5639, 5240],
    }),
    itinerary: [
      {
        dayLabel: 'Day 1',
        title: 'Arrival in Nairobi',
        description:
          'Private airport greeting at Jomo Kenyatta International Airport, transfer to your Nairobi sanctuary, and optional afternoon city orientation with Urban 2 World.',
        accommodations: {
          silver: 'PrideInn Azure Nairobi',
          gold: 'Emara Ole Sereni',
          platinum: 'Hemingways Nairobi',
        },
      },
      {
        dayLabel: 'Day 2',
        title: "Ol' Pejeta Conservancy",
        description:
          'Journey north toward Mount Kenya to encounter East Africa’s largest black rhino sanctuary, the last two northern white rhinos, and Sweetwaters Chimpanzee Sanctuary.',
        accommodations: {
          silver: 'Sweetwaters Serena Camp',
          gold: 'Sweetwaters Serena Camp',
          platinum: 'Sweetwaters Morani Wing',
        },
      },
      {
        dayLabel: 'Days 3 – 4',
        title: 'Samburu & Buffalo Springs National Reserves',
        description:
          'Two full days along the Ewaso Nyiro River tracking the Samburu Special Five—reticulated giraffe, Grevy’s zebra, Beisa oryx, Somali ostrich, and gerenuk.',
        accommodations: {
          silver: 'Samburu Sopa Lodge',
          gold: 'Ashnil Samburu Camp',
          platinum: 'Elephant Bedroom Camp',
        },
      },
      {
        dayLabel: 'Days 5 – 6',
        title: 'Solio Game Reserve & Lake Nakuru National Park',
        description:
          'Private rhino-rich drives in Solio followed by Rift Valley game viewing among white rhinos, Rothschild’s giraffes, lions, and bird-lined shores at Lake Nakuru.',
        accommodations: {
          silver: 'Lake Nakuru Sopa Lodge',
          gold: 'Sarova Lion Hill Game Lodge',
          platinum: 'The Cliff Nakuru',
        },
      },
      {
        dayLabel: 'Days 7 – 8',
        title: 'Masai Mara National Reserve',
        description:
          'Two iconic days exploring open savannah plains renowned for lions, cheetahs, leopards, and seasonal Great Wildebeest Migration river crossings.',
        accommodations: {
          silver: 'Mara Big Five Camp',
          gold: 'Serenity Mara Legends Camp',
          platinum: 'Ilkeliani Mara Camp',
        },
      },
      {
        dayLabel: 'Day 9',
        title: 'Lake Naivasha & Crescent Island Walk',
        description:
          'Boat safari gliding beside basking hippos and African fish eagles, followed by a guided walking safari on foot among giraffes and zebras on Crescent Island.',
        accommodations: {
          silver: 'Lake Naivasha Simba Lodge',
          gold: 'Lake Naivasha Sopa Lodge',
          platinum: 'Enashipai Resort & Spa',
        },
      },
      {
        dayLabel: 'Days 10 – 11',
        title: 'Amboseli National Park',
        description:
          'Unforgettable elephant herds crossing dusty marshes beneath the towering snow-capped silhouette of Mount Kilimanjaro.',
        accommodations: {
          silver: 'Kibo Safari Camp',
          gold: 'Ol Tukai Lodge',
          platinum: 'Tawi Lodge Amboseli',
        },
      },
      {
        dayLabel: 'Days 12 – 13',
        title: 'Tsavo West & Tsavo East National Parks',
        description:
          'Explore volcanic lava flows and Mzima Springs’ crystal underwater hippo pools in Tsavo West before encountering Tsavo East’s famous red-dusted elephants.',
        accommodations: {
          silver: 'Voi Wildlife Lodge',
          gold: 'Kilaguni Serena & Satao Camp',
          platinum: 'Finch Hattons Luxury Camp',
        },
      },
      {
        dayLabel: 'Days 14 – 18',
        title: 'Mombasa & Diani Beach Coastal Finale',
        description:
          'Unwind beside powder-white sands and warm Indian Ocean tides in Diani Beach with optional dhow cruises and reef snorkelling before departure.',
        accommodations: {
          silver: 'Diani Sea Resort',
          gold: 'Baobab Beach Resort & Spa',
          platinum: 'Almanara Luxury Villas',
        },
      },
    ],
    included: STANDARD_EAST_AFRICA_INCLUDED,
    excluded: STANDARD_EXCLUDED,
    seoTitle: '18 Days Kenya: Big Five Spectacle & Beach Safari',
    seoDescription:
      'From $4,345 USD p.p. Private 18-day Kenya safari and Diani Beach itinerary covering Ol Pejeta, Samburu, Nakuru, Masai Mara, Amboseli, Tsavo, and the coast.',
  },
  {
    slug: '16-days-kenya-rhino-encounters-and-beach',
    countryId: 'kenya',
    countryName: 'Kenya',
    region: 'East Africa',
    title: '16 Days Kenya: Up-Close Rhino Encounters & Coast',
    highlightTag: 'Up-Close Rhino Encounters',
    days: 16,
    priceUsdFrom: 3710,
    featuredOnHome: true,
    travelStyles: ['Private Guide', 'Safari & Beach', 'Honeymoon', 'Big Five'],
    routeStops: [
      'Nairobi',
      "Ol' Pejeta",
      'Samburu',
      'Solio',
      'Lake Nakuru',
      'Masai Mara',
      'Lake Naivasha',
      'Amboseli',
      'Mombasa',
      'Diani Beach',
    ],
    summary:
      'Ten exhilarating days of Big Five and rhino-sanctuary game drives across northern, Rift Valley, and southern Kenya, seamlessly paired with coastal serenity on Diani Beach.',
    heroImage: IMAGE_CONTENT.safariKenyaSamburu.src,
    heroImageWidth: 1152,
    heroImageHeight: 864,
    heroAlt: IMAGE_CONTENT.safariKenyaSamburu.alt,
    transportMode: 'Private 4×4 Safari Jeep & Coastal Connection',
    seasonalPricing: exactSeasonalMatrix({
      low: [4761, 3936, 3710],
      mid: [5525, 4345, 4001],
      high: [6032, 4870, 4535],
    }),
    itinerary: [
      {
        dayLabel: 'Day 1',
        title: 'Nairobi Arrival & Welcome',
        description:
          'Warm airport greeting in Nairobi and private transfer to your hotel for a restful first evening before safari.',
      },
      {
        dayLabel: 'Days 2 – 5',
        title: "Ol' Pejeta, Samburu & Solio Sanctuaries",
        description:
          'Focus deeply on Kenya’s rarest wildlife: black and white rhinos in Ol’ Pejeta and Solio alongside northern elephants and Grevy’s zebras in Samburu.',
      },
      {
        dayLabel: 'Days 6 – 9',
        title: 'Lake Nakuru, Masai Mara & Lake Naivasha',
        description:
          'Track big cats across the Masai Mara savannah, photograph Rift Valley birdlife at Nakuru, and enjoy a hippo boat safari at Naivasha.',
      },
      {
        dayLabel: 'Days 10 – 11',
        title: 'Amboseli Beneath Mount Kilimanjaro',
        description:
          'Sunrise and sunset drives photographing free-ranging tuskers against East Africa’s highest peak.',
      },
      {
        dayLabel: 'Days 12 – 16',
        title: 'Mombasa & Diani Beach Relaxation',
        description:
          'Trade dust tracks for Indian Ocean breezes—four coastal nights unwinding on Diani’s coral-sand shoreline before flight home.',
      },
    ],
    included: STANDARD_EAST_AFRICA_INCLUDED,
    excluded: STANDARD_EXCLUDED,
    seoTitle: '16 Days Kenya Safari & Diani Beach — Rhino Encounters',
    seoDescription:
      'From $3,710 USD p.p. Ten days of private Kenya game drives across Ol Pejeta, Samburu, Masai Mara, and Amboseli followed by Diani Beach.',
  },
  {
    slug: '10-days-kenya-complete-safari-package',
    countryId: 'kenya',
    countryName: 'Kenya',
    region: 'East Africa',
    title: '10 Days Kenya: The Complete Safari Package',
    highlightTag: 'Big & Samburu Special Five',
    days: 10,
    priceUsdFrom: 2554,
    featuredOnHome: true,
    travelStyles: ['Private Guide', 'Big Five', 'Family-Friendly'],
    routeStops: [
      'Nairobi',
      "Ol' Pejeta",
      'Samburu',
      'Solio',
      'Lake Nakuru',
      'Masai Mara',
      'Lake Naivasha',
    ],
    summary:
      'Our benchmark ten-day pure wildlife circuit uniting black and white rhinos in Ol’ Pejeta and Solio, northern Kenya’s Samburu Special Five, Rift Valley lakes, and two unforgettable days in the Masai Mara.',
    heroImage: IMAGE_CONTENT.safariKenyaSamburu.src,
    heroImageWidth: 1152,
    heroImageHeight: 864,
    heroAlt: IMAGE_CONTENT.safariKenyaSamburu.alt,
    transportMode: 'Private 4×4 Safari Jeep with Pop-Up Roof',
    seasonalPricing: exactSeasonalMatrix({
      low: [3375, 2753, 2554],
      mid: [3893, 2982, 2687],
      high: [4470, 3576, 3287],
    }),
    itinerary: [
      {
        dayLabel: 'Day 1',
        title: 'Arrival at Jomo Kenyatta International Airport, Nairobi',
        description:
          'Personal airport greeting ("Karibu Kenya") and private hotel transfer with time to settle into Nairobi before heading north.',
        accommodations: {
          silver: 'PrideInn Azure Nairobi',
          gold: 'Emara Ole Sereni',
          platinum: 'Emara Ole Sereni',
        },
      },
      {
        dayLabel: 'Day 2',
        title: "Ol' Pejeta Conservancy",
        description:
          'Home to over 100 black rhinos, southern white rhinos, the last two northern white rhinos on earth, African wild dogs, and the chimpanzee sanctuary.',
        accommodations: {
          silver: 'Sweetwaters Serena Camp',
          gold: 'Sweetwaters Serena Camp',
          platinum: 'Sweetwaters Serena Camp – Morani Wing',
        },
      },
      {
        dayLabel: 'Days 3 – 4',
        title: 'Samburu & Buffalo Springs National Reserves',
        description:
          'Two full days exploring arid riverine landscapes along the Ewaso Nyiro River in search of big elephant herds and the rare Samburu Special Five.',
        highlights: ['Samburu National Reserve', 'Buffalo Springs Natural Springs'],
        accommodations: {
          silver: 'Samburu Sopa Lodge',
          gold: 'Ashnil Surana Buffalo Springs',
          platinum: 'Elephant Bedroom Camp',
        },
      },
      {
        dayLabel: 'Day 5',
        title: 'Solio Game Reserve',
        description:
          'A quiet privately owned rhino sanctuary nestled between Mount Kenya and the Aberdare Mountains—celebrated for intimate sightings without crowds.',
        accommodations: {
          silver: 'Rhino Watch Safari Lodge',
          gold: 'Rhino Watch Safari Lodge',
          platinum: 'Rhino Watch Safari Lodge – Exclusive Tents',
        },
      },
      {
        dayLabel: 'Day 6',
        title: 'Lake Nakuru National Park',
        description:
          'Rift Valley sanctuary featuring black and white rhinos, endangered Rothschild’s giraffes, tree-climbing lions, and more than 400 bird species.',
        accommodations: {
          silver: 'Lake Nakuru Sopa Lodge',
          gold: 'Sarova Lion Hill Game Lodge',
          platinum: 'The Cliff Nakuru',
        },
      },
      {
        dayLabel: 'Days 7 – 8',
        title: 'Masai Mara National Reserve',
        description:
          'Two exhilarating days across 1,500 km² of rolling savannah—home to abundant big cats, vast plains herds, optional guided Talek bush walk, and the Great Migration (Aug–Oct).',
        highlights: ['Guided bush walk option', 'Full-day Mara game drives'],
        accommodations: {
          silver: 'Mara Big Five Camp',
          gold: 'Serenity Mara Legends Camp',
          platinum: 'Ilkeliani Mara Camp',
        },
      },
      {
        dayLabel: 'Day 9',
        title: 'Lake Naivasha & Crescent Island',
        description:
          'Sixty-minute boat ride past pods of hippos and fish eagles followed by a peaceful walking safari beside giraffes, zebras, and wildebeest on Crescent Island.',
        highlights: ['Boat safari on Lake Naivasha', 'Crescent Island walking safari'],
        accommodations: {
          silver: 'Lake Naivasha Simba Lodge',
          gold: 'Lake Naivasha Sopa Lodge',
          platinum: 'Enashipai Resort & Spa',
        },
      },
      {
        dayLabel: 'Day 10',
        title: 'Return to Nairobi & Departure (or Beach Extension)',
        description:
          'Scenic return drive to Nairobi for your onward international flight—or extend easily to Diani Beach, Watamu, or Zanzibar.',
      },
    ],
    included: STANDARD_EAST_AFRICA_INCLUDED,
    excluded: STANDARD_EXCLUDED,
    seoTitle: '10 Days Kenya: The Complete Safari Package',
    seoDescription:
      'From $2,554 USD p.p. Complete 10-day private Kenya safari across Ol Pejeta, Samburu, Solio, Lake Nakuru, Masai Mara, and Lake Naivasha with Silver, Gold, and Platinum camps.',
  },
  {
    slug: '14-days-kenya-go-south-safari-and-beach',
    countryId: 'kenya',
    countryName: 'Kenya',
    region: 'East Africa',
    title: '14 Days Kenya: Go South — Safari, Train & Beach',
    highlightTag: 'Big Five & Coastal Train',
    days: 14,
    priceUsdFrom: 3094,
    travelStyles: ['Private Guide', 'Safari & Beach', 'Honeymoon', 'Big Five'],
    routeStops: [
      'Nairobi',
      'Masai Mara',
      'Lake Naivasha',
      'Amboseli',
      'Tsavo West',
      'Tsavo East',
      'Mombasa',
      'Diani Beach',
    ],
    summary:
      'Sweep from the Masai Mara and Lake Naivasha south to Kilimanjaro-backed Amboseli and wild Tsavo, then ride toward Mombasa for three rejuvenating nights on Diani Beach.',
    heroImage: IMAGE_CONTENT.safariKenyaCoast.src,
    heroImageWidth: 1152,
    heroImageHeight: 864,
    heroAlt: IMAGE_CONTENT.safariKenyaCoast.alt,
    transportMode: 'Private 4×4 Safari Jeep & Scenic Train Transfer',
    seasonalPricing: exactSeasonalMatrix({
      low: [3948, 3271, 3094],
      mid: [4566, 3597, 3325],
      high: [4920, 3967, 3702],
    }),
    itinerary: [
      {
        dayLabel: 'Days 1 – 3',
        title: 'Nairobi & Masai Mara National Reserve',
        description:
          'Begin in Nairobi before crossing the Rift Valley escarpment for two days of rich predator and plains-game viewing in the Masai Mara.',
      },
      {
        dayLabel: 'Days 4 – 6',
        title: 'Lake Naivasha & Amboseli National Park',
        description:
          'Break up the drive with a Lake Naivasha boat safari before spending two days among Amboseli’s iconic elephants beneath Mount Kilimanjaro.',
      },
      {
        dayLabel: 'Days 7 – 9',
        title: 'Tsavo West & Tsavo East National Parks',
        description:
          'Discover volcanic springs, red-earth elephants, and rugged wilderness across Kenya’s largest national park ecosystem.',
      },
      {
        dayLabel: 'Days 10 – 14',
        title: 'Mombasa & Diani Beach Retreat',
        description:
          'Travel onward to the coast for sunlit beaches, Swahili flavours, coral-reef excursions, and unhurried ocean rest.',
      },
    ],
    included: STANDARD_EAST_AFRICA_INCLUDED,
    excluded: STANDARD_EXCLUDED,
    seoTitle: '14 Days Kenya: Go South — Safari & Diani Beach',
    seoDescription:
      'From $3,094 USD p.p. Private 14-day southern Kenya safari combining Masai Mara, Lake Naivasha, Amboseli, Tsavo, and Diani Beach.',
  },
  {
    slug: '7-days-kenya-tsavo-to-the-sea',
    countryId: 'kenya',
    countryName: 'Kenya',
    region: 'East Africa',
    title: '7 Days Kenya: From Tsavo to the Sea',
    highlightTag: 'Yatta Plateau & Beach',
    days: 7,
    priceUsdFrom: 1328,
    travelStyles: ['Private Guide', 'Safari & Beach', 'Honeymoon'],
    routeStops: ['Mombasa', 'Tsavo East', 'Diani Beach'],
    summary:
      'An effortless one-week bush-and-beach escape linking Mombasa and Tsavo East’s red-dust elephants along the Yatta Plateau with three restorative nights on Diani Beach.',
    heroImage: IMAGE_CONTENT.safariKenyaCoast.src,
    heroImageWidth: 1152,
    heroImageHeight: 864,
    heroAlt: IMAGE_CONTENT.safariKenyaCoast.alt,
    transportMode: 'Private 4×4 Safari Jeep',
    seasonalPricing: exactSeasonalMatrix({
      low: [1606, 1380, 1328],
      mid: [1899, 1576, 1492],
      high: [1793, 1475, 1394],
    }),
    itinerary: [
      {
        dayLabel: 'Days 1 – 2',
        title: 'Mombasa Arrival & Tsavo East Game Drives',
        description:
          'Transfer from Mombasa into the wide open plains of Tsavo East—spot lions, red elephants, buffaloes, and Aruba Dam birdlife.',
      },
      {
        dayLabel: 'Day 3',
        title: 'Full-Day Tsavo East & Yatta Plateau',
        description:
          'Morning and golden-hour drives beside the world’s longest lava flow and Galana River palm groves.',
      },
      {
        dayLabel: 'Days 4 – 7',
        title: 'Diani Beach Coastal Sanctuary',
        description:
          'Three full coastal days relaxing beside turquoise waters, white coral sand, and palm-shaded beachfront lodges.',
      },
    ],
    included: STANDARD_EAST_AFRICA_INCLUDED,
    excluded: STANDARD_EXCLUDED,
    seoTitle: '7 Days Kenya: From Tsavo to the Sea — Safari & Beach',
    seoDescription:
      'From $1,328 USD p.p. Private 7-day Kenya safari and beach itinerary combining Tsavo East National Park and Diani Beach.',
  },
  {
    slug: '4-days-kenya-masai-mara-exploration',
    countryId: 'kenya',
    countryName: 'Kenya',
    region: 'East Africa',
    title: '4 Days Kenya: Masai Mara Exploration',
    highlightTag: 'Big Cat Spotting',
    days: 4,
    priceUsdFrom: 700,
    travelStyles: ['Private Guide', 'Big Five', 'Family-Friendly'],
    routeStops: ['Nairobi', 'Masai Mara'],
    summary:
      'Short on time yet dreaming of Kenya’s most celebrated savannah? Pair Nairobi with two dedicated days of private Big Five game drives in the Masai Mara.',
    heroImage: IMAGE_CONTENT.safariKenyaMara.src,
    heroImageWidth: 1152,
    heroImageHeight: 864,
    heroAlt: IMAGE_CONTENT.safariKenyaMara.alt,
    transportMode: 'Private 4×4 Safari Jeep',
    seasonalPricing: exactSeasonalMatrix({
      low: [1011, 807, 748],
      mid: [1091, 791, 700],
      high: [1453, 1159, 1070],
    }),
    itinerary: [
      {
        dayLabel: 'Day 1',
        title: 'Nairobi Welcome',
        description:
          'Private airport greeting in Nairobi and transfer to your hotel for a relaxed evening before your early Masai Mara departure.',
      },
      {
        dayLabel: 'Days 2 – 3',
        title: 'Masai Mara National Reserve',
        description:
          'Scenic Rift Valley drive into the Mara followed by afternoon and full-day game drives tracking lion prides, cheetahs, elephants, and giraffes.',
      },
      {
        dayLabel: 'Day 4',
        title: 'Morning Drive & Return to Nairobi',
        description:
          'Sunrise wildlife sighting before returning comfortably to Nairobi for your evening flight or city stay.',
      },
    ],
    included: STANDARD_EAST_AFRICA_INCLUDED,
    excluded: STANDARD_EXCLUDED,
    seoTitle: '4 Days Kenya: Masai Mara Exploration Safari',
    seoDescription:
      'From $700 USD p.p. Private 4-day Masai Mara safari departing from Nairobi with dedicated 4×4 vehicle, guide, park fees, and full-board camp.',
  },

  // ======================== UGANDA ========================
  {
    slug: '16-days-uganda-gorilla-trekking-all-pearls',
    countryId: 'uganda',
    countryName: 'Uganda',
    region: 'East Africa',
    title: '16 Days Uganda: Once-In-A-Lifetime Gorilla Trekking',
    highlightTag: 'All Pearls of Uganda',
    days: 16,
    priceUsdFrom: 4596,
    featuredOnHome: true,
    travelStyles: ['Private Guide', 'Gorilla Trekking', 'Big Five'],
    routeStops: [
      'Entebbe',
      'Kampala',
      'Jinja',
      'Sipi Falls',
      'Moroto',
      'Kidepo Valley',
      'Murchison Falls',
      'Kibale Forest',
      'Queen Elizabeth',
      'Bwindi Impenetrable',
      'Lake Mburo',
    ],
    summary:
      'The definitive grand circuit of Uganda—combining mountain gorilla trekking in Bwindi, wild chimpanzees in Kibale, remote Kidepo Valley, thunderous Murchison Falls, and the source of the Nile.',
    heroImage: IMAGE_CONTENT.safariUgandaGorilla.src,
    heroImageWidth: 1152,
    heroImageHeight: 864,
    heroAlt: IMAGE_CONTENT.safariUgandaGorilla.alt,
    transportMode: 'Private 4×4 Safari Land Cruiser',
    seasonalPricing: exactSeasonalMatrix({
      low: [5903, 4922, 4596],
      mid: [6773, 5643, 5266],
      high: [6732, 5628, 5260],
    }),
    itinerary: [
      {
        dayLabel: 'Days 1 – 4',
        title: 'Entebbe, Jinja & Sipi Falls',
        description:
          'Arrive beside Lake Victoria, follow the source of the White Nile in Jinja, and hike emerald coffee terraces around Mount Elgon’s Sipi Falls.',
      },
      {
        dayLabel: 'Days 5 – 8',
        title: 'Moroto, Kidepo Valley & Murchison Falls',
        description:
          'Journey into remote Karamoja and Kidepo’s untamed savannah before cruising to the thundering base of Murchison Falls.',
      },
      {
        dayLabel: 'Days 9 – 11',
        title: 'Kibale Chimpanzees & Queen Elizabeth National Park',
        description:
          'Track wild chimpanzees beneath Kibale’s towering figs, cruise the hippo-lined Kazinga Channel, and search for tree-climbing lions in Ishasha.',
      },
      {
        dayLabel: 'Days 12 – 16',
        title: 'Bwindi Gorilla Trekking & Lake Mburo',
        description:
          'Three nights in Bwindi Impenetrable Forest for a life-changing hour with mountain gorillas, returning via Lake Mburo’s acacia plains to Entebbe.',
      },
    ],
    included: STANDARD_EAST_AFRICA_INCLUDED,
    excluded: STANDARD_EXCLUDED,
    seoTitle: '16 Days Uganda Safari: Mountain Gorillas & All Pearls',
    seoDescription:
      'From $4,596 USD p.p. Private 16-day Uganda safari covering Bwindi gorilla trekking, Kibale chimpanzees, Kidepo Valley, Murchison Falls, and Queen Elizabeth.',
  },
  {
    slug: '12-days-uganda-remote-scenic-landscapes',
    countryId: 'uganda',
    countryName: 'Uganda',
    region: 'East Africa',
    title: '12 Days Uganda: Remote & Scenic Landscapes',
    highlightTag: 'Off the Beaten Track',
    days: 12,
    priceUsdFrom: 2478,
    featuredOnHome: true,
    travelStyles: ['Private Guide', 'Big Five'],
    routeStops: [
      'Entebbe',
      'Kampala',
      'Sipi Falls',
      'Jinja',
      'Moroto',
      'Kidepo Valley',
      'Murchison Falls',
      'Ziwa Rhino Sanctuary',
    ],
    summary:
      'Venture into Uganda’s wild north-east—from Mount Elgon waterfalls and Karamojong highlands to untouched Kidepo Valley, Murchison Falls, and on-foot rhino tracking at Ziwa.',
    heroImage: IMAGE_CONTENT.safariUgandaGorilla.src,
    heroImageWidth: 1152,
    heroImageHeight: 864,
    heroAlt: IMAGE_CONTENT.safariUgandaGorilla.alt,
    transportMode: 'Private 4×4 Safari Land Cruiser',
    seasonalPricing: exactSeasonalMatrix({
      low: [3340, 2648, 2478],
      mid: [3781, 2946, 2730],
      high: [3778, 2956, 2746],
    }),
    itinerary: [
      {
        dayLabel: 'Days 1 – 4',
        title: 'Entebbe, Jinja & Sipi Falls',
        description:
          'Lakeside arrival, Nile scenery in Jinja, and guided walks past the three cascades of Sipi Falls.',
      },
      {
        dayLabel: 'Days 5 – 8',
        title: 'Moroto & Kidepo Valley National Park',
        description:
          'Cultural landscapes of Moroto leading into one of Africa’s most remote and rewarding savannah parks.',
      },
      {
        dayLabel: 'Days 9 – 12',
        title: 'Murchison Falls & Ziwa Rhino Sanctuary',
        description:
          'Nile boat safari, northern bank game drives, and guided white-rhino tracking on foot at Ziwa before Entebbe departure.',
      },
    ],
    included: STANDARD_EAST_AFRICA_INCLUDED,
    excluded: STANDARD_EXCLUDED,
    seoTitle: '12 Days Uganda Safari: Remote Kidepo & Murchison Falls',
    seoDescription:
      'From $2,478 USD p.p. Private 12-day off-the-beaten-track Uganda itinerary featuring Sipi Falls, Kidepo Valley, Murchison Falls, and Ziwa Rhino Sanctuary.',
  },
  {
    slug: '9-days-uganda-gorillas-and-chimpanzees',
    countryId: 'uganda',
    countryName: 'Uganda',
    region: 'East Africa',
    title: '9 Days Uganda: Visiting Gorillas & Chimpanzees',
    highlightTag: 'Primate Expedition',
    days: 9,
    priceUsdFrom: 2693,
    travelStyles: ['Private Guide', 'Gorilla Trekking'],
    routeStops: [
      'Entebbe',
      'Kampala',
      'Kibale Forest',
      'Queen Elizabeth',
      'Bwindi Impenetrable',
      'Lake Mburo',
    ],
    summary:
      'A focused nine-day primate and savannah circuit uniting Kibale’s chimpanzees, Queen Elizabeth’s Kazinga Channel wildlife, and mountain gorilla trekking in Bwindi.',
    heroImage: IMAGE_CONTENT.safariUgandaGorilla.src,
    heroImageWidth: 1152,
    heroImageHeight: 864,
    heroAlt: IMAGE_CONTENT.safariUgandaGorilla.alt,
    transportMode: 'Private 4×4 Safari Land Cruiser',
    seasonalPricing: exactSeasonalMatrix({
      low: [3306, 2846, 2693],
      mid: [4132, 3560, 3370],
      high: [4109, 3554, 3368],
    }),
    itinerary: [
      {
        dayLabel: 'Days 1 – 3',
        title: 'Entebbe to Kibale Forest National Park',
        description:
          'Scenic drive through tea estates to Kibale for guided chimpanzee tracking and Bigodi wetland birding.',
      },
      {
        dayLabel: 'Days 4 – 5',
        title: 'Queen Elizabeth National Park',
        description:
          'Boat safari along the hippo-filled Kazinga Channel and game drives across Kasenyi plains.',
      },
      {
        dayLabel: 'Days 6 – 9',
        title: 'Bwindi Impenetrable Forest & Lake Mburo',
        description:
          'Mountain gorilla trekking in ancient rainforest followed by a gentle stopover at Lake Mburo en route to Entebbe.',
      },
    ],
    included: STANDARD_EAST_AFRICA_INCLUDED,
    excluded: STANDARD_EXCLUDED,
    seoTitle: '9 Days Uganda Safari: Gorillas & Chimpanzees',
    seoDescription:
      'From $2,693 USD p.p. Private 9-day Uganda primate safari covering Kibale chimpanzees, Queen Elizabeth National Park, and Bwindi mountain gorillas.',
  },

  // ======================== TANZANIA ========================
  {
    slug: '9-days-tanzania-epic-mara-river-crossing',
    countryId: 'tanzania',
    countryName: 'Tanzania',
    region: 'East Africa',
    title: '9 Days Tanzania: Epic Mara River Crossing',
    highlightTag: 'Great Migration',
    days: 9,
    priceUsdFrom: 2391,
    featuredOnHome: true,
    travelStyles: ['Private Guide', 'Big Five', 'Family-Friendly'],
    routeStops: [
      'Arusha',
      'Tarangire',
      'Central Serengeti',
      'Northern Serengeti',
      'Ngorongoro Crater',
    ],
    summary:
      'Trace Tanzania’s legendary Northern Circuit—from Tarangire’s ancient baobabs and big cats of Central Serengeti to Northern Serengeti river crossings and the Ngorongoro Crater floor.',
    heroImage: IMAGE_CONTENT.safariTanzaniaSerengeti.src,
    heroImageWidth: 1152,
    heroImageHeight: 864,
    heroAlt: IMAGE_CONTENT.safariTanzaniaSerengeti.alt,
    transportMode: 'Private 4×4 Safari Land Cruiser',
    seasonalPricing: exactSeasonalMatrix({
      low: [3166, 2585, 2391],
      mid: [3851, 3133, 2894],
      high: [4202, 3303, 3003],
    }),
    itinerary: [
      {
        dayLabel: 'Days 1 – 2',
        title: 'Arusha & Tarangire National Park',
        description:
          'Arrive beneath Mount Meru before exploring Tarangire’s monumental baobabs and sweeping elephant herds.',
      },
      {
        dayLabel: 'Days 3 – 4',
        title: 'Central Serengeti (Seronera)',
        description:
          'Game drives among granite kopjes frequented by lions, leopards, cheetahs, and resident plains herds.',
      },
      {
        dayLabel: 'Days 5 – 6',
        title: 'Northern Serengeti & Mara River',
        description:
          'Position yourself along the dramatic Mara River banks where hundreds of thousands of wildebeest gather during migration season.',
      },
      {
        dayLabel: 'Days 7 – 9',
        title: 'Ngorongoro Crater & Return to Arusha',
        description:
          'Descend 600 metres into the UNESCO-listed volcanic caldera for black rhinos, lions, and flamingo lakes before departing via Kilimanjaro Airport.',
      },
    ],
    included: STANDARD_EAST_AFRICA_INCLUDED,
    excluded: STANDARD_EXCLUDED,
    seoTitle: '9 Days Tanzania Safari: Epic Mara River Crossing',
    seoDescription:
      'From $2,391 USD p.p. Private 9-day Tanzania safari covering Tarangire, Central & Northern Serengeti, and Ngorongoro Crater.',
  },
  {
    slug: '11-days-tanzania-safari-and-zanzibar',
    countryId: 'tanzania',
    countryName: 'Tanzania',
    region: 'East Africa',
    title: '11 Days Tanzania Safari & Zanzibar Beaches',
    highlightTag: 'Safari & Spice Island',
    days: 11,
    priceUsdFrom: 2204,
    travelStyles: ['Private Guide', 'Safari & Beach', 'Honeymoon', 'Family-Friendly'],
    routeStops: [
      'Arusha',
      'Tarangire',
      'Central Serengeti',
      'Ngorongoro Crater',
      'Zanzibar',
    ],
    summary:
      'Pair five days of classic Big Five game viewing across Tarangire, Serengeti, and Ngorongoro Crater with six sunlit days on Zanzibar’s spice-scented beaches.',
    heroImage: IMAGE_CONTENT.safariTanzaniaSerengeti.src,
    heroImageWidth: 1152,
    heroImageHeight: 864,
    heroAlt: IMAGE_CONTENT.safariTanzaniaSerengeti.alt,
    transportMode: 'Private 4×4 Safari Jeep & Domestic Flight to Zanzibar',
    seasonalPricing: exactSeasonalMatrix({
      low: [2823, 2339, 2204],
      mid: [3085, 2502, 2334],
      high: [3495, 2779, 2568],
    }),
    itinerary: [
      {
        dayLabel: 'Days 1 – 5',
        title: 'Tarangire, Central Serengeti & Ngorongoro Crater',
        description:
          'Five unforgettable days tracking Africa’s greatest wildlife concentrations with your private Tanzanian driver-guide.',
      },
      {
        dayLabel: 'Days 6 – 11',
        title: 'Zanzibar Beach & Stone Town',
        description:
          'Short bush-to-island flight to Zanzibar for coral-white beaches, sunset dhow sails, reef snorkelling, and historic Stone Town.',
      },
    ],
    included: STANDARD_EAST_AFRICA_INCLUDED,
    excluded: STANDARD_EXCLUDED,
    seoTitle: '11 Days Tanzania Safari & Zanzibar Beach Holiday',
    seoDescription:
      'From $2,204 USD p.p. Private 11-day Tanzania & Zanzibar itinerary combining Tarangire, Serengeti, Ngorongoro Crater, and six nights on Zanzibar.',
  },
  {
    slug: '7-days-tanzania-northern-circuit',
    countryId: 'tanzania',
    countryName: 'Tanzania',
    region: 'East Africa',
    title: '7 Days Tanzania: Serengeti & Ngorongoro Classic',
    highlightTag: 'Northern Circuit Classic',
    days: 7,
    priceUsdFrom: 1586,
    travelStyles: ['Private Guide', 'Big Five', 'Family-Friendly'],
    routeStops: ['Arusha', 'Lake Manyara', 'Central Serengeti', 'Ngorongoro Crater'],
    summary:
      'A well-paced one-week introduction to northern Tanzania’s greatest wildlife wonders—Lake Manyara’s groundwater forest, two days in the Serengeti, and the Ngorongoro caldera.',
    heroImage: IMAGE_CONTENT.safariTanzaniaSerengeti.src,
    heroImageWidth: 1152,
    heroImageHeight: 864,
    heroAlt: IMAGE_CONTENT.safariTanzaniaSerengeti.alt,
    transportMode: 'Private 4×4 Safari Land Cruiser',
    seasonalPricing: exactSeasonalMatrix({
      low: [2142, 1725, 1586],
      mid: [2453, 1910, 1729],
      high: [2848, 2174, 1949],
    }),
    itinerary: [
      {
        dayLabel: 'Days 1 – 2',
        title: 'Arusha & Lake Manyara National Park',
        description:
          'Spot blue monkeys, flamingos, elephants, and tree-climbing lions beneath the Great Rift Valley wall.',
      },
      {
        dayLabel: 'Days 3 – 5',
        title: 'Central Serengeti National Park',
        description:
          'Two full days roaming endless golden savannah on dawn and late-afternoon private game drives.',
      },
      {
        dayLabel: 'Days 6 – 7',
        title: 'Ngorongoro Crater & Arusha Departure',
        description:
          'Morning descent into the crater floor followed by a relaxed return to Arusha.',
      },
    ],
    included: STANDARD_EAST_AFRICA_INCLUDED,
    excluded: STANDARD_EXCLUDED,
    seoTitle: '7 Days Tanzania Safari: Serengeti & Ngorongoro',
    seoDescription:
      'From $1,586 USD p.p. Private 7-day Tanzania safari visiting Lake Manyara, Central Serengeti, and Ngorongoro Crater.',
  },

  // ======================== BOTSWANA ========================
  {
    slug: '5-days-botswana-central-kalahari-fly-in',
    countryId: 'botswana',
    countryName: 'Botswana',
    region: 'Southern Africa',
    title: '5 Days Botswana: Fly into the Central Kalahari',
    highlightTag: 'Kalahari Fly-In',
    days: 5,
    priceUsdFrom: 3891,
    travelStyles: ['Fly-In Safari', 'Big Five'],
    routeStops: ['Maun', 'Central Kalahari Game Reserve'],
    summary:
      'Board a light aircraft from Maun straight into the vast golden plains of the Central Kalahari—home to black-maned Kalahari lions, gemsbok herds, meerkats, and ancient San tracking heritage.',
    heroImage: IMAGE_CONTENT.safariBotswanaOkavango.src,
    heroImageWidth: 1152,
    heroImageHeight: 864,
    heroAlt: IMAGE_CONTENT.safariBotswanaOkavango.alt,
    transportMode: 'Light-Aircraft Fly-In Transfers & Open 4×4 Camp Vehicles',
    seasonalPricing: exactSeasonalMatrix({
      low: [4520, 4390, 4310],
      mid: [4090, 3975, 3891],
      high: [5240, 5095, 4990],
    }),
    itinerary: [
      {
        dayLabel: 'Day 1',
        title: 'Maun Charter Flight into the Central Kalahari',
        description:
          'Low-altitude bush flight over vast pans into your remote Kalahari camp for an afternoon desert game drive.',
      },
      {
        dayLabel: 'Days 2 – 4',
        title: 'Central Kalahari Game Reserve',
        description:
          'Three immersive days tracking black-maned lions, cheetahs, and desert wildlife alongside San bushmen nature walks and starlit dinners.',
      },
      {
        dayLabel: 'Day 5',
        title: 'Return Bush Flight to Maun',
        description:
          'Morning wildlife activity before flying back to Maun International Airport for onward connections.',
      },
    ],
    included: [
      'Return light-aircraft bush flights from Maun',
      'Remote Kalahari wilderness camp accommodation',
      'All meals, local house beverages, and guided game drives',
      'San bushmen cultural nature walk and park fees',
      '24/7 trip support from our Africa specialists',
    ],
    excluded: STANDARD_EXCLUDED,
    seoTitle: '5 Days Botswana Fly-In Safari: Central Kalahari',
    seoDescription:
      'From $3,891 USD p.p. 5-day fly-in Botswana safari from Maun into the Central Kalahari Game Reserve.',
  },
  {
    slug: '8-days-botswana-northern-safari-wonders',
    countryId: 'botswana',
    countryName: 'Botswana',
    region: 'Southern Africa',
    title: '8 Days Botswana: Northern Safari Wonders by Plane',
    highlightTag: 'Fly-In Wilderness',
    days: 8,
    priceUsdFrom: 4697,
    travelStyles: ['Fly-In Safari', 'Family-Friendly', 'Big Five'],
    routeStops: ['Maun', 'Khwai', 'Savuti Marsh', 'Chobe Riverfront', 'Kasane'],
    summary:
      'Hop by light aircraft straight into Botswana’s pristine northern concessions—gliding from Khwai’s wildlife waterways to predator-rich Savuti Marsh and Chobe’s elephant riverfront.',
    heroImage: IMAGE_CONTENT.safariBotswanaOkavango.src,
    heroImageWidth: 1152,
    heroImageHeight: 864,
    heroAlt: IMAGE_CONTENT.safariBotswanaOkavango.alt,
    transportMode: 'Light-Aircraft Fly-In Transfers & Open 4×4 Camp Vehicles',
    seasonalPricing: exactSeasonalMatrix({
      low: [5140, 4860, 4697],
      mid: [5490, 5190, 5020],
      high: [5980, 5650, 5460],
    }),
    itinerary: [
      {
        dayLabel: 'Days 1 – 3',
        title: 'Maun to Khwai Concession',
        description:
          'Scenic charter flight over delta channels into Khwai for day and night game drives and tranquil mokoro canoe excursions.',
      },
      {
        dayLabel: 'Days 4 – 6',
        title: 'Savuti Marsh (Chobe National Park)',
        description:
          'Three days in one of Southern Africa’s most dramatic predator arenas—famed for lions, leopards, and African wild dogs.',
      },
      {
        dayLabel: 'Days 7 – 8',
        title: 'Chobe Riverfront & Kasane',
        description:
          'Sunset river boat safari beside swimming elephant herds before onward departure from Kasane (or add Victoria Falls).',
      },
    ],
    included: [
      'Scenic light-aircraft inter-camp bush flights',
      'Intimate safari lodges and luxury tented camps',
      'All meals, local house beverages, and camp laundry',
      'Scheduled morning, afternoon, and night game drives & boat safaris',
      'All Botswana park and community concession fees',
      '24/7 trip support from our Africa specialists',
    ],
    excluded: STANDARD_EXCLUDED,
    seoTitle: '8 Days Botswana Fly-In Safari: Khwai, Savuti & Chobe',
    seoDescription:
      'From $4,697 USD p.p. Fly-in 8-day Botswana safari connecting Maun, Khwai, Savuti Marsh, Chobe Riverfront, and Kasane.',
  },
  {
    slug: '9-days-botswana-untamed-wilderness',
    countryId: 'botswana',
    countryName: 'Botswana',
    region: 'Southern Africa',
    title: '9 Days Botswana: Untamed Wilderness by Plane',
    highlightTag: 'Moremi & Delta Fly-In',
    days: 9,
    priceUsdFrom: 6906,
    travelStyles: ['Fly-In Safari', 'Big Five', 'Honeymoon'],
    routeStops: [
      'Maun',
      'Moremi Game Reserve',
      'Khwai',
      'Savuti Marsh',
      'Chobe Riverfront',
      'Kasane',
    ],
    summary:
      'An elevated nine-day fly-in expedition weaving Moremi’s lush Okavango islands with Khwai, Savuti, and Chobe Riverfront in intimate low-impact bush camps.',
    heroImage: IMAGE_CONTENT.safariBotswanaOkavango.src,
    heroImageWidth: 1152,
    heroImageHeight: 864,
    heroAlt: IMAGE_CONTENT.safariBotswanaOkavango.alt,
    transportMode: 'Light-Aircraft Fly-In Transfers & Open 4×4 Camp Vehicles',
    seasonalPricing: exactSeasonalMatrix({
      low: [7480, 7120, 6906],
      mid: [7960, 7580, 7350],
      high: [8750, 8340, 8090],
    }),
    itinerary: [
      {
        dayLabel: 'Days 1 – 2',
        title: 'Maun & Moremi Game Reserve',
        description:
          'Fly directly into the heart of the Okavango Delta for water-and-land game viewing across palm-dotted floodplains.',
      },
      {
        dayLabel: 'Days 3 – 4',
        title: 'Khwai Community Concession',
        description:
          'Enjoy off-road tracking, night spotlights for nocturnal wildlife, and serene reed-channel glides.',
      },
      {
        dayLabel: 'Days 5 – 9',
        title: 'Savuti Marsh, Chobe Riverfront & Kasane',
        description:
          'Follow big cats across Savuti before closing with golden-hour river cruises along the Chobe.',
      },
    ],
    included: [
      'Scenic light-aircraft inter-camp bush flights',
      'Handpicked luxury wilderness camps',
      'All meals, safari activities, boat cruises, and park fees',
      '24/7 trip support from our Africa specialists',
    ],
    excluded: STANDARD_EXCLUDED,
    seoTitle: '9 Days Botswana Fly-In Safari: Moremi, Khwai & Chobe',
    seoDescription:
      'From $6,906 USD p.p. Luxury 9-day fly-in Botswana safari spanning Moremi Game Reserve, Khwai, Savuti Marsh, and Chobe Riverfront.',
  },

  // ======================== NAMIBIA ========================
  {
    slug: '7-days-namibia-etosha-wildlife-and-coast',
    countryId: 'namibia',
    countryName: 'Namibia',
    region: 'Southern Africa',
    title: '7 Days Namibia: Etosha Wildlife, Damaraland & Coast',
    highlightTag: 'Best of Many Worlds',
    days: 7,
    priceUsdFrom: 1349,
    travelStyles: ['Self-Drive', 'Big Five', 'Family-Friendly'],
    routeStops: [
      'Windhoek',
      'Etosha National Park',
      'Damaraland',
      'Swakopmund',
    ],
    summary:
      'A crisp one-week Namibian circuit pairing two wildlife-filled days on Etosha’s salt pans with ancient rock engravings at Twyfelfontein and coastal dunes at Sandwich Harbour near Swakopmund.',
    heroImage: IMAGE_CONTENT.safariNamibiaSossusvlei.src,
    heroImageWidth: 1152,
    heroImageHeight: 864,
    heroAlt: IMAGE_CONTENT.safariNamibiaSossusvlei.alt,
    transportMode: '4×4 Self-Drive (or Private Driver-Guide Upgrade)',
    seasonalPricing: exactSeasonalMatrix({
      low: [1735, 1481, 1354],
      mid: [1755, 1484, 1349],
      high: [1867, 1594, 1457],
    }),
    itinerary: [
      {
        dayLabel: 'Day 1',
        title: 'Windhoek Arrival',
        description:
          'Airport meet-and-greet, vehicle handover, and an unhurried first evening in Namibia’s capital.',
      },
      {
        dayLabel: 'Days 2 – 3',
        title: 'Etosha National Park',
        description:
          'Two rewarding days watching elephants, black rhinos, lions, and giraffes gather around Etosha’s floodlit waterholes.',
      },
      {
        dayLabel: 'Day 4',
        title: 'Damaraland & Twyfelfontein',
        description:
          'Explore ancient San rock petroglyphs and dramatic red-granite desert valleys.',
      },
      {
        dayLabel: 'Days 5 – 7',
        title: 'Swakopmund & Sandwich Harbour Coast',
        description:
          'Experience towering golden dunes meeting the Atlantic Ocean before returning to Windhoek for departure.',
      },
    ],
    included: [
      'Insured rental vehicle (or optional private driver-guide)',
      'Handpicked lodges in Windhoek, Etosha, Damaraland, and Swakopmund',
      'Detailed route notes, offline navigation, and daily breakfast',
      '24/7 local ground and roadside support',
    ],
    excluded: STANDARD_EXCLUDED,
    seoTitle: '7 Days Namibia Safari: Etosha, Damaraland & Swakopmund',
    seoDescription:
      'From $1,349 USD p.p. 7-day Namibia safari through Windhoek, Etosha National Park, Damaraland, and Swakopmund.',
  },
  {
    slug: '8-days-namibia-dunes-salt-and-wildlife',
    countryId: 'namibia',
    countryName: 'Namibia',
    region: 'Southern Africa',
    title: '8 Days Namibia: Dunes, Salt Pans & Etosha Wildlife',
    highlightTag: 'Desert & Wildlife',
    days: 8,
    priceUsdFrom: 2301,
    travelStyles: ['Self-Drive', 'Big Five'],
    routeStops: [
      'Windhoek',
      'Sossusvlei',
      'Swakopmund',
      'Damaraland',
      'Etosha National Park',
    ],
    summary:
      'Drive through some of the most surreal landscapes on Earth—towering apricot dunes at Sossusvlei, Atlantic coastal fog at Swakopmund, Damaraland’s ancient rock art, and Etosha’s wildlife waterholes.',
    heroImage: IMAGE_CONTENT.safariNamibiaSossusvlei.src,
    heroImageWidth: 1152,
    heroImageHeight: 864,
    heroAlt: IMAGE_CONTENT.safariNamibiaSossusvlei.alt,
    transportMode: '4×4 Self-Drive (or Private Driver-Guide Upgrade)',
    seasonalPricing: exactSeasonalMatrix({
      low: [3042, 2751, 2606],
      mid: [2599, 2400, 2301],
      high: [3274, 2961, 2805],
    }),
    itinerary: [
      {
        dayLabel: 'Days 1 – 2',
        title: 'Windhoek to Sossusvlei & Deadvlei',
        description:
          'Collect your 4×4 and journey into the Namib Desert for sunrise dune climbs, Deadvlei’s fossilized trees, and optional hot-air balloon flight.',
      },
      {
        dayLabel: 'Days 3 – 4',
        title: 'Swakopmund & Sandwich Harbour',
        description:
          'Explore the Atlantic coast with a thrilling half-day Sandwich Harbour dune drive where golden sand meets ocean waves.',
      },
      {
        dayLabel: 'Day 5',
        title: 'Damaraland',
        description:
          'Visit UNESCO-listed Twyfelfontein rock engravings and desert-adapted wildlife across stark granite mountains.',
      },
      {
        dayLabel: 'Days 6 – 8',
        title: 'Etosha National Park & Windhoek Return',
        description:
          'Two full days tracking lions, black rhinos, elephants, and springbok around Etosha’s vast shimmering salt pan.',
      },
    ],
    included: [
      'Fully insured 4×4 vehicle rental (or optional private guide)',
      'Handpicked desert lodges and Etosha safari camps',
      'Detailed day-by-day route dossier and navigation notes',
      'Daily breakfast and selected lodge dinners',
      '24/7 local roadside and travel support',
    ],
    excluded: STANDARD_EXCLUDED,
    seoTitle: '8 Days Namibia Safari: Sossusvlei, Damaraland & Etosha',
    seoDescription:
      'From $2,301 USD p.p. 8-day Namibia journey through Sossusvlei dunes, Swakopmund, Damaraland, and Etosha National Park.',
  },
  {
    slug: '16-days-namibia-greatest-hits',
    countryId: 'namibia',
    countryName: 'Namibia',
    region: 'Southern Africa',
    title: '16 Days Namibia: The Greatest Hits',
    highlightTag: 'Complete Desert Odyssey',
    days: 16,
    priceUsdFrom: 6063,
    travelStyles: ['Self-Drive', 'Big Five', 'Honeymoon'],
    routeStops: [
      'Windhoek',
      'Kalahari',
      'Fish River Canyon',
      'Lüderitz',
      'Sossusvlei',
      'Swakopmund',
      'Damaraland',
      'Etosha National Park',
      'Okonjima',
    ],
    summary:
      'Namibia’s ultimate sixteen-day grand loop—linking Kalahari red dunes, Fish River Canyon, Kolmanskop ghost town, Sossusvlei, Swakopmund, Damaraland, Etosha, and Okonjima’s leopard sanctuary.',
    heroImage: IMAGE_CONTENT.safariNamibiaSossusvlei.src,
    heroImageWidth: 1152,
    heroImageHeight: 864,
    heroAlt: IMAGE_CONTENT.safariNamibiaSossusvlei.alt,
    transportMode: '4×4 Self-Drive (or Private Driver-Guide Upgrade)',
    seasonalPricing: exactSeasonalMatrix({
      low: [6480, 6190, 6063],
      mid: [6590, 6260, 6115],
      high: [6724, 6323, 6063],
    }),
    itinerary: [
      {
        dayLabel: 'Days 1 – 5',
        title: 'Windhoek, Kalahari, Fish River Canyon & Lüderitz',
        description:
          'Sundowner drives across Kalahari dunes, the Quiver Tree Forest, Africa’s largest canyon, and sand-filled Kolmanskop.',
      },
      {
        dayLabel: 'Days 6 – 9',
        title: 'Sossusvlei, Deadvlei & Swakopmund',
        description:
          'Sunrise over Big Daddy dune, Atlantic seal kayaking, and Sandwich Harbour’s dramatic coastal dunes.',
      },
      {
        dayLabel: 'Days 10 – 16',
        title: 'Damaraland, Etosha & Okonjima Leopard Tracking',
        description:
          'Ancient engravings, full-day Etosha pan safaris, and dedicated leopard tracking at Okonjima Nature Reserve.',
      },
    ],
    included: [
      '4×4 vehicle rental (or optional private guide)',
      'Gold-tier desert & wilderness lodges throughout',
      'Curated route briefing and selected guided lodge drives',
      '24/7 local ground support',
    ],
    excluded: STANDARD_EXCLUDED,
    seoTitle: '16 Days Namibia Safari: The Greatest Hits',
    seoDescription:
      'From $6,063 USD p.p. 16-day Namibia grand circuit across Kalahari, Fish River Canyon, Sossusvlei, Swakopmund, Damaraland, Etosha, and Okonjima.',
  },

  // ======================== SOUTH AFRICA ========================
  {
    slug: '5-days-south-africa-kruger-adventures',
    countryId: 'south-africa',
    countryName: 'South Africa',
    region: 'Southern Africa',
    title: '5 Days South Africa: Kruger Adventures',
    highlightTag: 'Exceed Your Wildest Expectations',
    days: 5,
    priceUsdFrom: 1066,
    featuredOnHome: true,
    travelStyles: ['Self-Drive', 'Big Five', 'Family-Friendly'],
    routeStops: ['Johannesburg', 'Kruger National Park'],
    summary:
      'A crisp, high-impact five-day Big Five safari departing Johannesburg into the wildlife-dense bushveld of Kruger National Park—perfect on its own or paired with Cape Town.',
    heroImage: IMAGE_CONTENT.safariTanzaniaSerengeti.src,
    heroImageWidth: 1152,
    heroImageHeight: 864,
    heroAlt: IMAGE_CONTENT.safariTanzaniaSerengeti.alt,
    transportMode: 'Self-Drive or Private Transfer & Open-Vehicle Kruger Drives',
    seasonalPricing: exactSeasonalMatrix({
      low: [1268, 1069, 1066],
      mid: [1291, 1095, 1088],
      high: [1320, 1105, 1088],
    }),
    itinerary: [
      {
        dayLabel: 'Day 1',
        title: 'Johannesburg to Kruger Gateway',
        description:
          'Arrive in Johannesburg and journey east toward Kruger’s acacia bushveld for your first sunset bush dinner.',
      },
      {
        dayLabel: 'Days 2 – 4',
        title: 'Kruger National Park Big Five Safaris',
        description:
          'Three immersive days exploring Kruger’s rich riverbeds and savannahs in search of lions, leopards, elephants, rhinos, and buffaloes.',
      },
      {
        dayLabel: 'Day 5',
        title: 'Morning Drive & Return to Johannesburg',
        description:
          'Early wildlife viewing before returning to Johannesburg for your onward flight or Cape Town extension.',
      },
    ],
    included: [
      'Handpicked Kruger lodges and safari camps',
      'Vehicle rental or private transfers (customisable)',
      'Daily breakfast and selected safari dinners',
      'Comprehensive travel dossier and 24/7 support',
    ],
    excluded: STANDARD_EXCLUDED,
    seoTitle: '5 Days South Africa: Kruger Adventures Safari',
    seoDescription:
      'From $1,066 USD p.p. 5-day South Africa Kruger National Park safari starting from Johannesburg.',
  },
  {
    slug: '6-days-south-africa-cape-town-whales-and-wines',
    countryId: 'south-africa',
    countryName: 'South Africa',
    region: 'Southern Africa',
    title: '6 Days South Africa: Cape Town, Whales & Wines',
    highlightTag: 'Sweeping Views from Table Mountain',
    days: 6,
    priceUsdFrom: 945,
    featuredOnHome: true,
    travelStyles: ['Self-Drive', 'Honeymoon', 'Family-Friendly'],
    routeStops: [
      'Cape Town',
      'Hermanus',
      'Franschhoek Valley',
      'Stellenbosch',
    ],
    summary:
      'Iconic coastal and culinary South Africa—combining Table Mountain and the Cape Peninsula with southern right whale watching in Hermanus and historic estates in Franschhoek and Stellenbosch.',
    heroImage: IMAGE_CONTENT.safariSouthAfricaCape.src,
    heroImageWidth: 1152,
    heroImageHeight: 864,
    heroAlt: IMAGE_CONTENT.safariSouthAfricaCape.alt,
    transportMode: 'Self-Drive or Private Chauffeur-Guide',
    seasonalPricing: exactSeasonalMatrix({
      low: [1185, 1015, 945],
      mid: [1253, 1123, 1045],
      high: [1283, 1155, 1085],
    }),
    itinerary: [
      {
        dayLabel: 'Days 1 – 2',
        title: 'Cape Town & Table Mountain',
        description:
          'Ride the cableway to Table Mountain’s summit, explore the V&A Waterfront, Bo-Kaap, and drive Chapman’s Peak to Cape Point.',
      },
      {
        dayLabel: 'Days 3 – 4',
        title: 'Hermanus Coastal Whale Route',
        description:
          'Scenic cliffside drive along Walker Bay—world-renowned for land-based and boat-based whale watching (June–November).',
      },
      {
        dayLabel: 'Days 5 – 6',
        title: 'Franschhoek Valley & Stellenbosch Winelands',
        description:
          'Unhurried cellar tastings, Cape Dutch architecture, and mountain-framed dining before returning to Cape Town Airport.',
      },
    ],
    included: [
      'Boutique hotels in Cape Town, Hermanus, and the Winelands',
      'Rental vehicle or optional private driver-guide',
      'Daily breakfasts and curated coastal & vineyard route notes',
      '24/7 concierge support throughout your stay',
    ],
    excluded: STANDARD_EXCLUDED,
    seoTitle: '6 Days South Africa: Cape Town, Whales & Wines',
    seoDescription:
      'From $945 USD p.p. 6-day South Africa coastal & wine journey through Cape Town, Hermanus, Franschhoek Valley, and Stellenbosch.',
  },
  {
    slug: '8-days-south-africa-panorama-route-and-kruger',
    countryId: 'south-africa',
    countryName: 'South Africa',
    region: 'Southern Africa',
    title: '8 Days South Africa: Panorama Route & Kruger',
    highlightTag: 'Untamed South Africa',
    days: 8,
    priceUsdFrom: 1236,
    featuredOnHome: true,
    travelStyles: ['Self-Drive', 'Big Five', 'Family-Friendly'],
    routeStops: [
      'Johannesburg',
      'Hazyview',
      'Kruger National Park',
      'Hoedspruit',
      'Blyde River Canyon',
      'Panorama Route',
      'Graskop',
    ],
    summary:
      'Unite sweeping highland viewpoints over Blyde River Canyon and God’s Window with three memorable days of Big Five wildlife viewing across Kruger and Greater Kruger.',
    heroImage: IMAGE_CONTENT.safariSouthAfricaCape.src,
    heroImageWidth: 1152,
    heroImageHeight: 864,
    heroAlt: IMAGE_CONTENT.safariSouthAfricaCape.alt,
    transportMode: 'Self-Drive or Private Guide',
    seasonalPricing: exactSeasonalMatrix({
      low: [1431, 1315, 1257],
      mid: [1446, 1338, 1284],
      high: [1395, 1289, 1236],
    }),
    itinerary: [
      {
        dayLabel: 'Days 1 – 2',
        title: 'Johannesburg to Graskop & Blyde River Canyon',
        description:
          'Drive the famed Panorama Route past Bourke’s Luck Potholes, Three Rondavels, and mist-draped escarpment waterfalls.',
      },
      {
        dayLabel: 'Days 3 – 6',
        title: 'Hazyview, Kruger National Park & Hoedspruit',
        description:
          'Full-day game drives in Kruger and surrounding private reserves tracking lions, elephants, rhinos, and leopards.',
      },
      {
        dayLabel: 'Days 7 – 8',
        title: 'Final Bush Morning & Return to Johannesburg',
        description:
          'Leisurely morning wildlife drive and scenic return toward Johannesburg for departure.',
      },
    ],
    included: [
      'Handpicked lodges along the Panorama Route and Kruger',
      'Vehicle rental or optional private safari guide',
      'Daily breakfasts and route planning dossier',
      '24/7 local assistance throughout your trip',
    ],
    excluded: STANDARD_EXCLUDED,
    seoTitle: '8 Days South Africa: Panorama Route & Kruger Safari',
    seoDescription:
      'From $1,236 USD p.p. 8-day South Africa itinerary combining Blyde River Canyon, Panorama Route, Graskop, Hazyview, and Kruger National Park.',
  },
];

export const SAFARI_FAQS: SafariFaqItem[] = [
  {
    question: 'How much does a private African safari cost per person?',
    answer:
      'Indicative private Kenya safaris start from approximately $175–$350 USD per person per day for comfortable Silver mid-range lodges, rising to $450–$700+ per day for Gold and Platinum luxury tented camps. Larger groups of 4 to 6 travellers share private 4×4 vehicle and guide costs, lowering the per-person rate.',
  },
  {
    question: 'What is included—and excluded—in our safari packages?',
    answer:
      'Packages include handpicked accommodations, full-board meals on safari, national park and conservancy fees, private 4×4 safari vehicle with English-speaking driver-guide (or fly-in bush flights in Botswana), airport transfers, and bottled drinking water. International flights, visas/eTA, travel insurance, tips, drinks, and optional activities (such as hot-air balloon flights) are separate.',
  },
  {
    question: 'Are all sample safari itineraries 100% customisable?',
    answer:
      'Yes. Every itinerary shown here is a proven blueprint with real seasonal pricing—you can adjust nights per park, switch between Silver, Gold, and Platinum camps, add a sunrise hot-air balloon flight, or extend to Diani Beach, Watamu, or Zanzibar.',
  },
  {
    question: 'How many days should I allow for a Kenya or East Africa safari?',
    answer:
      '3 to 4 days offers a memorable single-park taste (such as the Masai Mara). 5 to 7 days is the sweet spot for two or three contrasting parks. 10 to 18 days lets you combine northern sanctuaries like Samburu and Ol’ Pejeta with the Masai Mara, Amboseli, Tsavo, and a relaxing Indian Ocean beach finale.',
  },
  {
    question: 'When is the best season to visit—and how do prices change?',
    answer:
      'Low season (March–May and Nov 1–Dec 19) offers lush green scenery, fewer vehicles, and the lowest rates. Mid season (Feb, Jun, Oct) balances crisp weather and value. High season (Jan, Jul–Sep, Dec 20–31) aligns with peak Great Migration river crossings in the Masai Mara and Serengeti.',
  },
];

import { IMAGE_CONTENT } from './imageContent';
import type { SafariCountryId } from './safaris';

export interface NationalParkEntry {
  id: string;
  name: string;
  countryId: SafariCountryId;
  countryName: string;
  region: 'East Africa' | 'Southern Africa';
  bestMonths: string;
  signatureWildlife: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface SafariActivityEntry {
  id: string;
  title: string;
  location: string;
  duration: string;
  destinationId: SafariCountryId;
  description: string;
  bestFor: string;
  image: string;
  imageAlt: string;
}

export interface MigrationPhase {
  months: string;
  title: string;
  region: string;
  description: string;
  recommendedSafariSlug: string;
}

export interface GorillaSectorInfo {
  name: string;
  country: string;
  trekDuration: string;
  character: string;
  minimumAge: string;
}

export const NATIONAL_PARKS_GUIDE: NationalParkEntry[] = [
  {
    id: 'masai-mara',
    name: 'Masai Mara National Reserve',
    countryId: 'kenya',
    countryName: 'Kenya',
    region: 'East Africa',
    bestMonths: 'Jul – Oct (Migration) & Jan – Mar',
    signatureWildlife: 'Big Five, cheetahs, wildebeest river crossings',
    description:
      'Kenya’s premier savannah reserve—celebrated for golden sweeping plains, prolific big-cat prides, and dramatic Great Migration river crossings from late July through October.',
    image: IMAGE_CONTENT.safariKenyaMara.src,
    imageAlt: IMAGE_CONTENT.safariKenyaMara.alt,
  },
  {
    id: 'amboseli',
    name: 'Amboseli National Park',
    countryId: 'kenya',
    countryName: 'Kenya',
    region: 'East Africa',
    bestMonths: 'Jun – Oct & Jan – Feb',
    signatureWildlife: 'Large elephant herds, lions, hippos, 400+ bird species',
    description:
      'Famous for close-range encounters with free-ranging tuskers crossing emerald marshes directly beneath the snow-capped silhouette of Mount Kilimanjaro.',
    image: IMAGE_CONTENT.safariKenyaMara.src,
    imageAlt: IMAGE_CONTENT.safariKenyaMara.alt,
  },
  {
    id: 'samburu',
    name: 'Samburu & Buffalo Springs Reserves',
    countryId: 'kenya',
    countryName: 'Kenya',
    region: 'East Africa',
    bestMonths: 'Dec – Mar & Jun – Oct',
    signatureWildlife:
      'Samburu Special Five (Grevy’s zebra, reticulated giraffe, gerenuk, Beisa oryx, Somali ostrich)',
    description:
      'Rugged riverine wilderness along the Ewaso Nyiro River in northern Kenya, home to rare dry-country species found nowhere on the southern circuit.',
    image: IMAGE_CONTENT.safariKenyaSamburu.src,
    imageAlt: IMAGE_CONTENT.safariKenyaSamburu.alt,
  },
  {
    id: 'serengeti',
    name: 'Serengeti National Park',
    countryId: 'tanzania',
    countryName: 'Tanzania',
    region: 'East Africa',
    bestMonths: 'Year-round (Northern crossings Jul – Oct)',
    signatureWildlife: 'Great Migration, lions, leopards, cheetahs, wild dogs',
    description:
      'Endless volcanic grasslands spanning 14,750 km²—hosting the world’s largest overland mammal migration alongside year-round kopje predators.',
    image: IMAGE_CONTENT.safariTanzaniaSerengeti.src,
    imageAlt: IMAGE_CONTENT.safariTanzaniaSerengeti.alt,
  },
  {
    id: 'ngorongoro',
    name: 'Ngorongoro Crater',
    countryId: 'tanzania',
    countryName: 'Tanzania',
    region: 'East Africa',
    bestMonths: 'Jun – Oct & Jan – Feb',
    signatureWildlife: 'Black rhinos, lions, flamingos, dense plains game',
    description:
      'A breathtaking UNESCO-listed volcanic caldera sheltering nearly every East African savannah species inside a lush 260 km² natural amphitheatre.',
    image: IMAGE_CONTENT.safariTanzaniaSerengeti.src,
    imageAlt: IMAGE_CONTENT.safariTanzaniaSerengeti.alt,
  },
  {
    id: 'bwindi',
    name: 'Bwindi Impenetrable National Park',
    countryId: 'uganda',
    countryName: 'Uganda',
    region: 'East Africa',
    bestMonths: 'Jun – Aug & Dec – Feb',
    signatureWildlife: 'Mountain gorillas, forest elephants, 350+ bird species',
    description:
      'Ancient misty rainforest clinging to steep volcanic ridges in south-western Uganda—sanctuary for nearly half the world’s remaining mountain gorillas.',
    image: IMAGE_CONTENT.safariUgandaGorilla.src,
    imageAlt: IMAGE_CONTENT.safariUgandaGorilla.alt,
  },
  {
    id: 'kibale',
    name: 'Kibale Forest National Park',
    countryId: 'uganda',
    countryName: 'Uganda',
    region: 'East Africa',
    bestMonths: 'Jun – Sep & Dec – Feb',
    signatureWildlife: 'Chimpanzees, 13 primate species, great blue turaco',
    description:
      'East Africa’s primate capital, home to roughly 1,500 wild chimpanzees moving through towering figs and lush Bigodi wetland corridors.',
    image: IMAGE_CONTENT.safariUgandaGorilla.src,
    imageAlt: IMAGE_CONTENT.safariUgandaGorilla.alt,
  },
  {
    id: 'okavango',
    name: 'Okavango Delta & Moremi',
    countryId: 'botswana',
    countryName: 'Botswana',
    region: 'Southern Africa',
    bestMonths: 'May – Oct (Peak flood Jun – Aug)',
    signatureWildlife: 'African wild dogs, sitatunga, elephants, Big Five',
    description:
      'The world’s largest inland delta—a shimmering labyrinth of reed-lined channels, palm islands, and water-adapted predators explored by mokoro and open 4×4.',
    image: IMAGE_CONTENT.safariBotswanaOkavango.src,
    imageAlt: IMAGE_CONTENT.safariBotswanaOkavango.alt,
  },
  {
    id: 'chobe',
    name: 'Chobe National Park',
    countryId: 'botswana',
    countryName: 'Botswana',
    region: 'Southern Africa',
    bestMonths: 'May – Oct',
    signatureWildlife: '120,000+ elephants, lions, hippos, crocodiles',
    description:
      'Stretching from the predator-rich Savuti Marsh north to the Chobe Riverfront, where elephant herds swim across blue channels every golden afternoon.',
    image: IMAGE_CONTENT.safariBotswanaOkavango.src,
    imageAlt: IMAGE_CONTENT.safariBotswanaOkavango.alt,
  },
  {
    id: 'etosha',
    name: 'Etosha National Park',
    countryId: 'namibia',
    countryName: 'Namibia',
    region: 'Southern Africa',
    bestMonths: 'May – Oct',
    signatureWildlife: 'Black & white rhinos, lions, elephants, springbok',
    description:
      'Namibia’s flagship wildlife sanctuary centred on a vast white salt pan ringed by floodlit waterholes delivering effortless dry-season game viewing.',
    image: IMAGE_CONTENT.safariNamibiaSossusvlei.src,
    imageAlt: IMAGE_CONTENT.safariNamibiaSossusvlei.alt,
  },
  {
    id: 'sossusvlei',
    name: 'Sossusvlei & Namib-Naukluft',
    countryId: 'namibia',
    countryName: 'Namibia',
    region: 'Southern Africa',
    bestMonths: 'Apr – Oct',
    signatureWildlife: 'Gemsbok (oryx), springbok, ostriches, dune ecosystems',
    description:
      'Towering 300-metre apricot dunes encircling Deadvlei’s stark white clay pan and ancient camelthorn silhouettes in Earth’s oldest desert.',
    image: IMAGE_CONTENT.safariNamibiaSossusvlei.src,
    imageAlt: IMAGE_CONTENT.safariNamibiaSossusvlei.alt,
  },
  {
    id: 'kruger',
    name: 'Kruger National Park',
    countryId: 'south-africa',
    countryName: 'South Africa',
    region: 'Southern Africa',
    bestMonths: 'May – Sep (Dry bushveld)',
    signatureWildlife: 'Big Five, wild dogs, giraffes, zebras',
    description:
      'Two million hectares of South African lowveld pairing seamlessly with Blyde River Canyon’s Panorama Route or a coastal Cape Town and Winelands finale.',
    image: IMAGE_CONTENT.safariSouthAfricaCape.src,
    imageAlt: IMAGE_CONTENT.safariSouthAfricaCape.alt,
  },
];

export const SAFARI_ACTIVITIES_GUIDE: SafariActivityEntry[] = [
  {
    id: 'hot-air-balloon',
    title: 'Sunrise Hot-Air Balloon Safari',
    location: 'Masai Mara, Serengeti & Sossusvlei',
    duration: 'Half day (pre-dawn to bush breakfast)',
    destinationId: 'kenya',
    description:
      'Drift silently above acacia plains or crimson Namib dunes at first light before touching down for a freshly cooked champagne breakfast in the wild.',
    bestFor: 'Honeymoons, milestone celebrations & photography',
    image: IMAGE_CONTENT.safariKenyaMara.src,
    imageAlt: IMAGE_CONTENT.safariKenyaMara.alt,
  },
  {
    id: 'gorilla-trekking',
    title: 'Mountain Gorilla Trekking',
    location: 'Bwindi Impenetrable Forest, Uganda',
    duration: 'Half to full day (2–6 hrs trekking)',
    destinationId: 'uganda',
    description:
      'Hike with expert rangers into emerald mountain rainforest to spend one unforgettable hour observing a habituated gorilla family up close.',
    bestFor: 'Bucket-list wildlife travellers aged 15+',
    image: IMAGE_CONTENT.safariUgandaGorilla.src,
    imageAlt: IMAGE_CONTENT.safariUgandaGorilla.alt,
  },
  {
    id: 'boat-safaris',
    title: 'River & Lake Boat Safaris',
    location: 'Lake Naivasha, Kazinga Channel & Chobe River',
    duration: '2 – 3 hours (morning or sunset)',
    destinationId: 'botswana',
    description:
      'Glide beside basking hippos, Nile crocodiles, swimming elephants, and kingfishers from the calm vantage of a river boat or traditional canoe.',
    bestFor: 'Families, birders & golden-hour photographers',
    image: IMAGE_CONTENT.safariBotswanaOkavango.src,
    imageAlt: IMAGE_CONTENT.safariBotswanaOkavango.alt,
  },
  {
    id: 'walking-safaris',
    title: 'Guided Walking Safaris',
    location: 'Crescent Island, Lake Mburo & Conservancy Plains',
    duration: '2 – 4 hours',
    destinationId: 'kenya',
    description:
      'Step out of the 4×4 with an armed naturalist guide to read animal tracks, medicinal plants, and bird calls at eye level with giraffes and zebras.',
    bestFor: 'Active travellers seeking slower bush immersion',
    image: IMAGE_CONTENT.safariKenyaSamburu.src,
    imageAlt: IMAGE_CONTENT.safariKenyaSamburu.alt,
  },
  {
    id: 'mokoro-excursion',
    title: 'Traditional Mokoro Canoe Excursion',
    location: 'Okavango Delta & Khwai Concession',
    duration: '2 – 3 hours',
    destinationId: 'botswana',
    description:
      'Sit centimetres above crystal floodwaters as a local poler guides your dugout canoe silently through papyrus lagoons and water-lily channels.',
    bestFor: 'Couples & quiet wilderness enthusiasts',
    image: IMAGE_CONTENT.safariBotswanaOkavango.src,
    imageAlt: IMAGE_CONTENT.safariBotswanaOkavango.alt,
  },
  {
    id: 'dhow-and-reef',
    title: 'Indian Ocean Dhow Cruises & Snorkelling',
    location: 'Diani Beach, Watamu & Zanzibar',
    duration: 'Half day',
    destinationId: 'kenya',
    description:
      'Follow dusty game drives with warm turquoise tides—sailing wooden dhows at sunset and snorkelling coral gardens along East Africa’s Swahili coast.',
    bestFor: 'Safari & beach pairings, families & honeymooners',
    image: IMAGE_CONTENT.safariKenyaCoast.src,
    imageAlt: IMAGE_CONTENT.safariKenyaCoast.alt,
  },
  {
    id: 'sandwich-harbour',
    title: 'Sandwich Harbour Dune Drive',
    location: 'Swakopmund & Walvis Bay, Namibia',
    duration: 'Half day (4 hours)',
    destinationId: 'namibia',
    description:
      'Traverse coastal flats and dramatic ridges in a guided 4×4 to the surreal edge where towering golden Namib dunes plunge straight into the Atlantic.',
    bestFor: 'Landscape photographers & self-drive explorers',
    image: IMAGE_CONTENT.safariNamibiaSossusvlei.src,
    imageAlt: IMAGE_CONTENT.safariNamibiaSossusvlei.alt,
  },
  {
    id: 'cape-whale-wine',
    title: 'Whale Watching & Winelands Cellar Tastings',
    location: 'Hermanus, Franschhoek & Stellenbosch',
    duration: 'Full day or multi-day route',
    destinationId: 'south-africa',
    description:
      'Watch southern right whales breach along Walker Bay (Jun–Nov) before unwinding at historic Cape Dutch wine estates beneath dramatic peaks.',
    bestFor: 'Culinary travellers, couples & coastal road trips',
    image: IMAGE_CONTENT.safariSouthAfricaCape.src,
    imageAlt: IMAGE_CONTENT.safariSouthAfricaCape.alt,
  },
];

export const GREAT_MIGRATION_PHASES: MigrationPhase[] = [
  {
    months: 'January – March',
    title: 'Southern Serengeti Calving Season',
    region: 'Ndutu & Southern Serengeti, Tanzania',
    description:
      'Over 500,000 wildebeest calves are born on nutrient-rich short-grass plains, drawing lions, cheetahs, and hyenas into dramatic daily predator action.',
    recommendedSafariSlug: '7-days-tanzania-northern-circuit',
  },
  {
    months: 'April – June',
    title: 'Western Corridor & Grumeti River',
    region: 'Central & Western Serengeti, Tanzania',
    description:
      'Long columns push northwest through green woodlands as early rains clear, culminating in the first major river crossings along the Grumeti River.',
    recommendedSafariSlug: '11-days-tanzania-safari-and-zanzibar',
  },
  {
    months: 'July – October',
    title: 'Peak Mara River Crossings',
    region: 'Northern Serengeti & Masai Mara, Kenya',
    description:
      'The most iconic spectacle on Earth: hundreds of thousands of wildebeest and zebras gather along the Mara River cliffs and surge across crocodile-lined currents.',
    recommendedSafariSlug: '9-days-tanzania-epic-mara-river-crossing',
  },
  {
    months: 'November – December',
    title: 'The Return South',
    region: 'Eastern Serengeti, Tanzania',
    description:
      'Short rains beckon the herds back south through lush quiet landscapes—delivering rich wildlife sightings alongside lower shoulder-season lodge rates.',
    recommendedSafariSlug: '10-days-kenya-complete-safari-package',
  },
];

export const GORILLA_TREKKING_SECTORS: GorillaSectorInfo[] = [
  {
    name: 'Rushaga Sector (Bwindi South)',
    country: 'Uganda',
    trekDuration: '2 – 5 hours round trip',
    character:
      'Home to the highest concentration of habituated gorilla families in Bwindi plus optional 4-hour gorilla habituation experiences.',
    minimumAge: '15 years',
  },
  {
    name: 'Nkuringo Sector (Bwindi Southwest)',
    country: 'Uganda',
    trekDuration: '3 – 6 hours round trip',
    character:
      'Steeper high-altitude trails rewarded by sweeping views toward the Virunga volcanoes and Lake Mutanda.',
    minimumAge: '15 years',
  },
  {
    name: 'Kibale Forest (Chimpanzee Tracking)',
    country: 'Uganda',
    trekDuration: '2 – 4 hours round trip',
    character:
      'Frequently paired with Bwindi—easy-to-moderate rainforest paths tracking energetic wild chimpanzees.',
    minimumAge: '12 years',
  },
];

export const GORILLA_PACKING_ESSENTIALS = [
  'Broken-in waterproof hiking boots with strong ankle support and grip',
  'Long breathable trousers and long-sleeved shirt (to guard against nettles)',
  'Lightweight rain jacket—mist and passing showers occur year-round',
  'Gardening-style grip gloves for steep, damp forest undergrowth',
  'Refillable water bottle (at least 1.5–2 L), high-energy snacks & insect repellent',
  'Neutral-toned daypack plus optional hired local porter to support the community',
];

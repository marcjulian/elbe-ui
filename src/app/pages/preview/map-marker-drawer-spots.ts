import { images } from '../components/gallery/images';

export type MapSpotImage = (typeof images)[number];

export interface MapSpot {
  id: string;
  name: string;
  category: string;
  neighborhood: string;
  icon: string;
  rating: string;
  reviews: number;
  hours: string;
  coordinates: [number, number];
  summary: string;
  description: string[];
  facts: { label: string; value: string }[];
  tags: string[];
  images: MapSpotImage[];
}

export const MAP_SPOTS: MapSpot[] = [
  {
    id: 'elbe-beach',
    name: 'Elbe Beach',
    category: 'Beach',
    neighborhood: 'Övelgönne',
    icon: 'lucideWaves',
    rating: '4.8',
    reviews: 1240,
    hours: 'Open 24 hours',
    coordinates: [9.884, 53.545],
    summary: 'Wide sandy river beach facing the container terminal and passing ships.',
    description: [
      'A wide sandy beach on the north bank of the Elbe, a short walk from the Neumühlen ferry pier. The water is calm in the morning and the view across the harbour cranes never gets old.',
      'Arrive before noon on sunny weekends to find a quiet stretch of sand, or stay for sunset behind the river traffic. A kiosk and public restrooms are located by the ferry house.',
    ],
    facts: [
      { label: 'Best time', value: 'Morning & sunset' },
      { label: 'Entry', value: 'Free' },
      { label: 'Transit', value: 'Ferry 62 · Övelgönne' },
      { label: 'Facilities', value: 'Kiosk & restrooms' },
    ],
    tags: ['Waterfront', 'Dog friendly', 'Sunset view'],
    images: [images[0], images[2], images[1]],
  },
  {
    id: 'altonaer-balkon',
    name: 'Altonaer Balkon',
    category: 'Viewpoint',
    neighborhood: 'Altona-Altstadt',
    icon: 'lucideCompass',
    rating: '4.7',
    reviews: 890,
    hours: 'Open 24 hours',
    coordinates: [9.932, 53.545],
    summary: 'Elevated park terrace overlooking the Köhlbrand Bridge and Elbe harbour.',
    description: [
      'Perched roughly 27 meters above the river, this leafy terrace offers one of the clearest panoramas over the western harbour basins and the Köhlbrand Bridge.',
      'Wide lawns and shaded benches make it a favourite lunch and evening stop, with a steep stairway connecting straight down to the Fish Market promenade.',
    ],
    facts: [
      { label: 'Elevation', value: '27 m above Elbe' },
      { label: 'Entry', value: 'Free' },
      { label: 'Transit', value: 'S-Bahn · Altona' },
      { label: 'Access', value: 'Step-free paths' },
    ],
    tags: ['Panorama', 'Picnic', 'Harbour view'],
    images: [images[2], images[0], images[1]],
  },
  {
    id: 'landungsbruecken',
    name: 'Landungsbrücken',
    category: 'Harbor',
    neighborhood: 'St. Pauli',
    icon: 'lucideAnchor',
    rating: '4.6',
    reviews: 3420,
    hours: '06:00 – 23:00',
    coordinates: [9.969, 53.546],
    summary: 'Historic floating piers and departure hub for harbour ferries and river tours.',
    description: [
      'Built in 1907, the floating landing stages stretch 700 meters along the Elbe and serve as the starting point for public harbour ferries and sightseeing launches.',
      'Just behind the copper-domed terminal sits the entrance to the Old Elbe Tunnel, letting walkers and cyclists cross beneath the river to Steinwerder.',
    ],
    facts: [
      { label: 'Built', value: '1907' },
      { label: 'Entry', value: 'Free promenade' },
      { label: 'Transit', value: 'U3 / S1 / S3' },
      { label: 'Highlight', value: 'Old Elbe Tunnel' },
    ],
    tags: ['Ferries', 'Historic', 'Food stalls'],
    images: [images[1], images[2], images[0]],
  },
  {
    id: 'elbphilharmonie',
    name: 'Elbphilharmonie',
    category: 'Landmark',
    neighborhood: 'HafenCity',
    icon: 'lucideLandmark',
    rating: '4.9',
    reviews: 5180,
    hours: '10:00 – 24:00',
    coordinates: [9.984, 53.541],
    summary: 'Iconic glass concert hall atop a brick warehouse with a 360-degree viewing plaza.',
    description: [
      'Rising above the western tip of HafenCity, the wave-shaped glass facade crowns a 1960s cocoa warehouse. Ride the 82-meter curved escalator up to the public Plaza.',
      'The outdoor gallery wraps all the way around the building at 37 meters, giving unobstructed views of the Speicherstadt canals, the harbour, and the city skyline.',
    ],
    facts: [
      { label: 'Plaza height', value: '37 m' },
      { label: 'Plaza entry', value: 'Free ticket' },
      { label: 'Transit', value: 'U3 · Baumwall' },
      { label: 'Architects', value: 'Herzog & de Meuron' },
    ],
    tags: ['Architecture', 'Concert hall', '360° Plaza'],
    images: [images[2], images[1], images[0]],
  },
  {
    id: 'planten-un-blomen',
    name: 'Planten un Blomen',
    category: 'Park',
    neighborhood: 'Neustadt',
    icon: 'lucideTrees',
    rating: '4.8',
    reviews: 2760,
    hours: '07:00 – 23:00',
    coordinates: [9.982, 53.561],
    summary: 'Botanical gardens, Japanese tea house, and summer evening water-light concerts.',
    description: [
      'Stretching across 47 hectares in central Hamburg, Planten un Blomen links terraced rose gardens, tropical glasshouses, and the largest Japanese garden in Europe.',
      'From May through September, the Parksee lake hosts nightly choreographed fountain and light concerts at 22:00 with free seating along the grassy amphitheatre.',
    ],
    facts: [
      { label: 'Area', value: '47 hectares' },
      { label: 'Entry', value: 'Free' },
      { label: 'Transit', value: 'U1 · Stephansplatz' },
      { label: 'Seasonal', value: 'Water-light show' },
    ],
    tags: ['Botanical', 'Japanese garden', 'Family friendly'],
    images: [images[0], images[1], images[2]],
  },
];

export type WatchColors = {
  case: string;
  strap: string;
  accent: string;
  circle: string;
  backdrop: string;
};

export type Product = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  side: 'left' | 'right';
  collection: string;
  material: string;
  colors: WatchColors;
  specs: { label: string; value: string }[];
};

export const products: Product[] = [
  {
    id: 'super-luxury',
    name: 'Super Luxury',
    tagline: 'The signature',
    description:
      'Milled from aerospace-grade titanium and capped with domed sapphire, this is the purest expression of the ADHAVAN line — restrained, luminous and built to disappear into a lifetime of wear.',
    price: 599,
    side: 'left',
    collection: '01 / Signature',
    material: 'Grade 5 titanium',
    colors: {
      case: '#1a1a1a',
      strap: '#0e0e0e',
      accent: '#ff6b6b',
      circle: '#ffb3b3',
      backdrop: '#8b6f5c',
    },
    specs: [
      { label: 'Case', value: '41 mm titanium' },
      { label: 'Crystal', value: 'Domed sapphire' },
      { label: 'Resistance', value: '10 ATM' },
    ],
  },
  {
    id: 'sport-active',
    name: 'Sport Active',
    tagline: 'Built for motion',
    description:
      'A featherweight aluminium chassis with a breathable fluoroelastomer band, tuned for motion, altitude and everything that comes after.',
    price: 399,
    side: 'right',
    collection: '02 / Active',
    material: 'Aerospace aluminium',
    colors: {
      case: '#2a2a2a',
      strap: '#d4844a',
      accent: '#e67e22',
      circle: '#e8a87c',
      backdrop: '#c4956a',
    },
    specs: [
      { label: 'Case', value: '44 mm aluminium' },
      { label: 'Band', value: 'Fluoroelastomer' },
      { label: 'Resistance', value: '20 ATM' },
    ],
  },
  {
    id: 'classic-elegance',
    name: 'Classic Elegance',
    tagline: 'A quieter kind of luxury',
    description:
      'Polished steel, an uncluttered dial and a quiet blue glow. Traditional watchmaking discipline, translated into a modern smartwatch.',
    price: 449,
    side: 'left',
    collection: '03 / Heritage',
    material: 'Polished stainless steel',
    colors: {
      case: '#c8c8c8',
      strap: '#a0a0a0',
      accent: '#5dade2',
      circle: '#8bbfe0',
      backdrop: '#4a6a8a',
    },
    specs: [
      { label: 'Case', value: '40 mm steel' },
      { label: 'Dial', value: 'Roman applied' },
      { label: 'Resistance', value: '5 ATM' },
    ],
  },
  {
    id: 'tactical-stealth',
    name: 'Tactical Stealth',
    tagline: 'Mission ready',
    description:
      'A matte DLC coating, hardened sapphire and a field-ready HUD. Designed for low light, long missions and zero distractions.',
    price: 499,
    side: 'right',
    collection: '04 / Field',
    material: 'DLC-coated titanium',
    colors: {
      case: '#2c3e50',
      strap: '#1a5c32',
      accent: '#2ecc71',
      circle: '#7dcea0',
      backdrop: '#3d6b4f',
    },
    specs: [
      { label: 'Case', value: '45 mm DLC' },
      { label: 'Crystal', value: 'Flat sapphire' },
      { label: 'Resistance', value: '15 ATM' },
    ],
  },
  {
    id: 'midnight-noir',
    name: 'Midnight Noir',
    tagline: 'Nothing left to prove',
    description:
      'Black ceramic, an almost invisible silhouette and a single violet pulse. Minimalism carried to its most dramatic conclusion.',
    price: 699,
    side: 'left',
    collection: '05 / Noir',
    material: 'Black ceramic',
    colors: {
      case: '#0d0d0d',
      strap: '#151515',
      accent: '#a855f7',
      circle: '#c084fc',
      backdrop: '#5a3d7a',
    },
    specs: [
      { label: 'Case', value: '42 mm ceramic' },
      { label: 'Dial', value: 'Pure black' },
      { label: 'Resistance', value: '10 ATM' },
    ],
  },
];

export const brand = {
  name: 'ADHAVAN',
  owner: 'Adhavan T S B',
  github: 'https://github.com/ADHAVANTSB',
  email: 'adhavan955@gmail.com',
  repo: 'https://github.com/ADHAVANTSB/AD-WatchCarosal-ECom',
};

export type InfoTopic = 'Collections' | 'Materials' | 'Technology' | 'Heritage' | 'Support';

export const infoTopics: Record<
  InfoTopic,
  { label: string; title: string; copy: string[]; target?: number }
> = {
  Collections: {
    label: 'The collection',
    title: 'Five expressions of one idea.',
    copy: [
      'Every ADHAVAN watch starts from the same circle. What changes is the material, the light and the way it meets the wrist.',
      'Scroll through the gallery, or open the drawer again to move directly to a piece. Each watch is a complete visual world rather than a colourway.',
    ],
    target: 0,
  },
  Materials: {
    label: 'Materials',
    title: 'Chosen for how they age.',
    copy: [
      'Grade 5 titanium for its impossible lightness. Ceramic for its glass-like depth. DLC for the long field. Each case is finished to catch light slowly, not loudly.',
      'The straps are rendered as part of the same object — no seams, no shortcuts. In this gallery, environment lighting is generated live in the browser.',
    ],
    target: 2,
  },
  Technology: {
    label: 'Technology',
    title: 'A dial that behaves like the real thing.',
    copy: [
      'The watch is built in code, not a photograph. A live WebGL scene drives its geometry and its screen, while the scroll timeline conducts the colour and camera choreography.',
      'Faces are redrawn on a canvas every frame. The page works without a backend, a database or a product API.',
    ],
    target: 3,
  },
  Heritage: {
    label: 'Heritage',
    title: 'A contemporary studio.',
    copy: [
      'ADHAVAN is the design practice of Adhavan T S B. This gallery is an independent study in motion, material and restraint.',
      'The collection is fictional; the craft of the interface is not. Every interaction here is built by hand and available on GitHub.',
    ],
    target: 4,
  },
  Support: {
    label: 'Support',
    title: 'A direct line.',
    copy: [
      'For questions about this project, the build or its implementation, write directly to Adhavan. This is a design showcase and does not process payments or ship hardware.',
      'Source code and the deployment workflow are public on GitHub.',
    ],
  },
};

const FLEET_CURRENCY = 'CHF';

const FLEET_VEHICLES = [
  {
    id: 'e-class-exclusive',
    name: 'Mercedes-Benz E-class Exclusive, 2026',
    hourly: 140,
    daily: 1120,
    passengers: 3,
    bags: 2,
    features: ['Premium leather interior', 'Climate control', 'Bottled water'],
    image: 'assets/images/fleet-e-class-exclusive.webp',
    imageAlt: 'Mercedes-Benz E-class Exclusive'
  },
  {
    id: 'eqv',
    name: 'Mercedes-Benz EQV, 2026 (City Tours only)',
    hourly: 95,
    daily: 760,
    passengers: 7,
    bags: 7,
    features: ['Zero-emission electric drive', 'Spacious cabin', 'Ideal for city tours'],
    image: 'assets/images/fleet-eqv.webp',
    imageAlt: 'Mercedes-Benz EQV'
  },
  {
    id: 'v-class-standard',
    name: 'Mercedes-Benz V-class Standard, 2026',
    hourly: 125,
    daily: 1000,
    passengers: 7,
    bags: 7,
    features: ['Spacious cabin', 'Individual seating', 'Panoramic roof'],
    image: 'assets/images/fleet-v-class-standard.webp',
    imageAlt: 'Mercedes-Benz V-class Standard'
  },
  {
    id: 'c-class',
    name: 'Mercedes-Benz C-class, 2026',
    hourly: 125,
    daily: 1000,
    passengers: 3,
    bags: 2,
    features: ['Executive comfort', 'Climate control', 'USB charging'],
    image: 'assets/images/fleet-c-class.webp',
    imageAlt: 'Mercedes-Benz C-class'
  },
  {
    id: 'vito-long',
    name: 'Mercedes-Benz Vito-class Long',
    hourly: 160,
    daily: 1280,
    passengers: 8,
    bags: 8,
    features: ['Extended wheelbase', 'Group transfers', 'Comfortable seating'],
    image: 'assets/images/fleet-vito-long.webp',
    imageAlt: 'Mercedes-Benz Vito-class Long'
  },
  {
    id: 'v-class-long-exclusive',
    name: 'Mercedes-Benz V-class Long Exclusive, 2026',
    hourly: 175,
    daily: 1400,
    passengers: 6,
    bags: 6,
    features: ['Long wheelbase', 'Premium interior', 'Entertainment system'],
    image: 'assets/images/fleet-v-class-long-exclusive.webp',
    imageAlt: 'Mercedes-Benz V-class Long Exclusive'
  },
  {
    id: 'bmw-760e',
    name: 'BMW-760e, 2026',
    hourly: 190,
    daily: 1520,
    passengers: 3,
    bags: 3,
    features: ['Executive lounge seating', 'Premium sound system', 'Massage seats'],
    image: 'assets/images/fleet-bmw-760e.webp',
    imageAlt: 'BMW-760e'
  },
  {
    id: 'range-rover-autobiography',
    name: 'Range Rover Long Autobiography',
    hourly: 190,
    daily: 1520,
    passengers: 4,
    bags: 4,
    features: ['All-terrain capability', 'Luxury rear cabin', 'Panoramic roof'],
    image: 'assets/images/fleet-range-rover.webp',
    imageAlt: 'Range Rover Long Autobiography'
  },
  {
    id: 'sprinter-vip',
    name: 'Mercedes-Benz Sprinter VIP',
    hourly: 190,
    daily: 1520,
    passengers: 12,
    bags: 12,
    features: ['VIP lounge layout', 'Group travel', 'On-board amenities'],
    image: 'assets/images/fleet-sprinter-vip.webp',
    imageAlt: 'Mercedes-Benz Sprinter VIP'
  },
  {
    id: 's-class-400',
    name: 'Mercedes-Benz S-class 400, 2026',
    hourly: 190,
    daily: 1520,
    passengers: 3,
    bags: 3,
    features: ['Executive rear seating', 'Wi-Fi & charging ports', 'Privacy partition'],
    image: 'assets/images/fleet-s-class-400.webp',
    imageAlt: 'Mercedes-Benz S-class 400'
  },
  {
    id: 'v-class-maybach',
    name: 'Mercedes-Benz V-class Extra Long Maybach Edition, 2026',
    hourly: 210,
    daily: 1680,
    passengers: 6,
    bags: 6,
    features: ['Maybach refinement', 'Extra-long wheelbase', 'Rear executive seats'],
    image: 'assets/images/fleet-v-class-maybach.webp',
    imageAlt: 'Mercedes-Benz V-class Maybach Edition'
  },
  {
    id: 's-class-580',
    name: 'Mercedes-Benz S-class 580 Long Chauffeur Edition, 2026',
    hourly: 210,
    daily: 1680,
    passengers: 3,
    bags: 3,
    features: ['Chauffeur edition', 'Extended rear legroom', 'Ambient lighting'],
    image: 'assets/images/fleet-s-class-580.webp',
    imageAlt: 'Mercedes-Benz S-class 580 Long Chauffeur Edition'
  },
  {
    id: 'g-class-63',
    name: 'Mercedes-Benz G-class 63 AMG',
    hourly: 260,
    daily: 2080,
    passengers: 4,
    bags: 4,
    features: ['AMG performance', 'Iconic design', 'Premium leather'],
    image: 'assets/images/fleet-g-class-63.webp',
    imageAlt: 'Mercedes-Benz G-class 63 AMG'
  },
  {
    id: 'gls-maybach',
    name: 'Mercedes GLS Maybach',
    hourly: 370,
    daily: 2960,
    passengers: 4,
    bags: 4,
    features: ['Maybach luxury', 'Rear captain seats', 'Premium sound'],
    image: 'assets/images/fleet-gls-maybach.webp',
    imageAlt: 'Mercedes GLS Maybach'
  },
  {
    id: 'maybach-first-class',
    name: 'Mercedes-Benz Maybach First class',
    hourly: 450,
    daily: 3600,
    passengers: 3,
    bags: 3,
    features: ['First-class rear suite', 'Chauffeur partition', 'Ultimate comfort'],
    image: 'assets/images/fleet-maybach-first-class.webp',
    imageAlt: 'Mercedes-Benz Maybach First class'
  },
  {
    id: 'bentley-flying-spur',
    name: 'Bentley Flying Spur',
    hourly: 470,
    daily: 3760,
    passengers: 3,
    bags: 3,
    features: ['Handcrafted interior', 'Effortless performance', 'Rear luxury lounge'],
    image: 'assets/images/fleet-bentley-flying-spur.webp',
    imageAlt: 'Bentley Flying Spur'
  },
  {
    id: 'rolls-royce-ghost',
    name: 'Rolls-Royce Ghost',
    hourly: 490,
    daily: 3920,
    passengers: 3,
    bags: 3,
    features: ['Bespoke luxury', 'Whisper-quiet ride', 'Starlight headliner'],
    image: 'assets/images/fleet-rolls-royce-ghost.webp',
    imageAlt: 'Rolls-Royce Ghost'
  }
];

function getVehicleLabel(id) {
  const vehicle = FLEET_VEHICLES.find(item => item.id === id);
  return vehicle ? vehicle.name : id;
}

function formatFleetRate(amount) {
  return `${amount} ${FLEET_CURRENCY}`;
}

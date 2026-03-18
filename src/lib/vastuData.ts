export type VastuZone = {
  id: string;
  name: string;
  direction: string;
  effect: 'Positive' | 'Negative' | 'Mixed' | 'Sensitive';
  description: string;
  dos: string[];
  donts: string[];
  remedies: string[];
  color: string;
};

export const vastuZones32: VastuZone[] = [
  // NORTH (N1 - N8)
  { id: 'N1', name: 'Roga', direction: 'North', effect: 'Negative', description: 'Causes diseases, murders, and bad behavior.', dos: ['Heavy storage', 'Solid walls', 'Closed space'], donts: ['Main entrance', 'Bedroom', 'Living room'], remedies: ['Block the entrance with a red color strip', 'Place a lead metal strip'], color: 'fill-blue-900' },
  { id: 'N2', name: 'Naga', direction: 'North', effect: 'Negative', description: 'Leads to enemies, jealousy, and continuous problems.', dos: ['Heavy storage', 'Solid walls', 'Closed space'], donts: ['Main entrance', 'Bedroom', 'Living room'], remedies: ['Use a yellow color strip on the threshold', 'Place a brass pyramid'], color: 'fill-blue-800' },
  { id: 'N3', name: 'Mukhya', direction: 'North', effect: 'Positive', description: 'Brings wealth, success, and male offspring.', dos: ['Main entrance', 'Living area', 'Open windows', 'Light furniture'], donts: ['Toilets', 'Dustbins', 'Clutter', 'Heavy storage'], remedies: ['Keep the area clean and well-lit', 'No remedy needed if used as entrance'], color: 'fill-blue-500' },
  { id: 'N4', name: 'Bhallat', direction: 'North', effect: 'Positive', description: 'Abundance of inherited wealth and prosperity.', dos: ['Main entrance', 'Living area', 'Open windows', 'Light furniture'], donts: ['Toilets', 'Dustbins', 'Clutter', 'Heavy storage'], remedies: ['Enhance with blue colors', 'Keep a water fountain nearby'], color: 'fill-blue-400' },
  { id: 'N5', name: 'Soma', direction: 'North', effect: 'Positive', description: 'Brings spiritual growth, peace, and wealth.', dos: ['Main entrance', 'Living area', 'Open windows', 'Light furniture'], donts: ['Toilets', 'Dustbins', 'Clutter', 'Heavy storage'], remedies: ['Ideal for meditation', 'Place a silver Kalash'], color: 'fill-blue-300' },
  { id: 'N6', name: 'Bhujag', direction: 'North', effect: 'Negative', description: 'Causes arguments, opposition, and legal issues.', dos: ['Heavy storage', 'Solid walls', 'Closed space'], donts: ['Main entrance', 'Bedroom', 'Living room'], remedies: ['Block with an aluminum strip', 'Avoid blue colors here'], color: 'fill-blue-700' },
  { id: 'N7', name: 'Aditi', direction: 'North', effect: 'Negative', description: 'Rebellious behavior in girls, live-in relationships.', dos: ['Heavy storage', 'Solid walls', 'Closed space'], donts: ['Main entrance', 'Bedroom', 'Living room'], remedies: ['Use a green tape on the floor', 'Place a copper swastika'], color: 'fill-blue-800' },
  { id: 'N8', name: 'Diti', direction: 'North', effect: 'Negative', description: 'Accidents, fires, and loss of savings.', dos: ['Heavy storage', 'Solid walls', 'Closed space'], donts: ['Main entrance', 'Bedroom', 'Living room'], remedies: ['Block entrance with a red strip', 'Keep the area heavy'], color: 'fill-blue-900' },

  // EAST (E1 - E8)
  { id: 'E1', name: 'Shikhi', direction: 'East', effect: 'Negative', description: 'Losses from fire, accidents, and unexpected expenses.', dos: ['Heavy storage', 'Solid walls', 'Closed space'], donts: ['Main entrance', 'Bedroom', 'Living room'], remedies: ['Block with a red strip', 'Place a red pyramid'], color: 'fill-emerald-900' },
  { id: 'E2', name: 'Parjanya', direction: 'East', effect: 'Mixed', description: 'Birth of girls, high expenditure, but good for women.', dos: ['Use with caution', 'Specific activities only', 'Guest room'], donts: ['Main entrance without consultation', 'Master bedroom'], remedies: ['Use a green strip if negative effects are seen'], color: 'fill-emerald-700' },
  { id: 'E3', name: 'Jayant', direction: 'East', effect: 'Positive', description: 'Brings success, wealth, and victory in endeavors.', dos: ['Main entrance', 'Living area', 'Open windows', 'Light furniture'], donts: ['Toilets', 'Dustbins', 'Clutter', 'Heavy storage'], remedies: ['Keep the area open and bright', 'Use green plants'], color: 'fill-emerald-400' },
  { id: 'E4', name: 'Mahendra', direction: 'East', effect: 'Positive', description: 'Excellent for political connections and administration.', dos: ['Main entrance', 'Living area', 'Open windows', 'Light furniture'], donts: ['Toilets', 'Dustbins', 'Clutter', 'Heavy storage'], remedies: ['Enhance with a rising sun picture', 'Keep well-lit'], color: 'fill-emerald-500' },
  { id: 'E5', name: 'Surya', direction: 'East', effect: 'Negative', description: 'Aggression, short temper, and ego clashes.', dos: ['Heavy storage', 'Solid walls', 'Closed space'], donts: ['Main entrance', 'Bedroom', 'Living room'], remedies: ['Block with a stainless steel strip', 'Avoid red colors'], color: 'fill-emerald-700' },
  { id: 'E6', name: 'Satya', direction: 'East', effect: 'Negative', description: 'Failure to keep commitments, loss of reputation.', dos: ['Heavy storage', 'Solid walls', 'Closed space'], donts: ['Main entrance', 'Bedroom', 'Living room'], remedies: ['Use a yellow strip on the threshold', 'Place a brass swastika'], color: 'fill-emerald-800' },
  { id: 'E7', name: 'Bhrisha', direction: 'East', effect: 'Negative', description: 'Cruelty, ruthlessness, and relationship issues.', dos: ['Heavy storage', 'Solid walls', 'Closed space'], donts: ['Main entrance', 'Bedroom', 'Living room'], remedies: ['Block with a red strip', 'Keep the area heavy'], color: 'fill-emerald-900' },
  { id: 'E8', name: 'Akasha', direction: 'East', effect: 'Negative', description: 'Theft, sudden losses, and lack of peace.', dos: ['Heavy storage', 'Solid walls', 'Closed space'], donts: ['Main entrance', 'Bedroom', 'Living room'], remedies: ['Block with a yellow strip', 'Place a lead pyramid'], color: 'fill-emerald-950' },

  // SOUTH (S1 - S8)
  { id: 'S1', name: 'Anila', direction: 'South', effect: 'Negative', description: 'Negative impact on children, lack of peace.', dos: ['Heavy storage', 'Solid walls', 'Closed space'], donts: ['Main entrance', 'Bedroom', 'Living room'], remedies: ['Block with a red strip', 'Place a copper pyramid'], color: 'fill-rose-900' },
  { id: 'S2', name: 'Pusha', direction: 'South', effect: 'Mixed', description: 'Good for MNC workers, brings wealth but also stress.', dos: ['Use with caution', 'Specific activities only', 'Guest room'], donts: ['Main entrance without consultation', 'Master bedroom'], remedies: ['Use a yellow strip to balance energy'], color: 'fill-rose-700' },
  { id: 'S3', name: 'Vitatha', direction: 'South', effect: 'Positive', description: 'Immense wealth, but often through unfair means.', dos: ['Main entrance', 'Living area', 'Open windows', 'Light furniture'], donts: ['Toilets', 'Dustbins', 'Clutter', 'Heavy storage'], remedies: ['Keep the area clean', 'Use red or orange colors'], color: 'fill-rose-500' },
  { id: 'S4', name: 'Brihatkshat', direction: 'South', effect: 'Positive', description: 'Birth of sons, wealth, and prosperity.', dos: ['Main entrance', 'Living area', 'Open windows', 'Light furniture'], donts: ['Toilets', 'Dustbins', 'Clutter', 'Heavy storage'], remedies: ['Enhance with bright lighting', 'Keep the area elevated'], color: 'fill-rose-400' },
  { id: 'S5', name: 'Yama', direction: 'South', effect: 'Negative', description: 'Debt, death-like situations, and severe diseases.', dos: ['Heavy storage', 'Solid walls', 'Closed space'], donts: ['Main entrance', 'Bedroom', 'Living room'], remedies: ['Block with a brass strip', 'Avoid red colors'], color: 'fill-rose-800' },
  { id: 'S6', name: 'Gandharva', direction: 'South', effect: 'Negative', description: 'Ingratitude, humiliation, and financial loss.', dos: ['Heavy storage', 'Solid walls', 'Closed space'], donts: ['Main entrance', 'Bedroom', 'Living room'], remedies: ['Block with a yellow strip', 'Place a lead swastika'], color: 'fill-rose-900' },
  { id: 'S7', name: 'Bhringraj', direction: 'South', effect: 'Negative', description: 'Wastage of efforts, zero savings, and depression.', dos: ['Heavy storage', 'Solid walls', 'Closed space'], donts: ['Main entrance', 'Bedroom', 'Living room'], remedies: ['Block with a stainless steel strip', 'Keep the area heavy'], color: 'fill-rose-950' },
  { id: 'S8', name: 'Mriga', direction: 'South', effect: 'Negative', description: 'Loss of strength, weakness, and lack of courage.', dos: ['Heavy storage', 'Solid walls', 'Closed space'], donts: ['Main entrance', 'Bedroom', 'Living room'], remedies: ['Block with a red strip', 'Place a copper pyramid'], color: 'fill-rose-900' },

  // WEST (W1 - W8)
  { id: 'W1', name: 'Pitra', direction: 'West', effect: 'Negative', description: 'Poverty, short lifespan, and continuous struggles.', dos: ['Heavy storage', 'Solid walls', 'Closed space'], donts: ['Main entrance', 'Bedroom', 'Living room'], remedies: ['Block with a yellow strip', 'Place a brass pyramid'], color: 'fill-indigo-900' },
  { id: 'W2', name: 'Dauvarik', direction: 'West', effect: 'Negative', description: 'Instability in relationships and career.', dos: ['Heavy storage', 'Solid walls', 'Closed space'], donts: ['Main entrance', 'Bedroom', 'Living room'], remedies: ['Block with a white strip', 'Place an iron swastika'], color: 'fill-indigo-800' },
  { id: 'W3', name: 'Sugriva', direction: 'West', effect: 'Positive', description: 'Incredible wealth, growth, and prosperity.', dos: ['Main entrance', 'Living area', 'Open windows', 'Light furniture'], donts: ['Toilets', 'Dustbins', 'Clutter', 'Heavy storage'], remedies: ['Keep the area clean', 'Use white or yellow colors'], color: 'fill-indigo-400' },
  { id: 'W4', name: 'Pushpdant', direction: 'West', effect: 'Positive', description: 'Financial gain, success, and fulfillment of desires.', dos: ['Main entrance', 'Living area', 'Open windows', 'Light furniture'], donts: ['Toilets', 'Dustbins', 'Clutter', 'Heavy storage'], remedies: ['Enhance with bright lighting', 'Place a silver pyramid'], color: 'fill-indigo-500' },
  { id: 'W5', name: 'Varun', direction: 'West', effect: 'Mixed', description: 'Perfectionism leading to mixed results, over-analyzing.', dos: ['Use with caution', 'Specific activities only', 'Guest room'], donts: ['Main entrance without consultation', 'Master bedroom'], remedies: ['Balance with a green strip if causing stress'], color: 'fill-indigo-600' },
  { id: 'W6', name: 'Asur', direction: 'West', effect: 'Negative', description: 'Depression, daily fatigue, and lack of motivation.', dos: ['Heavy storage', 'Solid walls', 'Closed space'], donts: ['Main entrance', 'Bedroom', 'Living room'], remedies: ['Block with an aluminum strip', 'Avoid blue colors'], color: 'fill-indigo-800' },
  { id: 'W7', name: 'Shosha', direction: 'West', effect: 'Negative', description: 'Drug addiction, physical weakness, and delays.', dos: ['Heavy storage', 'Solid walls', 'Closed space'], donts: ['Main entrance', 'Bedroom', 'Living room'], remedies: ['Block with a red strip', 'Place a copper swastika'], color: 'fill-indigo-900' },
  { id: 'W8', name: 'Papayakshma', direction: 'West', effect: 'Negative', description: 'Diseases, legal issues, and continuous losses.', dos: ['Heavy storage', 'Solid walls', 'Closed space'], donts: ['Main entrance', 'Bedroom', 'Living room'], remedies: ['Block with a yellow strip', 'Keep the area heavy'], color: 'fill-indigo-950' },

  // CENTER
  { 
    id: 'CENTER', 
    name: 'Brahmasthan', 
    direction: 'Center', 
    effect: 'Positive', 
    description: 'The cosmic center of the house. Distributes energy to all other zones.', 
    dos: ['Keep completely open', 'Courtyard (Tulsi plant)', 'Skylight', 'Clean and well-lit'], 
    donts: ['Pillars', 'Walls', 'Toilets', 'Kitchen', 'Heavy furniture', 'Underground water tank'], 
    remedies: ['Clear all clutter', 'Install a crystal lotus', 'Play soothing mantras'], 
    color: 'fill-amber-500' 
  }
];

export const vastuZones16: VastuZone[] = [
  { id: 'N', name: 'North', direction: 'North', effect: 'Positive', description: 'Zone of Money and Opportunities.', dos: ['Living room', 'Entrance', 'Mirrors', 'Water elements'], donts: ['Kitchen', 'Toilet', 'Red colors', 'Clutter'], remedies: ['Place a money plant', 'Use blue colors', 'Keep a water fountain'], color: 'fill-blue-500' },
  { id: 'NNE', name: 'North-North-East', direction: 'North', effect: 'Positive', description: 'Zone of Health and Immunity.', dos: ['Medicines', 'Meditation', 'Lounge'], donts: ['Toilet', 'Kitchen', 'Store room'], remedies: ['Keep Dhanvantari picture', 'Use light blue colors'], color: 'fill-blue-400' },
  { id: 'NE', name: 'North-East', direction: 'North-East', effect: 'Positive', description: 'Zone of Clarity and Mind.', dos: ['Puja room', 'Meditation', 'Underground water'], donts: ['Toilet', 'Kitchen', 'Heavy storage', 'Overhead tank'], remedies: ['Keep it clean and empty', 'Place a Kalash'], color: 'fill-blue-300' },
  { id: 'ENE', name: 'East-North-East', direction: 'East', effect: 'Positive', description: 'Zone of Fun and Recreation.', dos: ['Family lounge', 'Entertainment', 'Plants'], donts: ['Toilet', 'Heavy storage'], remedies: ['Use green colors', 'Keep indoor plants'], color: 'fill-emerald-400' },
  { id: 'E', name: 'East', direction: 'East', effect: 'Positive', description: 'Zone of Social Associations.', dos: ['Living room', 'Main entrance', 'Plants'], donts: ['Toilet', 'Kitchen', 'Store'], remedies: ['Place a rising sun picture', 'Use green colors'], color: 'fill-emerald-500' },
  { id: 'ESE', name: 'East-South-East', direction: 'East', effect: 'Negative', description: 'Zone of Anxiety and Churning.', dos: ['Washing machine', 'Mixer grinder'], donts: ['Bedroom', 'Study room', 'Living room'], remedies: ['Keep churning items here', 'Avoid spending much time'], color: 'fill-emerald-700' },
  { id: 'SE', name: 'South-East', direction: 'South-East', effect: 'Positive', description: 'Zone of Cash and Liquidity.', dos: ['Kitchen', 'Electrical appliances', 'Heaters'], donts: ['Water elements', 'Toilet', 'Underground tank'], remedies: ['Use red/orange colors', 'Keep a red bulb on'], color: 'fill-rose-500' },
  { id: 'SSE', name: 'South-South-East', direction: 'South', effect: 'Positive', description: 'Zone of Power and Confidence.', dos: ['Kitchen', 'Gym', 'Inverter'], donts: ['Toilet', 'Water elements'], remedies: ['Use red colors', 'Light a red bulb'], color: 'fill-rose-600' },
  { id: 'S', name: 'South', direction: 'South', effect: 'Positive', description: 'Zone of Fame and Relaxation.', dos: ['Master bedroom', 'Heavy storage'], donts: ['Main entrance', 'Underground water', 'Toilet'], remedies: ['Use red/orange colors', 'Keep heavy furniture'], color: 'fill-rose-700' },
  { id: 'SSW', name: 'South-South-West', direction: 'South', effect: 'Negative', description: 'Zone of Disposal and Waste.', dos: ['Toilet', 'Dustbin', 'Scrap storage'], donts: ['Bedroom', 'Kitchen', 'Puja room', 'Entrance'], remedies: ['Keep dustbins here', 'Use yellow colors'], color: 'fill-amber-700' },
  { id: 'SW', name: 'South-West', direction: 'South-West', effect: 'Positive', description: 'Zone of Relationships and Skills.', dos: ['Master bedroom', 'Heavy storage', 'Wardrobes'], donts: ['Toilet', 'Kitchen', 'Underground water', 'Entrance'], remedies: ['Place family photos', 'Use yellow/golden colors'], color: 'fill-amber-500' },
  { id: 'WSW', name: 'West-South-West', direction: 'West', effect: 'Positive', description: 'Zone of Education and Savings.', dos: ['Study table', 'Safe/Locker', 'Children bedroom'], donts: ['Toilet', 'Kitchen', 'Dustbin'], remedies: ['Keep books here', 'Use white/yellow colors'], color: 'fill-indigo-400' },
  { id: 'W', name: 'West', direction: 'West', effect: 'Positive', description: 'Zone of Gains and Profits.', dos: ['Dining room', 'Bedroom', 'Safe'], donts: ['Toilet', 'Kitchen', 'Underground water'], remedies: ['Use white/grey colors', 'Place a camel statue'], color: 'fill-indigo-500' },
  { id: 'WNW', name: 'West-North-West', direction: 'West', effect: 'Negative', description: 'Zone of Depression and Detox.', dos: ['Toilet', 'Washing machine', 'Dustbin'], donts: ['Bedroom', 'Study room', 'Puja room'], remedies: ['Keep it clean', 'Use white colors'], color: 'fill-indigo-700' },
  { id: 'NW', name: 'North-West', direction: 'North-West', effect: 'Positive', description: 'Zone of Support and Banking.', dos: ['Guest room', 'Finished goods storage', 'Parking'], donts: ['Toilet', 'Kitchen', 'Underground water'], remedies: ['Use white colors', 'Place a picture of supporters'], color: 'fill-indigo-400' },
  { id: 'NNW', name: 'North-North-West', direction: 'North', effect: 'Positive', description: 'Zone of Sex and Attraction.', dos: ['Newlyweds bedroom', 'Lounge'], donts: ['Puja room', 'Study room', 'Toilet'], remedies: ['Use blue colors', 'Keep romantic pictures'], color: 'fill-blue-600' },
  { 
    id: 'CENTER', 
    name: 'Brahmasthan', 
    direction: 'Center', 
    effect: 'Positive', 
    description: 'The cosmic center of the house. Distributes energy to all other zones.', 
    dos: ['Keep completely open', 'Courtyard (Tulsi plant)', 'Skylight', 'Clean and well-lit'], 
    donts: ['Pillars', 'Walls', 'Toilets', 'Kitchen', 'Heavy furniture', 'Underground water tank'], 
    remedies: ['Clear all clutter', 'Install a crystal lotus', 'Play soothing mantras'], 
    color: 'fill-amber-500' 
  }
];

export const marmsthanaData: VastuZone = {
  id: 'MARMA',
  name: 'Marma Sthana',
  direction: 'Vital Intersections',
  effect: 'Sensitive',
  description: 'Highly sensitive vital energy points (acupressure points of the Vastu Purusha). These are intersections of the main energy lines (Nadis). Afflicting these points causes severe distress to the occupants.',
  dos: ['Keep completely clean', 'Leave open and weightless', 'Use for walking or open space'],
  donts: ['No pillars or columns', 'No heavy furniture', 'No nails or drilling', 'No toilets or kitchens', 'No underground tanks'],
  remedies: ['Remove any heavy objects immediately', 'Place a copper helix if afflicted', 'Keep the area well lit and clean'],
  color: 'fill-red-500'
};

export function getIndividualMarmaData(angle: number, radius: number): VastuZone {
  let bodyPart = '';
  let direction = '';

  // Vastu Purusha lies face down, head in NE, feet in SW.
  // Right side faces East/SE/South. Left side faces North/NW/West.
  switch (angle) {
    case 0: direction = 'North'; bodyPart = radius === 22 ? 'Left Chest (Vama Uras)' : 'Left Collarbone'; break;
    case 45: direction = 'NE'; bodyPart = radius === 22 ? 'Neck/Throat (Kantha)' : 'Head (Shira)'; break;
    case 90: direction = 'East'; bodyPart = radius === 22 ? 'Right Chest (Dakshina Uras)' : 'Right Collarbone'; break;
    case 135: direction = 'SE'; bodyPart = radius === 22 ? 'Right Elbow (Dakshina Kurpara)' : 'Right Hand (Dakshina Hasta)'; break;
    case 180: direction = 'South'; bodyPart = radius === 22 ? 'Right Thigh (Dakshina Uru)' : 'Right Knee (Dakshina Janu)'; break;
    case 225: direction = 'SW'; bodyPart = radius === 22 ? 'Ankles (Gulpha)' : 'Feet (Pada)'; break;
    case 270: direction = 'West'; bodyPart = radius === 22 ? 'Left Thigh (Vama Uru)' : 'Left Knee (Vama Janu)'; break;
    case 315: direction = 'NW'; bodyPart = radius === 22 ? 'Left Elbow (Vama Kurpara)' : 'Left Hand (Vama Hasta)'; break;
    default: direction = 'Unknown'; bodyPart = 'Vital Point';
  }

  return {
    id: `MARMA-${direction.toUpperCase()}`,
    name: `Marma Sthana: ${bodyPart}`,
    direction: direction,
    effect: 'Sensitive',
    description: `This highly sensitive Marma point corresponds to the ${bodyPart} of the Vastu Purusha. It lies on the critical energy lines (Maha Nadis) of the Vastu Mandala. Any architectural defect, heavy weight, or piercing here directly affects the health and well-being of the inhabitants, specifically relating to this body part.`,
    dos: [
      'Keep this specific point completely clean and clutter-free.',
      'Ensure good lighting and free flow of cosmic energy around this area.',
      'Use this space for open circulation or light activities.'
    ],
    donts: [
      'Strictly avoid placing pillars, columns, or heavy load-bearing walls here.',
      'Do not drive nails, drill holes, or place heavy furniture directly on this point.',
      'Avoid placing toilets, dustbins, or fire elements exactly on this intersection.'
    ],
    remedies: [
      'If afflicted, place a copper or brass helix depending on the direction.',
      'Keep the area well-lit with warm, soothing lights.',
      'Use specific Vastu pyramids or clear quartz crystals to harmonize the energy flow here.'
    ],
    color: 'fill-red-500'
  };
}

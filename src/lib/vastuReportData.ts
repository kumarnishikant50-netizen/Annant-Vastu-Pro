export interface ReportItem {
  id: string;
  item: string;
  direction: string;
  color?: string;
  bedHeadPosition?: string;
}

export interface ItemVastuRules {
  name: string;
  idealDirections: string[];
  positiveEffect: string;
  negativeEffect: string;
  remedies: {
    color: string;
    metal: string;
    yantra: string;
    pooja: string;
    others: string;
  };
}

export const vastuItemRules: Record<string, ItemVastuRules> = {
  "Kitchen": {
    name: "Kitchen",
    idealDirections: ["SE", "SSE", "South"],
    positiveEffect: "Good health, cash flow, and warm relationships.",
    negativeEffect: "Fire accidents, health issues for women, financial losses, aggressive behavior.",
    remedies: {
      color: "Use pastel shades of green or yellow. Avoid red/black if in wrong zone.",
      metal: "Copper or Brass",
      yantra: "Shukra Yantra or Agni Yantra",
      pooja: "Light a ghee lamp daily facing East.",
      others: "Place a green aventurine crystal. Keep the stove clean."
    }
  },
  "Toilet": {
    name: "Toilet",
    idealDirections: ["SSW", "WNW", "Ese"],
    positiveEffect: "Proper disposal of waste, letting go of negative emotions.",
    negativeEffect: "Major health issues, financial drain, loss of immunity, bad reputation.",
    remedies: {
      color: "Use light blue or white. Avoid red or dark colors.",
      metal: "Iron or Aluminum tape around the commode",
      yantra: "Vastu Dosh Nivaran Yantra outside the door",
      pooja: "Keep sea salt in a glass bowl and change weekly.",
      others: "Keep the toilet lid closed. Ensure proper ventilation."
    }
  },
  "Master Bedroom": {
    name: "Master Bedroom",
    idealDirections: ["SW", "South", "West"],
    positiveEffect: "Stability, strength, good decision making, peaceful sleep.",
    negativeEffect: "Restlessness, instability in career, frequent quarrels, lack of authority.",
    remedies: {
      color: "Earthy tones, beige, or light brown.",
      metal: "Brass or Gold accents",
      yantra: "Nairutya Yantra",
      pooja: "Chant peaceful mantras before sleep.",
      others: "Sleep with head towards South. Avoid mirrors facing the bed."
    }
  },
  "Puja Room": {
    name: "Puja Room",
    idealDirections: ["NE", "East", "North"],
    positiveEffect: "Clarity of mind, spiritual growth, peace, and prosperity.",
    negativeEffect: "Lack of peace, confusion, delayed spiritual progress, heavy head.",
    remedies: {
      color: "White, light yellow, or light blue.",
      metal: "Silver or Copper",
      yantra: "Sri Yantra or Ishta Devata Yantra",
      pooja: "Regular meditation and lighting of incense.",
      others: "Keep the area clutter-free. Face East while praying."
    }
  },
  "Main Door": {
    name: "Main Door",
    idealDirections: ["N3", "N4", "E3", "E4", "S3", "S4", "W3", "W4"],
    positiveEffect: "Invites positive cosmic energy, wealth, and good opportunities.",
    negativeEffect: "Obstacles, financial blockage, health issues for the head of family.",
    remedies: {
      color: "Depends on the zone. Generally avoid black.",
      metal: "Brass or Copper Swastika",
      yantra: "Ganesha Yantra or Vastu Purusha Yantra above the door",
      pooja: "Sprinkle holy water (Gangajal) near the entrance.",
      others: "Hang a toran of mango leaves. Ensure the door opens clockwise."
    }
  },
  "Living Room": {
    name: "Living Room",
    idealDirections: ["East", "North", "NE", "NW"],
    positiveEffect: "Good social connections, pleasant atmosphere, welcoming guests.",
    negativeEffect: "Misunderstandings with guests, feeling of isolation, lethargy.",
    remedies: {
      color: "Light shades of yellow, blue, or green.",
      metal: "Brass decor items",
      yantra: "Vastu Harmony Yantra",
      pooja: "Play instrumental soothing music.",
      others: "Place heavy furniture in the South or West of the room."
    }
  },
  "Staircase": {
    name: "Staircase",
    idealDirections: ["South", "SW", "West"],
    positiveEffect: "Smooth progression in life, stability.",
    negativeEffect: "Financial burden, health issues, feeling stuck.",
    remedies: {
      color: "Light earthy colors.",
      metal: "Copper wire at the first step",
      yantra: "Vastu Pyramid under the staircase",
      pooja: "Keep the area well-lit.",
      others: "Ensure stairs turn clockwise. Do not build a toilet under it."
    }
  },
  "Septic Tank": {
    name: "Septic Tank",
    idealDirections: ["SSW", "WNW", "NW"],
    positiveEffect: "Efficient waste management without affecting positive zones.",
    negativeEffect: "Severe health and financial ruin if placed in NE, SE, or SW.",
    remedies: {
      color: "Yellow color band around the tank if in wrong zone.",
      metal: "Brass or Copper wire boundary",
      yantra: "Vastu Dosh Nivaran Yantra",
      pooja: "N/A",
      others: "Plant heavy trees nearby to block negative energy."
    }
  },
  "Underground Water Tank": {
    name: "Underground Water Tank",
    idealDirections: ["NE", "North", "East"],
    positiveEffect: "Enhances wealth, clarity, and opportunities.",
    negativeEffect: "Financial losses, health issues, fire accidents (if in SE).",
    remedies: {
      color: "Paint the lid blue (if in North) or green (if in East).",
      metal: "Silver coin or copper tortoise inside",
      yantra: "Varun Yantra",
      pooja: "Offer fresh flowers occasionally.",
      others: "Keep the water clean and covered."
    }
  },
  "Guest Room": {
    name: "Guest Room",
    idealDirections: ["NW"],
    positiveEffect: "Guests leave happily without overstaying, good social relations.",
    negativeEffect: "Guests overstay, misunderstandings, feeling of burden.",
    remedies: {
      color: "Light grey or white.",
      metal: "Brass wind chimes",
      yantra: "Vayavya Yantra",
      pooja: "Light incense when guests arrive.",
      others: "Ensure the bed faces South or West."
    }
  },
  "Children's Room": {
    name: "Children's Room",
    idealDirections: ["West", "North", "East", "NW"],
    positiveEffect: "Good academic progress, healthy growth, creativity.",
    negativeEffect: "Lack of focus, aggressive behavior, health issues.",
    remedies: {
      color: "Light green or pastel shades.",
      metal: "Copper pyramid on study table",
      yantra: "Saraswati Yantra",
      pooja: "Chant Saraswati mantra.",
      others: "Study table should face East or North."
    }
  },
  "Study Room": {
    name: "Study Room",
    idealDirections: ["East", "NE", "North", "West"],
    positiveEffect: "High concentration, academic success, clarity of thought.",
    negativeEffect: "Distraction, poor memory, stress.",
    remedies: {
      color: "Light yellow or green.",
      metal: "Brass globe",
      yantra: "Saraswati Yantra or Gayatri Yantra",
      pooja: "Keep a small idol of Lord Ganesha or Goddess Saraswati.",
      others: "Ensure no beam is directly above the study table."
    }
  },
  "Dining Room": {
    name: "Dining Room",
    idealDirections: ["West", "East", "South"],
    positiveEffect: "Good health, family bonding, nourishment.",
    negativeEffect: "Digestive issues, family disputes during meals.",
    remedies: {
      color: "Peach, light orange, or yellow.",
      metal: "Copper vessels for drinking water",
      yantra: "Annapurna Yantra",
      pooja: "Offer gratitude before eating.",
      others: "Place a mirror reflecting the dining table to double abundance."
    }
  },
  "Store Room": {
    name: "Store Room",
    idealDirections: ["NW", "SW"],
    positiveEffect: "Safe storage, no wastage, stability.",
    negativeEffect: "Clutter causing mental stress, financial blockage.",
    remedies: {
      color: "White or light grey.",
      metal: "Iron racks",
      yantra: "Vastu Dosh Nivaran Yantra",
      pooja: "N/A",
      others: "Keep it organized and well-lit. Avoid storing junk."
    }
  },
  "Overhead Water Tank": {
    name: "Overhead Water Tank",
    idealDirections: ["SW", "West", "South"],
    positiveEffect: "Provides weight and stability, continuous flow of resources.",
    negativeEffect: "Health issues, mental tension, financial instability.",
    remedies: {
      color: "Paint it black or dark blue.",
      metal: "Lead or Iron base",
      yantra: "Nairutya Yantra",
      pooja: "N/A",
      others: "Ensure it is elevated above the roof level."
    }
  },
  "Balcony / Verandah": {
    name: "Balcony / Verandah",
    idealDirections: ["East", "North", "NE"],
    positiveEffect: "Invites morning sunlight, fresh energy, and prosperity.",
    negativeEffect: "Brings in negative energy, financial loss, health issues.",
    remedies: {
      color: "Light shades.",
      metal: "Brass wind chimes",
      yantra: "Surya Yantra (if East)",
      pooja: "Keep Tulsi plant.",
      others: "Avoid heavy furniture. Keep it clean and clutter-free."
    }
  },
  "Garage / Parking": {
    name: "Garage / Parking",
    idealDirections: ["NW", "SE"],
    positiveEffect: "Vehicles function smoothly, safe travels.",
    negativeEffect: "Frequent breakdowns, accidents, unnecessary expenses.",
    remedies: {
      color: "White or yellow.",
      metal: "Iron or Steel",
      yantra: "Vahan Durghatna Nashak Yantra",
      pooja: "Tie a black thread or lemon-chili to the vehicle.",
      others: "Park facing North or East."
    }
  },
  "Cash Box / Safe": {
    name: "Cash Box / Safe",
    idealDirections: ["South", "SW"],
    positiveEffect: "Wealth accumulation, financial security.",
    negativeEffect: "Unnecessary expenses, theft, financial instability.",
    remedies: {
      color: "Red cloth inside the safe.",
      metal: "Silver coins",
      yantra: "Kuber Yantra or Sri Yantra",
      pooja: "Worship with turmeric and kumkum.",
      others: "The safe should open towards the North."
    }
  },
  "Brahmasthan (Center)": {
    name: "Brahmasthan (Center)",
    idealDirections: ["Center"],
    positiveEffect: "Harmony, peace, free flow of cosmic energy.",
    negativeEffect: "Severe health issues, family disputes, financial ruin.",
    remedies: {
      color: "White or light colors.",
      metal: "Copper or Gold (if buried)",
      yantra: "Vastu Purusha Mandala Yantra",
      pooja: "Keep a crystal lotus or perform regular space clearing.",
      others: "Keep it completely empty and clean. No pillars or heavy objects."
    }
  },
  "Washing Machine": {
    name: "Washing Machine",
    idealDirections: ["ESE", "WNW", "NW"],
    positiveEffect: "Efficient cleaning, removal of negative energy.",
    negativeEffect: "Mental churning, anxiety, health issues.",
    remedies: {
      color: "White or grey.",
      metal: "N/A",
      yantra: "N/A",
      pooja: "N/A",
      others: "Keep the area dry and clean."
    }
  },
  "Inverter / Generator": {
    name: "Inverter / Generator",
    idealDirections: ["SE", "NW"],
    positiveEffect: "Uninterrupted power, smooth functioning.",
    negativeEffect: "Fire hazards, frequent breakdowns, stress.",
    remedies: {
      color: "Red or orange accents.",
      metal: "Copper wiring",
      yantra: "Agni Yantra",
      pooja: "N/A",
      others: "Ensure proper ventilation."
    }
  },
  "Dustbin": {
    name: "Dustbin",
    idealDirections: ["SSW", "WNW", "ESE"],
    positiveEffect: "Proper disposal, letting go of waste.",
    negativeEffect: "Loss of wealth, bad reputation, health issues.",
    remedies: {
      color: "Blue or green (depending on zone).",
      metal: "N/A",
      yantra: "N/A",
      pooja: "N/A",
      others: "Keep it covered and empty it daily."
    }
  },
  "Shoe Rack": {
    name: "Shoe Rack",
    idealDirections: ["NW", "SW", "West"],
    positiveEffect: "Organized space, grounded energy.",
    negativeEffect: "Obstacles, bad luck, negative energy entering the house.",
    remedies: {
      color: "Earthy colors.",
      metal: "Wooden rack preferred",
      yantra: "N/A",
      pooja: "N/A",
      others: "Keep it closed. Do not place near the main door or Puja room."
    }
  },
  "Medicine Cabinet": {
    name: "Medicine Cabinet",
    idealDirections: ["NNE", "NE"],
    positiveEffect: "Quick healing, good health.",
    negativeEffect: "Prolonged illness, ineffective medicines.",
    remedies: {
      color: "White or light blue.",
      metal: "Silver or glass containers",
      yantra: "Dhanvantari Yantra",
      pooja: "Chant Dhanvantari mantra.",
      others: "Keep medicines organized and discard expired ones."
    }
  },
  "Mirror": {
    name: "Mirror",
    idealDirections: ["North", "East"],
    positiveEffect: "Reflects positive energy, creates illusion of space.",
    negativeEffect: "Reflects negative energy, causes restlessness.",
    remedies: {
      color: "N/A",
      metal: "N/A",
      yantra: "N/A",
      pooja: "N/A",
      others: "Do not place facing the bed or main door."
    }
  },
  "Heavy Furniture": {
    name: "Heavy Furniture",
    idealDirections: ["SW", "South", "West"],
    positiveEffect: "Stability, grounded energy.",
    negativeEffect: "Blocks positive energy, causes heaviness in life.",
    remedies: {
      color: "Earthy colors.",
      metal: "N/A",
      yantra: "N/A",
      pooja: "N/A",
      others: "Keep a few inches away from the wall."
    }
  },
  "Plants / Garden": {
    name: "Plants / Garden",
    idealDirections: ["East", "North", "NE"],
    positiveEffect: "Fresh energy, growth, prosperity.",
    negativeEffect: "Stunted growth, negative energy (if thorny plants).",
    remedies: {
      color: "Green.",
      metal: "N/A",
      yantra: "N/A",
      pooja: "Water plants daily.",
      others: "Avoid thorny plants like cactus. Plant Tulsi in the East or NE."
    }
  },
  "Borewell / Tube well": {
    name: "Borewell / Tube well",
    idealDirections: ["NE", "North", "East"],
    positiveEffect: "Abundant water supply, financial growth, and prosperity.",
    negativeEffect: "Financial losses, health issues, and obstacles.",
    remedies: {
      color: "Paint the surrounding area light blue or green.",
      metal: "Silver or Copper",
      yantra: "Varun Yantra",
      pooja: "Offer prayers to Lord Varuna.",
      others: "Keep the area clean and clutter-free."
    }
  },
  "Main Gate": {
    name: "Main Gate",
    idealDirections: ["North", "East", "NE"],
    positiveEffect: "Welcomes positive energy, wealth, and good fortune.",
    negativeEffect: "Invites negative energy, financial drain, and health problems.",
    remedies: {
      color: "Use auspicious colors like green, blue, or white.",
      metal: "Brass or Copper Swastika",
      yantra: "Ganesha Yantra",
      pooja: "Light a lamp near the gate every evening.",
      others: "Ensure the gate opens inwards and is well-lit."
    }
  },
  "Boundary Wall": {
    name: "Boundary Wall",
    idealDirections: ["South", "West", "SW"],
    positiveEffect: "Provides security, stability, and protection from negative forces.",
    negativeEffect: "Vulnerability, instability, and lack of support.",
    remedies: {
      color: "Earthy tones like brown or beige.",
      metal: "Iron or Steel",
      yantra: "Vastu Dosh Nivaran Yantra",
      pooja: "N/A",
      others: "Ensure the wall in South and West is thicker and higher than North and East."
    }
  },
  "Basement": {
    name: "Basement",
    idealDirections: ["North", "East", "NE"],
    positiveEffect: "Good for storage, parking, or recreational activities.",
    negativeEffect: "Mental stress, financial losses, and health issues.",
    remedies: {
      color: "Light and bright colors like white or yellow.",
      metal: "N/A",
      yantra: "Vastu Purusha Yantra",
      pooja: "Keep the area well-lit and ventilated.",
      others: "Avoid using the basement for living or sleeping purposes."
    }
  },
  "Servant Room": {
    name: "Servant Room",
    idealDirections: ["SE", "NW"],
    positiveEffect: "Loyal and efficient servants, peaceful environment.",
    negativeEffect: "Disobedient servants, frequent changes, and conflicts.",
    remedies: {
      color: "Light shades of blue or green.",
      metal: "N/A",
      yantra: "Vastu Harmony Yantra",
      pooja: "N/A",
      others: "Ensure the room is clean and well-maintained."
    }
  },
  "Pet House": {
    name: "Pet House",
    idealDirections: ["NW", "North", "East"],
    positiveEffect: "Healthy and active pets, positive energy.",
    negativeEffect: "Sick pets, aggressive behavior, and negative energy.",
    remedies: {
      color: "Light and soothing colors.",
      metal: "N/A",
      yantra: "N/A",
      pooja: "N/A",
      others: "Keep the pet house clean and well-ventilated."
    }
  },
  "Gym / Fitness Room": {
    name: "Gym / Fitness Room",
    idealDirections: ["South", "West", "SW", "NW"],
    positiveEffect: "Good health, physical strength, and motivation.",
    negativeEffect: "Lack of motivation, injuries, and health issues.",
    remedies: {
      color: "Energetic colors like red, orange, or yellow.",
      metal: "Iron or Steel equipment",
      yantra: "Hanuman Yantra",
      pooja: "N/A",
      others: "Ensure proper ventilation and lighting."
    }
  },
  "Home Theatre": {
    name: "Home Theatre",
    idealDirections: ["NW", "South", "West"],
    positiveEffect: "Good entertainment, relaxation, and family bonding.",
    negativeEffect: "Distractions, lack of focus, and technical issues.",
    remedies: {
      color: "Dark and cozy colors.",
      metal: "N/A",
      yantra: "N/A",
      pooja: "N/A",
      others: "Ensure proper soundproofing and comfortable seating."
    }
  },
  "Bar / Lounge": {
    name: "Bar / Lounge",
    idealDirections: ["NW", "West"],
    positiveEffect: "Good social gatherings, relaxation, and enjoyment.",
    negativeEffect: "Addiction, health issues, and conflicts.",
    remedies: {
      color: "Warm and inviting colors.",
      metal: "Glass or Crystal",
      yantra: "N/A",
      pooja: "N/A",
      others: "Consume alcohol in moderation."
    }
  },
  "Library": {
    name: "Library",
    idealDirections: ["East", "North", "NE", "West"],
    positiveEffect: "Knowledge, wisdom, and intellectual growth.",
    negativeEffect: "Lack of focus, confusion, and poor memory.",
    remedies: {
      color: "Light and soothing colors like yellow or green.",
      metal: "Wooden bookshelves",
      yantra: "Saraswati Yantra",
      pooja: "Keep a small idol of Goddess Saraswati.",
      others: "Ensure proper lighting and comfortable seating."
    }
  },
  "Solar Panels": {
    name: "Solar Panels",
    idealDirections: ["South", "West", "SW"],
    positiveEffect: "Harnesses solar energy efficiently, financial savings.",
    negativeEffect: "Inefficient energy generation, technical issues.",
    remedies: {
      color: "N/A",
      metal: "N/A",
      yantra: "Surya Yantra",
      pooja: "N/A",
      others: "Ensure they are installed at the correct angle and face South."
    }
  },
  "Electrical Panel / Main Switch": {
    name: "Electrical Panel / Main Switch",
    idealDirections: ["SE", "NW"],
    positiveEffect: "Safe and efficient electrical distribution.",
    negativeEffect: "Fire hazards, electrical issues, and stress.",
    remedies: {
      color: "Red or orange accents.",
      metal: "Copper wiring",
      yantra: "Agni Yantra",
      pooja: "N/A",
      others: "Ensure proper grounding and maintenance."
    }
  },
  "Lift / Elevator": {
    name: "Lift / Elevator",
    idealDirections: ["South", "West", "SW"],
    positiveEffect: "Smooth vertical movement, convenience.",
    negativeEffect: "Frequent breakdowns, accidents, and negative energy.",
    remedies: {
      color: "N/A",
      metal: "Iron or Steel",
      yantra: "Vastu Dosh Nivaran Yantra",
      pooja: "N/A",
      others: "Ensure regular maintenance and safety checks."
    }
  },
  "Swimming Pool": {
    name: "Swimming Pool",
    idealDirections: ["NE", "North", "East"],
    positiveEffect: "Enhances wealth, relaxation, and positive energy.",
    negativeEffect: "Financial losses, health issues, and negative energy.",
    remedies: {
      color: "Blue or green tiles.",
      metal: "N/A",
      yantra: "Varun Yantra",
      pooja: "Keep the water clean.",
      others: "Ensure proper filtration and maintenance."
    }
  },
  "Fountain / Water Body": {
    name: "Fountain / Water Body",
    idealDirections: ["NE", "North", "East"],
    positiveEffect: "Attracts wealth, peace, and positive energy.",
    negativeEffect: "Financial drain, health issues, and negative energy.",
    remedies: {
      color: "Blue or green accents.",
      metal: "N/A",
      yantra: "Varun Yantra",
      pooja: "Keep the water flowing and clean.",
      others: "Ensure the fountain is not too loud."
    }
  },
  "Tulsi Plant": {
    name: "Tulsi Plant",
    idealDirections: ["East", "North", "NE"],
    positiveEffect: "Spiritual growth, positive energy, and good health.",
    negativeEffect: "Disrespect, negative energy, and health issues.",
    remedies: {
      color: "Green.",
      metal: "N/A",
      yantra: "N/A",
      pooja: "Water the plant daily and light a lamp in the evening.",
      others: "Keep the area clean and sacred."
    }
  }
};

export const commonItems = Object.keys(vastuItemRules);

export const zones8 = ["Center", "North", "NE", "East", "SE", "South", "SW", "West", "NW"];
export const zones16 = ["Center", "North", "NNE", "NE", "ENE", "East", "ESE", "SE", "SSE", "South", "SSW", "SW", "WSW", "West", "WNW", "NW", "NNW"];
export const zones32 = [
  "Center",
  "N1", "N2", "N3", "N4", "N5", "N6", "N7", "N8",
  "E1", "E2", "E3", "E4", "E5", "E6", "E7", "E8",
  "S1", "S2", "S3", "S4", "S5", "S6", "S7", "S8",
  "W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8"
];

export function evaluateItem(item: string, direction: string, color?: string, bedHeadPosition?: string) {
  const rule = vastuItemRules[item];
  if (!rule) {
    return {
      isCorrect: false,
      correctDirection: "Consult Expert",
      effect: "Unknown",
      reason: "Item not found in database.",
      remedies: { color: "-", metal: "-", yantra: "-", pooja: "-", others: "-" }
    };
  }

  // Basic check: if the selected direction is in the ideal directions list
  // Note: For 32 zones, if the item is "Main Door", it has specific 32 zones.
  // If the item is "Kitchen" and direction is "S3", we might need a mapping, but for simplicity, 
  // we will do an exact match or substring match.
  
  let isCorrect = false;
  const dirUpper = direction.toUpperCase();
  
  // Exact match
  if (rule.idealDirections.some(d => d.toUpperCase() === dirUpper)) {
    isCorrect = true;
  } else if (dirUpper === "CENTER" && rule.idealDirections.some(d => d.toUpperCase() === "CENTER" || d.toUpperCase() === "BRAHMASTHAN")) {
    isCorrect = true;
  } else if (direction.length === 3 && (direction.includes("N") || direction.includes("S") || direction.includes("E") || direction.includes("W"))) {
    // 16 zone loose match (e.g., NNE -> North or NE)
    const subZones: Record<string, string[]> = {
      "NNE": ["NORTH", "NE"],
      "ENE": ["EAST", "NE"],
      "ESE": ["EAST", "SE"],
      "SSE": ["SOUTH", "SE"],
      "SSW": ["SOUTH", "SW"],
      "WSW": ["WEST", "SW"],
      "WNW": ["WEST", "NW"],
      "NNW": ["NORTH", "NW"]
    };
    const mapped = subZones[dirUpper];
    if (mapped && rule.idealDirections.some(d => mapped.includes(d.toUpperCase()))) {
      isCorrect = true;
    }
  } else if (direction.length === 2 && ["N", "E", "S", "W"].includes(direction[0]) && ["1","2","3","4","5","6","7","8"].includes(direction[1])) {
    // 32 zone loose match
    const cardinalMap: Record<string, string> = { "N": "NORTH", "E": "EAST", "S": "SOUTH", "W": "WEST" };
    const cardinal = cardinalMap[direction[0]];
    if (rule.idealDirections.some(d => d.toUpperCase() === cardinal)) {
      isCorrect = true;
    }
  }

  let effect = isCorrect ? "Positive" : "Negative";
  let reason = isCorrect ? rule.positiveEffect : rule.negativeEffect;
  let finalRemedies = isCorrect ? {
    color: "No remedy needed",
    metal: "No remedy needed",
    yantra: "No remedy needed",
    pooja: "No remedy needed",
    others: "Maintain cleanliness"
  } : { ...rule.remedies };

  // Evaluate bed head position if provided
  if (bedHeadPosition && item.toLowerCase().includes('bed')) {
    const headDir = bedHeadPosition.toUpperCase();
    if (headDir === 'NORTH') {
      isCorrect = false;
      effect = "Negative";
      reason += " However, sleeping with the head towards North causes magnetic field clashes, leading to health issues, stress, and disturbed sleep.";
      finalRemedies.others = "Immediately change bed orientation so the head points South or East. " + (finalRemedies.others !== "Maintain cleanliness" ? finalRemedies.others : "");
    } else if (headDir === 'WEST') {
      reason += " Sleeping with the head towards West is average; it may cause restless sleep but can bring prosperity.";
    } else if (headDir === 'SOUTH') {
      reason += " Sleeping with the head towards South is excellent for deep sleep, health, and longevity.";
    } else if (headDir === 'EAST') {
      reason += " Sleeping with the head towards East is great for knowledge, memory, and spiritual growth.";
    }
  }

  return {
    isCorrect,
    correctDirection: rule.idealDirections.join(", "),
    effect,
    reason,
    remedies: finalRemedies
  };
}

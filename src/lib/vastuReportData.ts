export interface ReportItem {
  id: string;
  item: string;
  direction: string;
  color?: string;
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
  }
};

export const commonItems = Object.keys(vastuItemRules);

export const zones8 = ["North", "NE", "East", "SE", "South", "SW", "West", "NW"];
export const zones16 = ["North", "NNE", "NE", "ENE", "East", "ESE", "SE", "SSE", "South", "SSW", "SW", "WSW", "West", "WNW", "NW", "NNW"];
export const zones32 = [
  "N1", "N2", "N3", "N4", "N5", "N6", "N7", "N8",
  "E1", "E2", "E3", "E4", "E5", "E6", "E7", "E8",
  "S1", "S2", "S3", "S4", "S5", "S6", "S7", "S8",
  "W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8"
];

export function evaluateItem(item: string, direction: string, color?: string) {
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
  
  if (rule.idealDirections.some(d => d.toUpperCase() === dirUpper)) {
    isCorrect = true;
  } else if (direction.length === 2 && ["N", "E", "S", "W"].includes(direction[0])) {
    // It's a 32 zone like N3. If the rule says "North", N3 is technically North.
    // Let's do a loose match if not explicitly defined.
    const cardinalMap: Record<string, string> = { "N": "NORTH", "E": "EAST", "S": "SOUTH", "W": "WEST" };
    const cardinal = cardinalMap[direction[0]];
    if (rule.idealDirections.some(d => d.toUpperCase() === cardinal)) {
      isCorrect = true;
    }
  }

  const effect = isCorrect ? "Positive" : "Negative";
  const reason = isCorrect ? rule.positiveEffect : rule.negativeEffect;

  // If color is provided and clashes, we could add logic here.
  // For now, we just return the standard remedies if it's incorrect.
  
  return {
    isCorrect,
    correctDirection: rule.idealDirections.join(", "),
    effect,
    reason,
    remedies: isCorrect ? {
      color: "No remedy needed",
      metal: "No remedy needed",
      yantra: "No remedy needed",
      pooja: "No remedy needed",
      others: "Maintain cleanliness"
    } : rule.remedies
  };
}

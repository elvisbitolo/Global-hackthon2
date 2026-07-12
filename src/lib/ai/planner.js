const REGION_CROPS = {
  central: ["coffee", "tea", "dairy", "tomatoes", "kale", "beans", "avocados"],
  "rift-valley": ["maize", "wheat", "potatoes", "beans", "sugarcane", "barley"],
  western: ["maize", "beans", "sugarcane", "cassava", "kale", "bananas"],
  coast: ["coconuts", "cashews", "mangoes", "rice", "cassava", "sesame"],
  eastern: ["maize", "beans", "millet", "sorghum", "cowpeas", "tomatoes"],
  metro: ["tomatoes", "kale", "spinach", "cabbage", "onions", "capsicum"],
};

const CROP_DATA = {
  maize: {
    emoji: "🌽",
    baseRevenuePerAcre: 45000,
    riskLevel: "medium",
    plantingSeason: "Mar-Apr",
    harvestTime: "3-4 months",
    waterNeeds: "moderate",
    difficulty: "intermediate",
    waterRequirement: "500-800mm",
  },
  tomatoes: {
    emoji: "🍅",
    baseRevenuePerAcre: 120000,
    riskLevel: "high",
    plantingSeason: "Feb-Mar, Jul-Aug",
    harvestTime: "2-3 months",
    waterNeeds: "high",
    difficulty: "intermediate",
    waterRequirement: "600-1000mm",
  },
  beans: {
    emoji: "🫘",
    baseRevenuePerAcre: 35000,
    riskLevel: "low",
    plantingSeason: "Mar-Apr, Oct-Nov",
    harvestTime: "2-3 months",
    waterNeeds: "low",
    difficulty: "beginner",
    waterRequirement: "300-500mm",
  },
  kale: {
    emoji: "🥬",
    baseRevenuePerAcre: 80000,
    riskLevel: "low",
    plantingSeason: "Year-round",
    harvestTime: "1-2 months",
    waterNeeds: "moderate",
    difficulty: "beginner",
    waterRequirement: "400-600mm",
  },
  potatoes: {
    emoji: "🥔",
    baseRevenuePerAcre: 60000,
    riskLevel: "medium",
    plantingSeason: "Feb-Mar, Aug-Sep",
    harvestTime: "3-4 months",
    waterNeeds: "moderate",
    difficulty: "intermediate",
    waterRequirement: "500-700mm",
  },
  avocados: {
    emoji: "🥑",
    baseRevenuePerAcre: 150000,
    riskLevel: "medium",
    plantingSeason: "Mar-May",
    harvestTime: "3-4 years (first harvest)",
    waterNeeds: "moderate",
    difficulty: "advanced",
    waterRequirement: "600-900mm",
  },
  tea: {
    emoji: "🍵",
    baseRevenuePerAcre: 200000,
    riskLevel: "low",
    plantingSeason: "Mar-May, Sep-Oct",
    harvestTime: "Continuous (after 3 years)",
    waterNeeds: "high",
    difficulty: "advanced",
    waterRequirement: "1200-2500mm",
  },
  coffee: {
    emoji: "☕",
    baseRevenuePerAcre: 180000,
    riskLevel: "medium",
    plantingSeason: "Mar-May",
    harvestTime: "Continuous (after 3 years)",
    waterNeeds: "moderate",
    difficulty: "advanced",
    waterRequirement: "1000-2000mm",
  },
  onions: {
    emoji: "🧅",
    baseRevenuePerAcre: 70000,
    riskLevel: "medium",
    plantingSeason: "Jun-Jul, Jan-Feb",
    harvestTime: "3-4 months",
    waterNeeds: "moderate",
    difficulty: "intermediate",
    waterRequirement: "350-500mm",
  },
  spinach: {
    emoji: "🍃",
    baseRevenuePerAcre: 55000,
    riskLevel: "low",
    plantingSeason: "Feb-Apr, Aug-Sep",
    harvestTime: "1-2 months",
    waterNeeds: "moderate",
    difficulty: "beginner",
    waterRequirement: "400-600mm",
  },
  cabbage: {
    emoji: "🥗",
    baseRevenuePerAcre: 50000,
    riskLevel: "low",
    plantingSeason: "Feb-Mar, Aug-Sep",
    harvestTime: "2-3 months",
    waterNeeds: "moderate",
    difficulty: "beginner",
    waterRequirement: "400-600mm",
  },
  mangoes: {
    emoji: "🥭",
    baseRevenuePerAcre: 100000,
    riskLevel: "low",
    plantingSeason: "Oct-Dec",
    harvestTime: "Continuous (after 4 years)",
    waterNeeds: "low",
    difficulty: "intermediate",
    waterRequirement: "500-750mm",
  },
  coconuts: {
    emoji: "🥥",
    baseRevenuePerAcre: 90000,
    riskLevel: "low",
    plantingSeason: "Year-round",
    harvestTime: "Continuous (after 6 years)",
    waterNeeds: "moderate",
    difficulty: "intermediate",
    waterRequirement: "800-1500mm",
  },
  cashews: {
    emoji: "🥜",
    baseRevenuePerAcre: 65000,
    riskLevel: "medium",
    plantingSeason: "Jun-Aug",
    harvestTime: "3-4 years (first harvest)",
    waterNeeds: "low",
    difficulty: "intermediate",
    waterRequirement: "500-1000mm",
  },
  rice: {
    emoji: "🌾",
    baseRevenuePerAcre: 80000,
    riskLevel: "high",
    plantingSeason: "Mar-Apr, Aug-Sep",
    harvestTime: "4-5 months",
    waterNeeds: "very high",
    difficulty: "advanced",
    waterRequirement: "1200-2000mm",
  },
  wheat: {
    emoji: "🌾",
    baseRevenuePerAcre: 40000,
    riskLevel: "medium",
    plantingSeason: "Jun-Jul",
    harvestTime: "4-5 months",
    waterNeeds: "moderate",
    difficulty: "intermediate",
    waterRequirement: "450-650mm",
  },
  sugarcane: {
    emoji: "🪴",
    baseRevenuePerAcre: 100000,
    riskLevel: "low",
    plantingSeason: "Feb-Mar, Aug-Sep",
    harvestTime: "12-18 months",
    waterNeeds: "high",
    difficulty: "intermediate",
    waterRequirement: "1500-2000mm",
  },
  cassava: {
    emoji: "🥔",
    baseRevenuePerAcre: 30000,
    riskLevel: "low",
    plantingSeason: "Feb-Apr, Oct-Nov",
    harvestTime: "8-12 months",
    waterNeeds: "low",
    difficulty: "beginner",
    waterRequirement: "300-600mm",
  },
  millet: {
    emoji: "🌾",
    baseRevenuePerAcre: 25000,
    riskLevel: "low",
    plantingSeason: "Mar-Apr",
    harvestTime: "3-4 months",
    waterNeeds: "very low",
    difficulty: "beginner",
    waterRequirement: "250-400mm",
  },
  sorghum: {
    emoji: "🌾",
    baseRevenuePerAcre: 28000,
    riskLevel: "low",
    plantingSeason: "Mar-Apr",
    harvestTime: "3-4 months",
    waterNeeds: "very low",
    difficulty: "beginner",
    waterRequirement: "250-450mm",
  },
  cowpeas: {
    emoji: "🫘",
    baseRevenuePerAcre: 32000,
    riskLevel: "low",
    plantingSeason: "Mar-Apr, Oct-Nov",
    harvestTime: "2-3 months",
    waterNeeds: "low",
    difficulty: "beginner",
    waterRequirement: "300-500mm",
  },
  capsicum: {
    emoji: "🫑",
    baseRevenuePerAcre: 110000,
    riskLevel: "high",
    plantingSeason: "Feb-Mar, Jul-Aug",
    harvestTime: "2-3 months",
    waterNeeds: "high",
    difficulty: "intermediate",
    waterRequirement: "600-800mm",
  },
  bananas: {
    emoji: "🍌",
    baseRevenuePerAcre: 75000,
    riskLevel: "low",
    plantingSeason: "Year-round",
    harvestTime: "Continuous (after 1 year)",
    waterNeeds: "high",
    difficulty: "intermediate",
    waterRequirement: "1200-2000mm",
  },
  barley: {
    emoji: "🌾",
    baseRevenuePerAcre: 38000,
    riskLevel: "medium",
    plantingSeason: "Jun-Jul",
    harvestTime: "4-5 months",
    waterNeeds: "low",
    difficulty: "intermediate",
    waterRequirement: "300-500mm",
  },
  sesame: {
    emoji: "🌱",
    baseRevenuePerAcre: 42000,
    riskLevel: "medium",
    plantingSeason: "Jun-Aug",
    harvestTime: "3-4 months",
    waterNeeds: "very low",
    difficulty: "intermediate",
    waterRequirement: "200-400mm",
  },
};

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const PLANTING_MONTHS = {
  "Mar-Apr": [3, 4],
  "Feb-Mar": [2, 3],
  "Feb-Apr": [2, 3, 4],
  "Jun-Jul": [6, 7],
  "Jun-Aug": [6, 7, 8],
  "Jul-Aug": [7, 8],
  "Oct-Nov": [10, 11],
  "Jan-Feb": [1, 2],
  "Aug-Sep": [8, 9],
  "Sep-Oct": [9, 10],
  "Oct-Dec": [10, 11, 12],
  "Mar-May": [3, 4, 5],
  "Year-round": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
};

const EXPERIENCE_FILTER = {
  beginner: ["beginner", "intermediate"],
  intermediate: ["beginner", "intermediate"],
  expert: ["beginner", "intermediate", "advanced"],
};

const BUDGET_RANGES = {
  small: { min: 10000, max: 50000, label: "Small Scale" },
  medium: { min: 50000, max: 200000, label: "Medium Scale" },
  large: { min: 200000, max: 500000, label: "Large Scale" },
};

const REGION_MULTIPLIER = {
  central: 1.1,
  "rift-valley": 1.0,
  western: 0.9,
  coast: 0.95,
  eastern: 0.85,
  metro: 1.2,
};

const SOIL_AFFINITY = {
  clay: ["rice", "maize", "sugarcane", "wheat"],
  loam: ["tomatoes", "beans", "kale", "onions", "cabbage", "spinach", "potatoes"],
  sandy: ["millet", "sorghum", "cowpeas", "sesame", "cassava", "mangoes", "coconuts"],
  silty: ["maize", "beans", "wheat", "barley", "potatoes"],
};

const WATER_REQUIREMENTS = {
  "very low": 1,
  low: 2,
  moderate: 3,
  high: 4,
  "very high": 5,
};

function selectCrops(farmData) {
  const regionKey = farmData.location.toLowerCase().replace(/\s+/g, "-");
  const availableCrops = REGION_CROPS[regionKey] || REGION_CROPS.central;
  const budget = farmData.budget || 100000;
  const allowedDifficulty = EXPERIENCE_FILTER[farmData.experience] || EXPERIENCE_FILTER.beginner;
  const soilCrops = SOIL_AFFINITY[farmData.soilType] || [];

  const waterScore = farmData.waterAccess === "irrigated" ? 5 : farmData.waterAccess === "both" ? 4 : 2;

  const scored = availableCrops
    .filter((crop) => {
      const data = CROP_DATA[crop];
      if (!data) return false;
      if (!allowedDifficulty.includes(data.difficulty)) return false;
      if (data.difficulty === "advanced" && budget < 100000) return false;
      return true;
    })
    .map((crop) => {
      const data = CROP_DATA[crop];
      let score = 50;
      if (soilCrops.includes(crop)) score += 20;
      const req = WATER_REQUIREMENTS[data.waterNeeds] || 3;
      if (req <= waterScore) score += 15;
      else if (req > waterScore + 1) score -= 15;
      const regionMult = REGION_MULTIPLIER[regionKey] || 1.0;
      score += (regionMult - 1) * 50;
      if (budget >= 200000) score += data.riskLevel === "low" ? -5 : 10;
      else if (budget < 50000) score += data.riskLevel === "low" ? 15 : -10;
      return { crop, score, data };
    })
    .sort((a, b) => b.score - a.score);

  const count = farmData.farmSize === "small" ? 3 : farmData.farmSize === "medium" ? 4 : 5;
  return scored.slice(0, count);
}

function buildMonthlyCalendar(selectedCrops) {
  return MONTHS.map((month, idx) => {
    const monthNum = idx + 1;
    const activities = selectedCrops.map(({ crop, data }) => {
      const plantMonths = [];
      if (data.plantingSeason === "Year-round") {
        plantMonths.push(...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
      } else {
        for (const [range, months] of Object.entries(PLANTING_MONTHS)) {
          if (data.plantingSeason.includes(range.replace("-", ", ").replace("Feb-Mar", "Feb-Mar"))) {
            plantMonths.push(...months);
          }
        }
      }
      const cleanRange = data.plantingSeason;
      const rangeKey = Object.keys(PLANTING_MONTHS).find((k) => {
        const normalized = k.replace("-", ", ").replace("Feb-Mar", "Feb-Mar");
        return cleanRange.includes(k) || cleanRange.includes(normalized);
      });

      const isPlanting =
        cleanRange === "Year-round" ||
        (rangeKey && PLANTING_MONTHS[rangeKey]?.includes(monthNum));

      let activity = "—";
      if (isPlanting) activity = "planting";
      else if (cleanRange === "Continuous (after 3 years)" || cleanRange === "Continuous (after 4 years)" || cleanRange === "Continuous (after 1 year)" || cleanRange === "Continuous (after 6 years)") {
        activity = "harvesting";
      } else if (data.plantingSeason.includes("Mar-Apr") && (monthNum >= 6 && monthNum <= 8)) {
        activity = "growing";
      }

      return { crop, activity };
    });
    return { month, activities };
  });
}

function getRiskAssessment(selectedCrops, farmData) {
  const highRisk = selectedCrops.filter((c) => c.data.riskLevel === "high").length;
  const budget = farmData.budget || 100000;

  if (highRisk >= 2) return "high";
  if (highRisk === 1 && budget < 50000) return "high";
  if (selectedCrops.every((c) => c.data.riskLevel === "low")) return "low";
  return "medium";
}

function generateTips(selectedCrops, farmData) {
  const tips = [];
  const regionKey = farmData.location.toLowerCase().replace(/\s+/g, "-");

  if (farmData.waterAccess === "rainfed") {
    tips.push("Consider drip irrigation — it can increase yields by 40-60% while using less water.");
  }

  if (selectedCrops.some((c) => c.data.difficulty === "advanced")) {
    tips.push("Advanced crops like tea/coffee require patience but offer excellent long-term income. Start with simpler crops alongside.");
  }

  if (farmData.farmSize === "small") {
    tips.push("With limited acreage, focus on high-value crops like tomatoes, kale, or capsicum for maximum return per acre.");
  }

  if (regionKey === "coast") {
    tips.push("Coastal regions benefit from cashew and coconut exports — connect with export buyers on AI Patanisho for premium prices.");
  }

  if (regionKey === "metro") {
    tips.push("Urban proximity means direct market access — consider supplying restaurants and supermarkets for better margins.");
  }

  if (selectedCrops.length >= 4) {
    tips.push("Diversifying across 4+ crops reduces risk from price fluctuations and weather events.");
  }

  tips.push("Register on AI Patanisho to get matched with buyers looking for your specific crops.");

  if (selectedCrops.some((c) => c.data.riskLevel === "low")) {
    tips.push("Low-risk crops provide stable income — use profits from these to invest in higher-reward crops.");
  }

  return tips.slice(0, 6);
}

export function generateCropPlan(farmData) {
  const selectedCrops = selectCrops(farmData);
  const regionKey = farmData.location.toLowerCase().replace(/\s+/g, "-");
  const regionMult = REGION_MULTIPLIER[regionKey] || 1.0;
  const farmSizeAcres = farmData.farmSize === "small" ? 0.5 : farmData.farmSize === "medium" ? 3 : 8;

  const recommendedCrops = selectedCrops.map(({ crop, data, score }) => {
    const revenue = Math.round(data.baseRevenuePerAcre * farmSizeAcres * regionMult * (0.85 + (score / 100) * 0.3));
    return {
      name: crop,
      emoji: data.emoji,
      expectedRevenue: revenue,
      riskLevel: data.riskLevel,
      plantingSeason: data.plantingSeason,
      harvestTime: data.harvestTime,
      waterNeeds: data.waterNeeds,
      waterRequirement: data.waterRequirement,
      difficulty: data.difficulty,
      confidenceScore: Math.min(95, Math.round(score + 30)),
    };
  });

  const monthlyCalendar = buildMonthlyCalendar(selectedCrops);
  const totalExpectedRevenue = recommendedCrops.reduce((sum, c) => sum + c.expectedRevenue, 0);
  const riskAssessment = getRiskAssessment(selectedCrops, farmData);
  const tips = generateTips(selectedCrops, farmData);

  return {
    farmProfile: {
      size: farmData.farmSize,
      location: farmData.location,
      acres: farmSizeAcres,
      budget: farmData.budget,
      experience: farmData.experience,
      soilType: farmData.soilType,
      waterAccess: farmData.waterAccess,
    },
    recommendedCrops,
    monthlyCalendar,
    totalExpectedRevenue,
    riskAssessment,
    tips,
  };
}

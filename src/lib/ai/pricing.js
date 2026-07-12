const CROP_DATABASE = {
  maize: { basePrice: 45, unit: "kg", seasonality: { peak: [3, 4, 5], low: [8, 9, 10] } },
  tomatoes: { basePrice: 60, unit: "kg", seasonality: { peak: [1, 2, 11, 12], low: [6, 7] } },
  avocados: { basePrice: 80, unit: "kg", seasonality: { peak: [3, 4, 5, 6, 7], low: [10, 11] } },
  beans: { basePrice: 55, unit: "kg", seasonality: { peak: [4, 5, 6], low: [9, 10] } },
  kale: { basePrice: 30, unit: "bunch", seasonality: { peak: [1, 2, 3, 11, 12], low: [6, 7, 8] } },
  spinach: { basePrice: 35, unit: "kg", seasonality: { peak: [3, 4, 5, 9, 10], low: [12, 1] } },
  potatoes: { basePrice: 40, unit: "kg", seasonality: { peak: [2, 3, 4], low: [7, 8] } },
  onions: { basePrice: 50, unit: "kg", seasonality: { peak: [7, 8, 9], low: [1, 2] } },
  cabbage: { basePrice: 25, unit: "kg", seasonality: { peak: [3, 4, 5, 9, 10], low: [12, 1] } },
  mangoes: { basePrice: 70, unit: "kg", seasonality: { peak: [11, 12, 1, 2], low: [5, 6, 7] } },
  bananas: { basePrice: 35, unit: "kg", seasonality: { peak: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], low: [] } },
  rice: { basePrice: 90, unit: "kg", seasonality: { peak: [9, 10, 11], low: [3, 4] } },
};

const DEMAND_MULTIPLIER = {
  high: 1.25,
  medium: 1.0,
  low: 0.85,
};

const QUALITY_MULTIPLIER = {
  A: 1.3,
  "B+": 1.15,
  B: 1.0,
  "C+": 0.9,
  C: 0.75,
};

export function calculatePrice(crop, quality, demandLevel, quantity) {
  const cropData = CROP_DATABASE[crop.toLowerCase()] || { basePrice: 50 };
  const month = new Date().getMonth() + 1;

  const isPeak = cropData.seasonality?.peak?.includes(month);
  const seasonFactor = isPeak ? 0.9 : 1.15;

  const qualityFactor = QUALITY_MULTIPLIER[quality] || 1.0;
  const demandFactor = DEMAND_MULTIPLIER[demandLevel] || 1.0;

  let bulkDiscount = 1.0;
  if (quantity >= 500) bulkDiscount = 0.92;
  else if (quantity >= 200) bulkDiscount = 0.95;
  else if (quantity >= 100) bulkDiscount = 0.97;

  const base = cropData.basePrice;
  const final = base * seasonFactor * qualityFactor * demandFactor * bulkDiscount;
  const floor = final * 0.85;
  const ceiling = final * 1.2;

  return {
    crop: crop.toLowerCase(),
    basePrice: base,
    seasonFactor: Math.round(seasonFactor * 100) / 100,
    qualityFactor,
    demandFactor,
    bulkDiscount,
    fairPrice: Math.round(final),
    priceRange: {
      floor: Math.round(floor),
      ceiling: Math.round(ceiling),
    },
    unit: cropData.unit || "kg",
    isPeakSeason: isPeak,
    demandLevel,
    seasonNote: isPeak
      ? "Peak season — supply is high, prices tend to be lower"
      : "Off-season — supply is limited, prices tend to be higher",
  };
}

export function getMarketTrends() {
  const month = new Date().getMonth() + 1;
  const trends = [];

  for (const [crop, data] of Object.entries(CROP_DATABASE)) {
    const isPeak = data.seasonality?.peak?.includes(month);
    const trend = isPeak ? "down" : "up";
    const change = Math.round((Math.random() * 15 + 2) * (trend === "up" ? 1 : -1));

    trends.push({
      crop,
      currentPrice: data.basePrice + Math.round((Math.random() - 0.5) * 10),
      unit: data.unit,
      trend,
      changePercent: change,
      season: isPeak ? "peak" : "off",
    });
  }

  return trends.sort((a, b) => b.changePercent - a.changePercent);
}

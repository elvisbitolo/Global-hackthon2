const SEASONAL_PATTERNS = {
  maize: { demandCurve: [0.7, 0.6, 0.8, 1.0, 1.1, 1.0, 0.9, 0.7, 0.6, 0.5, 0.6, 0.7] },
  tomatoes: { demandCurve: [1.2, 1.1, 1.0, 0.8, 0.7, 0.6, 0.7, 0.9, 1.0, 1.1, 1.2, 1.3] },
  avocados: { demandCurve: [0.8, 0.7, 0.9, 1.1, 1.2, 1.3, 1.2, 1.0, 0.9, 0.8, 0.7, 0.8] },
  beans: { demandCurve: [0.6, 0.7, 0.9, 1.1, 1.2, 1.0, 0.8, 0.7, 0.6, 0.7, 0.8, 0.7] },
  kale: { demandCurve: [1.3, 1.2, 1.1, 1.0, 0.9, 0.8, 0.9, 1.0, 1.1, 1.2, 1.3, 1.4] },
  potatoes: { demandCurve: [1.0, 1.1, 1.2, 1.1, 0.9, 0.8, 0.7, 0.8, 0.9, 1.0, 1.0, 1.0] },
};

const TREND_SIGNALS = {
  increasing: { factor: 1.15, label: "Demand is rising" },
  stable: { factor: 1.0, label: "Demand is stable" },
  decreasing: { factor: 0.85, label: "Demand is declining" },
};

export function generateForecast(crop, months = 6) {
  const pattern = SEASONAL_PATTERNS[crop.toLowerCase()] || SEASONAL_PATTERNS.maize;
  const now = new Date();
  const currentMonth = now.getMonth();

  const forecast = [];

  for (let i = 0; i < months; i++) {
    const targetMonth = (currentMonth + i) % 12;
    const monthNames = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December",
    ];

    const demandIndex = pattern.demandCurve[targetMonth];
    const noise = 1 + (Math.random() - 0.5) * 0.1;
    const adjustedDemand = demandIndex * noise;

    let trend;
    if (adjustedDemand > 1.05) trend = "increasing";
    else if (adjustedDemand < 0.85) trend = "decreasing";
    else trend = "stable";

    const CROP_BASE_PRICES = {
      tomatoes: 0.60, avocados: 0.80, maize: 0.45, kale: 0.30,
      "collard greens": 0.30, beans: 0.55, potatoes: 0.40, onions: 0.50,
      carrots: 0.35, capsicum: 1.00, cabbage: 0.25, spinach: 0.40,
      tea: 2.50, coffee: 3.00, mangoes: 0.70, bananas: 0.30,
    };
    const basePrice = CROP_BASE_PRICES[crop.toLowerCase()] || 0.50;
    const priceEstimate = Math.round(basePrice * 100 * adjustedDemand * (1 + Math.random() * 0.2)) / 100;

    forecast.push({
      month: monthNames[targetMonth],
      monthIndex: targetMonth,
      year: now.getFullYear() + (targetMonth < currentMonth ? 1 : 0),
      demandLevel: adjustedDemand > 1.05 ? "high" : adjustedDemand < 0.85 ? "low" : "medium",
      demandIndex: Math.round(adjustedDemand * 100),
      trend,
      trendLabel: TREND_SIGNALS[trend].label,
      estimatedPrice: priceEstimate,
      confidence: Math.round(85 - i * 5 + Math.random() * 5),
      recommendation: generateForecastRecommendation(trend, adjustedDemand, crop),
    });
  }

  return {
    crop: crop.toLowerCase(),
    forecast,
    summary: generateForecastSummary(crop, forecast),
  };
}

function generateForecastRecommendation(trend, demand, crop) {
  if (trend === "increasing" && demand > 1.1) {
    return `Strong demand expected — consider increasing ${crop} production or stocking up early`;
  }
  if (trend === "decreasing") {
    return `Demand dropping — diversify crops or consider alternative markets`;
  }
  if (demand < 0.7) {
    return `Low demand period — hold stock if possible, or explore processing options`;
  }
  return `Steady demand — maintain current production levels`;
}

function generateForecastSummary(crop, forecast) {
  const avgDemand =
    forecast.reduce((sum, f) => sum + f.demandIndex, 0) / forecast.length;
  const peak = forecast.reduce((max, f) =>
    f.demandIndex > max.demandIndex ? f : max
  );
  const low = forecast.reduce((min, f) =>
    f.demandIndex < min.demandIndex ? f : min
  );

  return {
    averageDemandIndex: Math.round(avgDemand),
    peakMonth: peak.month,
    peakDemand: peak.demandIndex,
    lowMonth: low.month,
    lowDemand: low.demandIndex,
    outlook:
      avgDemand > 100 ? "Strong outlook" : avgDemand > 85 ? "Moderate outlook" : "Challenging period ahead",
  };
}

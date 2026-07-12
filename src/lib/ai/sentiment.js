const CROP_SENTIMENTS = [
  {
    crop: "Maize",
    emoji: "🌽",
    sentiment: "neutral",
    confidence: 72,
    currentPrice: 45,
    trend: "stable",
    changePercent: -2,
    drivers: {
      supply: "Steady supply from North Rift harvest",
      demand: "Consistent institutional demand from millers",
      weather: "Normal rains expected, no major disruptions",
      seasonal: "Mid-season — between planting and harvest",
    },
  },
  {
    crop: "Tomatoes",
    emoji: "🍅",
    sentiment: "bullish",
    confidence: 85,
    currentPrice: 62,
    trend: "up",
    changePercent: 22,
    drivers: {
      supply: "Supply shortage in major markets",
      demand: "Strong urban and institutional demand",
      weather: "Late rains affected some growing regions",
      seasonal: "Off-season gap driving prices up",
    },
  },
  {
    crop: "Avocados",
    emoji: "🥑",
    sentiment: "bullish",
    confidence: 91,
    currentPrice: 88,
    trend: "up",
    changePercent: 18,
    drivers: {
      supply: "Limited export-quality fruit available",
      demand: "EU export demand surging — 15% increase in orders",
      weather: "Good growing conditions in highlands",
      seasonal: "Peak harvest for Hass variety",
    },
  },
  {
    crop: "Beans",
    emoji: "🫘",
    sentiment: "bearish",
    confidence: 68,
    currentPrice: 48,
    trend: "down",
    changePercent: -8,
    drivers: {
      supply: "New harvest flooding markets in major farming regions",
      demand: "Institutional buyers reducing orders",
      weather: "Favorable conditions boosted production",
      seasonal: "Harvest glut — prices temporarily depressed",
    },
  },
  {
    crop: "Kale",
    emoji: "🥬",
    sentiment: "neutral",
    confidence: 78,
    currentPrice: 30,
    trend: "stable",
    changePercent: 3,
    drivers: {
      supply: "Consistent supply from peri-urban farms",
      demand: "Steady household and restaurant demand",
      weather: "Minimal weather impact on leafy greens",
      seasonal: "Year-round production — stable market",
    },
  },
  {
    crop: "Potatoes",
    emoji: "🥔",
    sentiment: "bearish",
    confidence: 74,
    currentPrice: 34,
    trend: "down",
    changePercent: -15,
    drivers: {
      supply: "Southern growing areas harvest flooding urban markets",
      demand: "Chip manufacturers holding on existing stock",
      weather: "Good harvest despite early season rains",
      seasonal: "Peak harvest — oversupply in market",
    },
  },
  {
    crop: "Onions",
    emoji: "🧅",
    sentiment: "bullish",
    confidence: 80,
    currentPrice: 55,
    trend: "up",
    changePercent: 10,
    drivers: {
      supply: "Delayed planting in eastern regions reduced supply",
      demand: "Growing demand from food processors",
      weather: "Delayed rains disrupted planting schedules",
      seasonal: "Supply gap between harvests",
    },
  },
  {
    crop: "Tea",
    emoji: "🍵",
    sentiment: "bullish",
    confidence: 88,
    currentPrice: 520,
    trend: "up",
    changePercent: 8,
    drivers: {
      supply: "Quality leaves from highland estates",
      demand: "Strong auction performance at coastal trading centers",
      weather: "Good rainfall in tea-growing regions",
      seasonal: "Peak production season",
    },
  },
];

export function getMarketSentiment() {
  const bullishCount = CROP_SENTIMENTS.filter((c) => c.sentiment === "bullish").length;
  const bearishCount = CROP_SENTIMENTS.filter((c) => c.sentiment === "bearish").length;
  const neutralCount = CROP_SENTIMENTS.filter((c) => c.sentiment === "neutral").length;

  let overallSentiment = "neutral";
  let confidence = 65;
  if (bullishCount > bearishCount + 1) {
    overallSentiment = "bullish";
    confidence = 76;
  } else if (bearishCount > bullishCount + 1) {
    overallSentiment = "bearish";
    confidence = 70;
  } else if (bullishCount > bearishCount) {
    overallSentiment = "bullish";
    confidence = 68;
  } else if (bearishCount > bullishCount) {
    overallSentiment = "bearish";
    confidence = 64;
  }

  const topOpportunities = [
    {
      crop: "Tomatoes",
      emoji: "🍅",
      reason: "Supply shortage creating price surge — 22% increase this week",
      potentialGain: "+22%",
      timeframe: "1 week",
      confidence: 85,
    },
    {
      crop: "Avocados",
      emoji: "🥑",
      reason: "EU export demand at peak — premium pricing for Grade A fruit",
      potentialGain: "+18%",
      timeframe: "2 weeks",
      confidence: 91,
    },
    {
      crop: "Onions",
      emoji: "🧅",
      reason: "Supply gap from delayed planting — prices climbing steadily",
      potentialGain: "+10%",
      timeframe: "2 weeks",
      confidence: 80,
    },
  ];

  const topRisks = [
    {
      crop: "Potatoes",
      emoji: "🥔",
      reason: "Market oversupply from southern growing areas harvest — prices falling sharply",
      potentialLoss: "-15%",
      timeframe: "1 week",
      severity: "high",
    },
    {
      crop: "Beans",
      emoji: "🫘",
      reason: "Harvest season glut depressing prices across major growing regions",
      potentialLoss: "-8%",
      timeframe: "2 weeks",
      severity: "medium",
    },
    {
      crop: "Maize",
      emoji: "🌽",
      reason: "North Rift harvest about to start — expect price pressure",
      potentialLoss: "-5%",
      timeframe: "3 weeks",
      severity: "low",
    },
  ];

  const weeklyTrend = [
    { day: "Mon", index: 105 },
    { day: "Tue", index: 108 },
    { day: "Wed", index: 112 },
    { day: "Thu", index: 110 },
    { day: "Fri", index: 115 },
    { day: "Sat", index: 118 },
    { day: "Sun", index: 114 },
  ];

  return {
    overallSentiment,
    confidence,
    cropSentiments: CROP_SENTIMENTS,
    topOpportunities,
    topRisks,
    weeklyTrend,
    summary: `The agricultural market is showing ${overallSentiment} signals this week with ${confidence}% confidence. ${bullishCount} crops trending up, ${bearishCount} trending down, ${neutralCount} stable. Key drivers include supply shortages in tomatoes, strong export demand for avocados, and harvest-season pressure on potatoes and beans.`,
    lastUpdated: new Date().toISOString(),
  };
}

const ALERT_TEMPLATES = {
  maize: [
    {
      type: "price_drop",
      urgency: "critical",
      message: "Maize prices expected to drop 12% by Friday due to harvest season starting in North Rift.",
      expectedChange: -12,
      timeframe: "5 days",
      actionSuggestion: "Sell your stock now before prices drop further.",
    },
    {
      type: "bulk_demand",
      urgency: "opportunity",
      message: "Major market millers seeking bulk maize orders (500kg+). Premium pricing available for Grade A.",
      expectedChange: 8,
      timeframe: "2 weeks",
      actionSuggestion: "List bulk quantities to capture premium pricing.",
    },
  ],
  tomatoes: [
    {
      type: "shortage",
      urgency: "critical",
      message: "Tomato supply shortage in urban markets — prices up 22% this week. Great time to list your stock.",
      expectedChange: 22,
      timeframe: "1 week",
      actionSuggestion: "List immediately to capitalize on supply gap.",
    },
    {
      type: "seasonal",
      urgency: "info",
      message: "Tomato planting season for next cycle starts in 6 weeks. Plan your seedling orders now.",
      expectedChange: 0,
      timeframe: "6 weeks",
      actionSuggestion: "Order seedlings early to secure best varieties.",
    },
  ],
  avocados: [
    {
      type: "export_demand",
      urgency: "opportunity",
      message: "Avocado export demand surging — prices up 18% this week. EU buyers actively sourcing.",
      expectedChange: 18,
      timeframe: "1 week",
      actionSuggestion: "Ensure export-grade quality. List on the platform now.",
    },
  ],
  beans: [
    {
      type: "bulk_opportunity",
      urgency: "opportunity",
      message: "Bean buyers looking for bulk orders — list 200kg+ for premium pricing from institutional buyers.",
      expectedChange: 5,
      timeframe: "2 weeks",
      actionSuggestion: "Bundle stock into 200kg+ lots for better deals.",
    },
  ],
  kale: [
    {
      type: "demand_surge",
      urgency: "info",
      message: "Kale demand remains strong in urban markets. Consistent pricing expected through the month.",
      expectedChange: 2,
      timeframe: "1 month",
      actionSuggestion: "Maintain steady supply for recurring buyer relationships.",
    },
  ],
  potatoes: [
    {
      type: "price_drop",
      urgency: "critical",
      message: "Potato prices dropping 15% as southern growing regions harvest floods urban markets.",
      expectedChange: -15,
      timeframe: "1 week",
      actionSuggestion: "Sell before the harvest glut reaches your area.",
    },
  ],
  onions: [
    {
      type: "opportunity",
      urgency: "opportunity",
      message: "Onion prices climbing due to delayed planting in eastern farming areas. Expected 10% increase next 2 weeks.",
      expectedChange: 10,
      timeframe: "2 weeks",
      actionSuggestion: "Hold stock for 1-2 weeks for better prices.",
    },
  ],
  mangoes: [
    {
      type: "seasonal",
      urgency: "info",
      message: "Mango season starting on the coast. Prices will peak in December. Plan harvest timing.",
      expectedChange: 15,
      timeframe: "2 months",
      actionSuggestion: "Prepare cold storage for peak season.",
    },
  ],
  cabbage: [
    {
      type: "stable",
      urgency: "info",
      message: "Cabbage prices stable at $1.50-2.10/kg. Steady demand from hotels and supermarkets.",
      expectedChange: 0,
      timeframe: "1 month",
      actionSuggestion: "Secure standing orders with consistent buyers.",
    },
  ],
  tea: [
    {
      type: "auction",
      urgency: "opportunity",
      message: "Regional tea auction prices up 8% this month. Premium grades seeing strong demand.",
      expectedChange: 8,
      timeframe: "1 month",
      actionSuggestion: "Focus on quality processing for premium auction grades.",
    },
  ],
  coffee: [
    {
      type: "export",
      urgency: "opportunity",
      message: "Specialty coffee demand from EU roasters increasing. Prices for AA grade up 12%.",
      expectedChange: 12,
      timeframe: "2 weeks",
      actionSuggestion: "Ensure proper sorting and grading for specialty market.",
    },
  ],
};

const GENERIC_ALERTS = [
  {
    crop: "general",
    type: "platform",
    urgency: "info",
    message: "AI Patanisho matched 147 new buyers this week. Update your listings to get noticed.",
    expectedChange: 0,
    timeframe: "1 week",
    actionSuggestion: "Refresh your listing photos and descriptions.",
  },
  {
    crop: "general",
    type: "weather",
    urgency: "critical",
    message: "Long rains expected to start early in major farming regions. Prepare fields and secure inputs.",
    expectedChange: 0,
    timeframe: "2 weeks",
    actionSuggestion: "Stock up on seeds and fertilizers before demand spikes.",
  },
];

function generateAlert(crop, template, role) {
  const roleAction =
    role === "buyer"
      ? template.actionSuggestion.replace("List", "Buy").replace("sell your stock", "stock up now").replace("list", "source")
      : template.actionSuggestion;

  return {
    id: `alert-${crop}-${template.type}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    crop,
    type: template.type,
    message: template.message,
    urgency: template.urgency,
    expectedChange: template.expectedChange,
    timeframe: template.timeframe,
    actionSuggestion: roleAction,
    timestamp: new Date().toISOString(),
  };
}

export function generatePriceAlerts(userCrops = ["maize", "tomatoes", "beans"], role = "farmer") {
  const alerts = [];

  const cropsToCheck = userCrops.length > 0 ? userCrops : ["maize", "tomatoes", "beans", "kale"];

  for (const crop of cropsToCheck) {
    const templates = ALERT_TEMPLATES[crop.toLowerCase()];
    if (templates) {
      for (const template of templates) {
        alerts.push(generateAlert(crop, template, role));
      }
    }
  }

  const genericCount = role === "farmer" ? 2 : 1;
  for (let i = 0; i < genericCount; i++) {
    if (GENERIC_ALERTS[i]) {
      alerts.push({
        ...GENERIC_ALERTS[i],
        id: `alert-generic-${i}-${Date.now()}`,
        timestamp: new Date().toISOString(),
      });
    }
  }

  alerts.sort((a, b) => {
    const urgencyOrder = { critical: 0, opportunity: 1, info: 2 };
    return (urgencyOrder[a.urgency] || 2) - (urgencyOrder[b.urgency] || 2);
  });

  return alerts;
}

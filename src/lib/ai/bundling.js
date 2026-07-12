const BUNDLE_TEMPLATES = [
  {
    name: "Weekly Salad Bundle",
    items: [
      { crop: "Kale", quantity: 10, unit: "bunches", unitPrice: 30 },
      { crop: "Tomatoes", quantity: 5, unit: "kg", unitPrice: 60 },
      { crop: "Onions", quantity: 3, unit: "kg", unitPrice: 50 },
    ],
    savingsPercent: 11,
    tag: "Popular",
  },
  {
    name: "Restaurant Starter Pack",
    items: [
      { crop: "Tomatoes", quantity: 50, unit: "kg", unitPrice: 58 },
      { crop: "Onions", quantity: 30, unit: "kg", unitPrice: 48 },
      { crop: "Kale", quantity: 20, unit: "bunches", unitPrice: 28 },
    ],
    savingsPercent: 9,
    tag: "Best Value",
  },
  {
    name: "Staple Grains Bundle",
    items: [
      { crop: "Maize", quantity: 100, unit: "kg", unitPrice: 42 },
      { crop: "Beans", quantity: 50, unit: "kg", unitPrice: 50 },
      { crop: "Rice", quantity: 30, unit: "kg", unitPrice: 85 },
    ],
    savingsPercent: 7,
    tag: "Bulk Deal",
  },
  {
    name: "Fresh Produce Mix",
    items: [
      { crop: "Tomatoes", quantity: 20, unit: "kg", unitPrice: 58 },
      { crop: "Kale", quantity: 15, unit: "bunches", unitPrice: 28 },
      { crop: "Spinach", quantity: 10, unit: "kg", unitPrice: 32 },
      { crop: "Cabbage", quantity: 10, unit: "kg", unitPrice: 23 },
    ],
    savingsPercent: 10,
    tag: "Fresh Pick",
  },
  {
    name: "Tuber Power Bundle",
    items: [
      { crop: "Potatoes", quantity: 80, unit: "kg", unitPrice: 38 },
      { crop: "Onions", quantity: 30, unit: "kg", unitPrice: 48 },
      { crop: "Cassava", quantity: 40, unit: "kg", unitPrice: 25 },
    ],
    savingsPercent: 8,
    tag: "Value Pack",
  },
  {
    name: "Highland Tea Bundle",
    items: [
      { crop: "Tea", quantity: 5, unit: "kg", unitPrice: 480 },
      { crop: "Potatoes", quantity: 30, unit: "kg", unitPrice: 38 },
    ],
    savingsPercent: 6,
    tag: "Premium",
  },
  {
    name: "Coastal Harvest Pack",
    items: [
      { crop: "Mangoes", quantity: 20, unit: "kg", unitPrice: 65 },
      { crop: "Coconuts", quantity: 15, unit: "pieces", unitPrice: 40 },
      { crop: "Cashews", quantity: 5, unit: "kg", unitPrice: 180 },
    ],
    savingsPercent: 12,
    tag: "Coastal",
  },
  {
    name: "Weekly Market Bundle",
    items: [
      { crop: "Maize", quantity: 25, unit: "kg", unitPrice: 42 },
      { crop: "Beans", quantity: 15, unit: "kg", unitPrice: 50 },
      { crop: "Tomatoes", quantity: 10, unit: "kg", unitPrice: 58 },
      { crop: "Kale", quantity: 8, unit: "bunches", unitPrice: 28 },
    ],
    savingsPercent: 9,
    tag: "Weekly",
  },
];

const CROSS_SELL_MAP = {
  tomatoes: ["onions", "kale", "capsicum", "cabbage"],
  onions: ["tomatoes", "potatoes", "kale", "beans"],
  kale: ["tomatoes", "spinach", "cabbage", "onions"],
  maize: ["beans", "sorghum", "millet"],
  beans: ["maize", "sorghum", "cowpeas"],
  potatoes: ["onions", "cabbage", "tomatoes"],
  avocados: ["tomatoes", "mangoes", "bananas"],
  tea: ["potatoes", "maize"],
  coffee: ["avocados", "bananas"],
  spinach: ["kale", "cabbage", "tomatoes"],
  cabbage: ["kale", "onions", "tomatoes", "spinach"],
  mangoes: ["avocados", "bananas", "coconuts"],
  rice: ["beans", "onions", "cabbage"],
  bananas: ["avocados", "mangoes", "kale"],
};

function calculateOriginalPrice(items) {
  return items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
}

function buildBundles(buyerHistory = []) {
  const bundles = [];

  for (const template of BUNDLE_TEMPLATES) {
    const originalPrice = calculateOriginalPrice(template.items);
    const savingsAmount = Math.round(originalPrice * (template.savingsPercent / 100));
    const totalPrice = originalPrice - savingsAmount;

    bundles.push({
      id: `bundle-${template.name.toLowerCase().replace(/\s+/g, "-")}`,
      name: template.name,
      items: template.items.map((item) => ({
        ...item,
        lineTotal: item.quantity * item.unitPrice,
      })),
      totalPrice,
      savings: savingsAmount,
      savingsPercent: template.savingsPercent,
      tag: template.tag,
    });
  }

  if (buyerHistory && buyerHistory.length > 0) {
    const crossSellSuggestions = [];
    const purchasedCrops = buyerHistory.map((h) => h.crop?.toLowerCase()).filter(Boolean);

    for (const crop of purchasedCrops) {
      const related = CROSS_SELL_MAP[crop] || [];
      for (const relatedCrop of related) {
        if (!purchasedCrops.includes(relatedCrop)) {
          crossSellSuggestions.push({
            from: crop,
            to: relatedCrop,
            reason: `Buyers who order ${crop} also order ${relatedCrop}`,
            discount: Math.floor(Math.random() * 6) + 5,
          });
        }
      }
    }

    const seen = new Set();
    const uniqueCrossSell = crossSellSuggestions.filter((s) => {
      const key = `${s.from}-${s.to}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    }).slice(0, 3);

    return { bundles, crossSellSuggestions: uniqueCrossSell };
  }

  return { bundles, crossSellSuggestions: [] };
}

export function getSmartBundles(buyerHistory = []) {
  return buildBundles(buyerHistory);
}

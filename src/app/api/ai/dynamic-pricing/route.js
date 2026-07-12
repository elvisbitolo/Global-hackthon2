import { NextResponse } from "next/server";
import { calculatePrice } from "@/lib/ai/pricing";

const CROP_DATABASE = {
  maize: { basePrice: 45, unit: "kg" },
  tomatoes: { basePrice: 60, unit: "kg" },
  avocados: { basePrice: 80, unit: "kg" },
  beans: { basePrice: 55, unit: "kg" },
  kale: { basePrice: 30, unit: "bunch" },
  spinach: { basePrice: 35, unit: "kg" },
  potatoes: { basePrice: 40, unit: "kg" },
  onions: { basePrice: 50, unit: "kg" },
  cabbage: { basePrice: 25, unit: "kg" },
  mangoes: { basePrice: 70, unit: "kg" },
  bananas: { basePrice: 35, unit: "kg" },
  rice: { basePrice: 90, unit: "kg" },
  tea: { basePrice: 520, unit: "kg" },
  coffee: { basePrice: 450, unit: "kg" },
  capsicum: { basePrice: 65, unit: "kg" },
};

const QUALITY_MULTIPLIER = { A: 1.3, "B+": 1.15, B: 1.0, "C+": 0.9, C: 0.75 };
const DEMAND_MULTIPLIER = { high: 1.25, medium: 1.0, low: 0.85 };

const SEASON_MULTIPLIER = {
  peak: 0.88,
  normal: 1.0,
  off: 1.18,
  shortage: 1.35,
};

export async function POST(request) {
  try {
    const { crop, basePrice, quality, quantity, season, demand } = await request.json();

    if (!crop) {
      return NextResponse.json(
        { success: false, error: "Crop type is required" },
        { status: 400 }
      );
    }

    const cropLower = crop.toLowerCase();
    const cropData = CROP_DATABASE[cropLower] || { basePrice: basePrice || 50, unit: "kg" };
    const actualBase = basePrice || cropData.basePrice;
    const qualityFactor = QUALITY_MULTIPLIER[quality] || 1.0;
    const demandFactor = DEMAND_MULTIPLIER[demand] || 1.0;
    const seasonFactor = SEASON_MULTIPLIER[season] || 1.0;
    const qty = quantity || 50;

    let bulkDiscount = 1.0;
    if (qty >= 500) bulkDiscount = 0.92;
    else if (qty >= 200) bulkDiscount = 0.95;
    else if (qty >= 100) bulkDiscount = 0.97;
    else if (qty >= 50) bulkDiscount = 0.99;

    const fairPrice = Math.round(actualBase * qualityFactor * demandFactor * seasonFactor * bulkDiscount);
    const floor = Math.round(fairPrice * 0.82);
    const ceiling = Math.round(fairPrice * 1.22);

    const factors = [
      { name: "Base Price", value: `$ ${actualBase}`, contribution: 0 },
      { name: "Quality Grade", value: quality || "B", contribution: Math.round((qualityFactor - 1) * 100) },
      { name: "Market Demand", value: demand || "medium", contribution: Math.round((demandFactor - 1) * 100) },
      { name: "Season", value: season || "normal", contribution: Math.round((seasonFactor - 1) * 100) },
      { name: "Bulk Quantity", value: `${qty} ${cropData.unit}`, contribution: Math.round((bulkDiscount - 1) * 100) },
    ];

    return NextResponse.json({
      success: true,
      pricing: {
        crop: cropLower,
        unit: cropData.unit,
        fairPrice,
        priceRange: { floor, ceiling },
        factors,
        quantity: qty,
        totalValue: fairPrice * qty,
        breakdown: {
          basePrice: actualBase,
          qualityFactor,
          demandFactor,
          seasonFactor,
          bulkDiscount,
        },
      },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Dynamic pricing calculation failed" },
      { status: 500 }
    );
  }
}

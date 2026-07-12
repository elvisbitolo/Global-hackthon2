import { NextResponse } from "next/server";
import { generatePriceAlerts } from "@/lib/ai/alerts";

export async function GET(request) {
  try {
    const role = request.nextUrl.searchParams.get("role") || "farmer";
    const cropsParam = request.nextUrl.searchParams.get("crops");
    const crops = cropsParam ? cropsParam.split(",") : ["maize", "tomatoes", "beans", "kale", "potatoes", "onions"];

    const alerts = generatePriceAlerts(crops, role);

    return NextResponse.json({ success: true, alerts });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Alert generation failed" },
      { status: 500 }
    );
  }
}

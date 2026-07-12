import { NextResponse } from "next/server";
import { generateForecast } from "@/lib/ai/forecast";

export async function GET(request) {
  try {
    const crop = request.nextUrl.searchParams.get("crop") || "maize";

    const forecast = generateForecast(crop, 6);

    return NextResponse.json({ success: true, forecast });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Forecast generation failed" },
      { status: 500 }
    );
  }
}

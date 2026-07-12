import { NextResponse } from "next/server";
import { calculatePrice } from "@/lib/ai/pricing";

export async function POST(request) {
  try {
    const { crop, quality, demandLevel, quantity } = await request.json();

    if (!crop) {
      return NextResponse.json(
        { success: false, error: "Crop type is required" },
        { status: 400 }
      );
    }

    const pricing = calculatePrice(
      crop,
      quality || "B",
      demandLevel || "medium",
      quantity || 50
    );

    return NextResponse.json({ success: true, pricing });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Pricing calculation failed" },
      { status: 500 }
    );
  }
}

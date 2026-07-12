import { NextResponse } from "next/server";
import {
  generateFarmerRecommendations,
  generateBuyerRecommendations,
} from "@/lib/ai/recommendations";

export async function POST(request) {
  try {
    const { role } = await request.json();

    let recommendations;

    if (role === "farmer") {
      recommendations = generateFarmerRecommendations(
        { crops: ["maize", "tomatoes", "avocados"] },
        [],
        []
      );
    } else if (role === "buyer") {
      recommendations = generateBuyerRecommendations(
        { frequentCrops: ["tomatoes", "kale", "beans"] },
        []
      );
    } else {
      return NextResponse.json(
        { success: false, error: "Invalid role" },
        { status: 400 }
      );
    }

    return NextResponse.json({ success: true, recommendations });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Recommendation generation failed" },
      { status: 500 }
    );
  }
}

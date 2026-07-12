import { NextResponse } from "next/server";
import { generateCropPlan } from "@/lib/ai/planner";

export async function POST(request) {
  try {
    const body = await request.json();
    const { farmSize, location, budget, experience, soilType, waterAccess } = body;

    if (!farmSize || !location) {
      return NextResponse.json(
        { success: false, error: "Farm size and location are required" },
        { status: 400 }
      );
    }

    await new Promise((resolve) => setTimeout(resolve, 1000));

    const plan = generateCropPlan({
      farmSize: farmSize || "medium",
      location: location || "Central",
      budget: budget || 100000,
      experience: experience || "beginner",
      soilType: soilType || "loam",
      waterAccess: waterAccess || "rainfed",
    });

    return NextResponse.json({ success: true, plan });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Plan generation failed" },
      { status: 500 }
    );
  }
}

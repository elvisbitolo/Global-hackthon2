import { NextResponse } from "next/server";
import { gradeProduce, simulateImageAnalysis } from "@/lib/ai/grading";

export async function POST(request) {
  try {
    const { cropType } = await request.json();

    if (!cropType) {
      return NextResponse.json(
        { success: false, error: "Crop type is required" },
        { status: 400 }
      );
    }

    await new Promise((r) => setTimeout(r, 1500));

    const analysisData = simulateImageAnalysis();
    const grade = gradeProduce(analysisData);

    return NextResponse.json({
      success: true,
      grade,
      cropType,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Grading failed. Please try again." },
      { status: 500 }
    );
  }
}

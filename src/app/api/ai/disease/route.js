import { NextResponse } from "next/server";
import { detectDisease } from "@/lib/ai/disease-db";

export async function POST(request) {
  try {
    const { cropType, symptoms, imageAnalysis } = await request.json();

    if (!cropType && !symptoms && !imageAnalysis) {
      return NextResponse.json(
        { success: false, error: "Please provide a crop type, symptoms, or image analysis" },
        { status: 400 }
      );
    }

    let analysisSymptoms = symptoms || [];

    if (imageAnalysis) {
      const simulatedLabels = [
        ...(imageAnalysis.detectedLabels || []),
        ...(imageAnalysis.colorAnalysis || []),
      ];

      if (imageAnalysis.hasYellowing) analysisSymptoms.push("yellow leaves");
      if (imageAnalysis.hasBrownSpots) analysisSymptoms.push("brown spots");
      if (imageAnalysis.hasWilting) analysisSymptoms.push("wilting");
      if (imageAnalysis.hasWhiteGrowth) analysisSymptoms.push("white fuzzy growth");
      if (imageAnalysis.hasDarkSpots) analysisSymptoms.push("dark spots");
      if (imageAnalysis.hasOrangePustules) analysisSymptoms.push("orange pustules");
      if (imageAnalysis.hasVShapedLesions) analysisSymptoms.push("V-shaped yellow lesions");
      if (imageAnalysis.hasSunkenAreas) analysisSymptoms.push("dark sunken areas on fruit");

      for (const label of simulatedLabels) {
        const lower = label.toLowerCase();
        if (lower.includes("yellow")) analysisSymptoms.push("yellow leaves");
        if (lower.includes("brown") || lower.includes("spot")) analysisSymptoms.push("brown spots");
        if (lower.includes("wilt")) analysisSymptoms.push("wilting");
        if (lower.includes("white") || lower.includes("fuzz")) analysisSymptoms.push("white fuzzy growth");
        if (lower.includes("orange") || lower.includes("rust")) analysisSymptoms.push("orange pustules");
      }

      // Enhance detection using real color distribution data
      if (imageAnalysis.colorDistribution) {
        const cd = imageAnalysis.colorDistribution;

        if (cd.green < 30 && cd.yellow > 20) {
          analysisSymptoms.push("yellow leaves");
          analysisSymptoms.push("stunted growth");
        }

        if (cd.brown > 15) {
          analysisSymptoms.push("brown spots");
        }

        if (cd.dark > 8) {
          analysisSymptoms.push("dark spots");
        }

        if (cd.orange > 10) {
          analysisSymptoms.push("orange pustules");
        }

        analysisSymptoms = [...new Set(analysisSymptoms)];
      }

      analysisSymptoms = [...new Set(analysisSymptoms)];
    }

    const result = detectDisease(cropType, analysisSymptoms);

    const healthScore = imageAnalysis?.healthScore || null;

    await new Promise((resolve) => setTimeout(resolve, 1500));

    return NextResponse.json({
      success: true,
      result: {
        ...result,
        cropType,
        analyzedSymptoms: analysisSymptoms,
        imageAnalysis: {
          healthScore,
          colorDistribution: imageAnalysis?.colorDistribution || null,
          detectedLabels: imageAnalysis?.detectedLabels || [],
        },
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Disease analysis failed. Please try again." },
      { status: 500 }
    );
  }
}

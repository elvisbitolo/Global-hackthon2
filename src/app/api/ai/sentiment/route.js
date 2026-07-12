import { NextResponse } from "next/server";
import { getMarketSentiment } from "@/lib/ai/sentiment";

export async function GET() {
  try {
    const sentiment = getMarketSentiment();

    return NextResponse.json({ success: true, sentiment });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Sentiment analysis failed" },
      { status: 500 }
    );
  }
}

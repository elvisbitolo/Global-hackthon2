import { NextResponse } from "next/server";
import { getSmartBundles } from "@/lib/ai/bundling";

export async function GET(request) {
  try {
    const historyParam = request.nextUrl.searchParams.get("history");
    let buyerHistory = [];

    if (historyParam) {
      buyerHistory = historyParam.split(",").map((crop) => ({ crop }));
    }

    const result = getSmartBundles(buyerHistory);

    return NextResponse.json({ success: true, ...result });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Bundle generation failed" },
      { status: 500 }
    );
  }
}

import { NextResponse } from "next/server";
import { matchFarmersToBuyer } from "@/lib/ai/matching";

const SAMPLE_FARMERS = [
  { id: 1, name: "James Kamau", crops: ["maize", "beans"], pricePerUnit: 42, qualityGrade: "A", reliabilityScore: 92, availableQuantity: 500, location: { lat: -0.3, lng: 36.1 }, completedOrders: 45, region: "Farming Hub" },
  { id: 2, name: "Mary Wanjiku", crops: ["tomatoes", "kale"], pricePerUnit: 55, qualityGrade: "B+", reliabilityScore: 88, availableQuantity: 200, location: { lat: -1.3, lng: 36.8 }, completedOrders: 32, region: "Metro Area" },
  { id: 3, name: "Peter Ochieng", crops: ["avocados", "mangoes"], pricePerUnit: 75, qualityGrade: "A", reliabilityScore: 95, availableQuantity: 300, location: { lat: -0.1, lng: 34.7 }, completedOrders: 58, region: "Lakeside City" },
  { id: 4, name: "Grace Njeri", crops: ["potatoes", "onions"], pricePerUnit: 38, qualityGrade: "B", reliabilityScore: 80, availableQuantity: 400, location: { lat: 0.3, lng: 35.3 }, completedOrders: 21, region: "Highland City" },
  { id: 5, name: "Joseph Mwangi", crops: ["maize", "rice"], pricePerUnit: 85, qualityGrade: "B+", reliabilityScore: 85, availableQuantity: 600, location: { lat: -2.5, lng: 40.1 }, completedOrders: 38, region: "Coastal City" },
];

export async function POST(request) {
  try {
    const body = await request.json();
    const { crop, quantity, quality, maxBudget, location } = body;

    if (!crop) {
      return NextResponse.json(
        { success: false, error: "Crop type is required" },
        { status: 400 }
      );
    }

    const matches = matchFarmersToBuyer(
      {
        crop,
        quantity: quantity || 100,
        quality: quality || "B",
        maxBudget: maxBudget || 100,
        location,
      },
      SAMPLE_FARMERS
    );

    return NextResponse.json({ success: true, matches });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Matching failed" },
      { status: 500 }
    );
  }
}

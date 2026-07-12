import { NextResponse } from "next/server";

const SAMPLE_LISTINGS = [
  { id: 1, crop: "Tomatoes", quantity: 200, unit: "kg", pricePerUnit: 60, qualityGrade: "A", status: "active", farmer: "James Kamau", location: "Farming Hub", harvestDate: "2026-07-10", description: "Fresh farm tomatoes, vine-ripened" },
  { id: 2, crop: "Maize", quantity: 500, unit: "kg", pricePerUnit: 45, qualityGrade: "B+", status: "active", farmer: "Mary Wanjiku", location: "Highland City", harvestDate: "2026-07-08", description: "Dried white maize, hybrid variety" },
  { id: 3, crop: "Avocados", quantity: 150, unit: "kg", pricePerUnit: 80, qualityGrade: "A", status: "active", farmer: "Peter Ochieng", location: "Lakeside City", harvestDate: "2026-07-11", description: "Hass avocados, export quality" },
  { id: 4, crop: "Kale", quantity: 100, unit: "bunches", pricePerUnit: 30, qualityGrade: "B", status: "active", farmer: "Grace Njeri", location: "Metro Area", harvestDate: "2026-07-12", description: "Collard greens, freshly harvested" },
  { id: 5, crop: "Beans", quantity: 300, unit: "kg", pricePerUnit: 55, qualityGrade: "B+", status: "sold", farmer: "Joseph Mwangi", location: "Coastal City", harvestDate: "2026-07-05", description: "Red kidney beans" },
  { id: 6, crop: "Potatoes", quantity: 400, unit: "kg", pricePerUnit: 40, qualityGrade: "B", status: "active", farmer: "James Kamau", location: "Farming Hub", harvestDate: "2026-07-09", description: "Irish potatoes, medium size" },
  { id: 7, crop: "Onions", quantity: 250, unit: "kg", pricePerUnit: 50, qualityGrade: "A", status: "draft", farmer: "Mary Wanjiku", location: "Farming Hub", harvestDate: "2026-07-13", description: "Red onions, well-cured" },
  { id: 8, crop: "Mangoes", quantity: 180, unit: "kg", pricePerUnit: 70, qualityGrade: "B+", status: "active", farmer: "Peter Ochieng", location: "Lakeside City", harvestDate: "2026-07-11", description: "Ngowe mangoes, ripe" },
];

export async function GET() {
  try {
    return NextResponse.json({ success: true, listings: SAMPLE_LISTINGS });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch listings" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { cropType, quantity, unit, description, pricePerUnit, qualityGrade, location, harvestDate } = body;

    if (!cropType || !quantity || !pricePerUnit) {
      return NextResponse.json(
        { success: false, error: "Crop type, quantity, and price are required" },
        { status: 400 }
      );
    }

    const newListing = {
      id: SAMPLE_LISTINGS.length + 1,
      crop: cropType,
      quantity,
      unit: unit || "kg",
      pricePerUnit,
      qualityGrade: qualityGrade || "B",
      status: "active",
      location: location || "Metro Area",
      harvestDate: harvestDate || new Date().toISOString().split("T")[0],
      description: description || "",
    };

    return NextResponse.json({ success: true, listing: newListing });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to create listing" },
      { status: 500 }
    );
  }
}

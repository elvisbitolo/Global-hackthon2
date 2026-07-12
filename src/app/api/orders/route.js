import { NextResponse } from "next/server";

const SAMPLE_ORDERS = [
  { id: "ORD-142", buyer: "Buyer #2847", farmer: "Farmer #1203", crop: "Tomatoes", quantity: 200, unit: "kg", totalAmount: 12000, status: "pending", createdAt: "2026-07-12", paymentStatus: "held_in_escrow" },
  { id: "ORD-141", buyer: "Buyer #3102", farmer: "Farmer #1187", crop: "Maize", quantity: 500, unit: "kg", totalAmount: 22500, status: "matched", createdAt: "2026-07-11", paymentStatus: "held_in_escrow" },
  { id: "ORD-140", buyer: "Buyer #2847", farmer: "Farmer #1203", crop: "Kale", quantity: 50, unit: "bunches", totalAmount: 1500, status: "in_transit", createdAt: "2026-07-10", paymentStatus: "held_in_escrow" },
  { id: "ORD-139", buyer: "Buyer #3205", farmer: "Farmer #1156", crop: "Avocados", quantity: 100, unit: "kg", totalAmount: 8000, status: "delivered", createdAt: "2026-07-08", paymentStatus: "released" },
  { id: "ORD-138", buyer: "Buyer #2847", farmer: "Farmer #1203", crop: "Beans", quantity: 150, unit: "kg", totalAmount: 8250, status: "delivered", createdAt: "2026-07-06", paymentStatus: "released" },
  { id: "ORD-137", buyer: "Buyer #3102", farmer: "Farmer #1187", crop: "Potatoes", quantity: 300, unit: "kg", totalAmount: 12000, status: "disputed", createdAt: "2026-07-05", paymentStatus: "held_in_escrow" },
];

export async function GET() {
  try {
    return NextResponse.json({ success: true, orders: SAMPLE_ORDERS });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch orders" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { buyerId, cropType, quantity, maxBudget, qualityPreference, deliveryLocation, notes } = body;

    if (!cropType || !quantity) {
      return NextResponse.json(
        { success: false, error: "Crop type and quantity are required" },
        { status: 400 }
      );
    }

    const newOrder = {
      id: `ORD-${143 + Math.floor(Math.random() * 100)}`,
      crop: cropType,
      quantity,
      maxBudget,
      qualityPreference: qualityPreference || "B",
      deliveryLocation: deliveryLocation || "Metro Area",
      notes: notes || "",
      status: "pending",
      paymentStatus: "awaiting_payment",
      createdAt: new Date().toISOString().split("T")[0],
    };

    return NextResponse.json({ success: true, order: newOrder });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to create order" },
      { status: 500 }
    );
  }
}

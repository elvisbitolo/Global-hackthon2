import { NextResponse } from "next/server";

const SAMPLE_DISPUTES = [
  {
    id: "DSP-015",
    orderId: "ORD-139",
    filedBy: "Buyer #2847",
    role: "buyer",
    category: "Quality",
    status: "open",
    filedAt: "2026-07-12",
    summary: "Received tomatoes graded as lower quality than listed. Listing showed Grade A, received appears Grade B.",
    aiSuggestion: "Based on similar disputes, recommended resolution: 20% partial refund ($24)",
    evidence: { preShipmentGrade: "A", receivedGrade: "B", priceDifference: 24 },
    timeline: [
      { action: "Dispute filed", date: "2026-07-12T10:00:00Z", by: "Buyer" },
      { action: "Under review", date: "2026-07-12T10:15:00Z", by: "Admin" },
    ],
  },
  {
    id: "DSP-014",
    orderId: "ORD-137",
    filedBy: "Buyer #3102",
    role: "buyer",
    category: "Quantity",
    status: "in_review",
    filedAt: "2026-07-08",
    summary: "Ordered 300kg potatoes but received only 270kg. Shortage of 30kg.",
    aiSuggestion: "Recommended resolution: Partial refund for 30kg at agreed rate ($12)",
    evidence: { ordered: 300, received: 270, shortage: 30, pricePerKg: 40 },
    timeline: [
      { action: "Dispute filed", date: "2026-07-08T14:00:00Z", by: "Buyer" },
      { action: "Evidence collected", date: "2026-07-09T09:00:00Z", by: "Admin" },
      { action: "Farmer notified", date: "2026-07-09T10:00:00Z", by: "Admin" },
      { action: "Under review", date: "2026-07-10T08:00:00Z", by: "Admin" },
    ],
  },
  {
    id: "DSP-013",
    orderId: "ORD-133",
    filedBy: "Farmer #1156",
    role: "farmer",
    category: "Delivery",
    status: "open",
    filedAt: "2026-07-07",
    summary: "Buyer was not available to receive delivery. Produce was left at wrong location.",
    aiSuggestion: "Recommended resolution: Delivery fee waiver for farmer ($8), warn buyer about delivery availability",
    evidence: { deliveryAttempt: true, buyerAvailable: false, deliveryAddress: "wrong" },
    timeline: [
      { action: "Dispute filed", date: "2026-07-07T16:00:00Z", by: "Farmer" },
      { action: "Under review", date: "2026-07-08T09:00:00Z", by: "Admin" },
    ],
  },
  {
    id: "DSP-012",
    orderId: "ORD-128",
    filedBy: "Buyer #3205",
    role: "buyer",
    category: "Other",
    status: "resolved",
    filedAt: "2026-07-03",
    summary: "Late delivery without prior communication. Order was 2 days late.",
    aiSuggestion: "Resolution applied: 10% discount on next order for buyer",
    resolution: "10% discount on next order issued to buyer",
    evidence: { expectedDate: "2026-07-03", actualDate: "2026-07-05", delayDays: 2 },
    timeline: [
      { action: "Dispute filed", date: "2026-07-03T18:00:00Z", by: "Buyer" },
      { action: "Under review", date: "2026-07-04T09:00:00Z", by: "Admin" },
      { action: "Resolved", date: "2026-07-05T14:00:00Z", by: "Admin" },
    ],
  },
];

export async function GET() {
  try {
    return NextResponse.json({ success: true, disputes: SAMPLE_DISPUTES });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch disputes" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const { disputeId, resolution, notes } = await request.json();

    if (!disputeId || !resolution) {
      return NextResponse.json(
        { success: false, error: "Dispute ID and resolution are required" },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      dispute: {
        id: disputeId,
        status: "resolved",
        resolution,
        notes: notes || "",
        resolvedAt: new Date().toISOString(),
      },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to resolve dispute" },
      { status: 500 }
    );
  }
}

import { NextResponse } from "next/server";

const SAMPLE_CONVERSATIONS = [
  {
    id: 1,
    participants: ["Buyer #2847", "Farmer #1203"],
    subject: "Order #139 — Quality Issue",
    lastMessage: "We're reviewing the AI grading report for this batch.",
    lastMessageAt: "2026-07-12T14:30:00Z",
    unread: 2,
    messages: [
      { id: 1, sender: "Buyer #2847", role: "buyer", content: "The tomatoes I received were not the quality shown in the listing.", timestamp: "2026-07-12T10:00:00Z" },
      { id: 2, sender: "Admin", role: "admin", content: "We're reviewing the AI grading report for this batch. Please hold.", timestamp: "2026-07-12T10:15:00Z" },
      { id: 3, sender: "Farmer #1203", role: "farmer", content: "I uploaded photos before shipping, AI grade was A.", timestamp: "2026-07-12T14:00:00Z" },
      { id: 4, sender: "Admin", role: "admin", content: "Comparing pre-shipment and received photos. Will update both parties.", timestamp: "2026-07-12T14:30:00Z" },
    ],
  },
  {
    id: 2,
    participants: ["Buyer #3102", "Farmer #1187"],
    subject: "Order #141 — Delivery Schedule",
    lastMessage: "Delivery confirmed for Wednesday morning.",
    lastMessageAt: "2026-07-12T09:00:00Z",
    unread: 0,
    messages: [
      { id: 1, sender: "Buyer #3102", role: "buyer", content: "When can we expect the maize delivery?", timestamp: "2026-07-11T16:00:00Z" },
      { id: 2, sender: "Admin", role: "admin", content: "Forwarding your query to the farmer.", timestamp: "2026-07-11T16:10:00Z" },
      { id: 3, sender: "Farmer #1187", role: "farmer", content: "Harvesting tomorrow, delivery on Wednesday morning.", timestamp: "2026-07-11T18:00:00Z" },
      { id: 4, sender: "Admin", role: "admin", content: "Delivery confirmed for Wednesday morning.", timestamp: "2026-07-12T09:00:00Z" },
    ],
  },
  {
    id: 3,
    participants: ["Buyer #3205", "Farmer #1156"],
    subject: "New Order Request — Avocados",
    lastMessage: "Request forwarded to farmer for review.",
    lastMessageAt: "2026-07-11T20:00:00Z",
    unread: 1,
    messages: [
      { id: 1, sender: "Buyer #3205", role: "buyer", content: "Looking for 200kg of Grade A avocados, weekly supply.", timestamp: "2026-07-11T19:00:00Z" },
      { id: 2, sender: "Admin", role: "admin", content: "Request forwarded to farmer for review.", timestamp: "2026-07-11T20:00:00Z" },
    ],
  },
  {
    id: 4,
    participants: ["Buyer #2847", "Farmer #1187"],
    subject: "Payment Clarification",
    lastMessage: "Payment has been released upon delivery confirmation.",
    lastMessageAt: "2026-07-10T15:00:00Z",
    unread: 0,
    messages: [
      { id: 1, sender: "Buyer #2847", role: "buyer", content: "Has the payment been released to the farmer?", timestamp: "2026-07-10T14:00:00Z" },
      { id: 2, sender: "Admin", role: "admin", content: "Payment has been released upon delivery confirmation.", timestamp: "2026-07-10T15:00:00Z" },
    ],
  },
  {
    id: 5,
    participants: ["Buyer #3102", "Farmer #1203"],
    subject: "Bulk Order Inquiry",
    lastMessage: "AI has suggested 3 matching farmers for your bulk request.",
    lastMessageAt: "2026-07-09T12:00:00Z",
    unread: 0,
    messages: [
      { id: 1, sender: "Buyer #3102", role: "buyer", content: "We need 1000kg of kale weekly for our restaurant chain.", timestamp: "2026-07-09T10:00:00Z" },
      { id: 2, sender: "Admin", role: "admin", content: "AI has suggested 3 matching farmers for your bulk request.", timestamp: "2026-07-09T12:00:00Z" },
    ],
  },
];

export async function GET() {
  try {
    return NextResponse.json({ success: true, conversations: SAMPLE_CONVERSATIONS });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch messages" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const { conversationId, message, senderRole } = await request.json();

    if (!conversationId || !message) {
      return NextResponse.json(
        { success: false, error: "Conversation ID and message are required" },
        { status: 400 }
      );
    }

    const newMessage = {
      id: Date.now(),
      sender: "Admin",
      role: senderRole || "admin",
      content: message,
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json({ success: true, message: newMessage });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to send message" },
      { status: 500 }
    );
  }
}

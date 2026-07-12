import { NextResponse } from "next/server";

const SAMPLE_MESSAGES = [
  { id: 1, senderId: "user-1", recipientId: "user-2", content: "Hello, is the maize still available?", orderId: "ORD-141", createdAt: "2026-07-12T08:00:00Z" },
  { id: 2, senderId: "user-2", recipientId: "user-1", content: "Yes, 500kg ready for dispatch.", orderId: "ORD-141", createdAt: "2026-07-12T08:30:00Z" },
  { id: 3, senderId: "admin-1", recipientId: "user-1", content: "Order confirmed. Delivery scheduled for Wednesday.", orderId: "ORD-141", createdAt: "2026-07-12T09:00:00Z" },
];

export async function GET() {
  try {
    return NextResponse.json({ success: true, messages: SAMPLE_MESSAGES });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch messages" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const { recipientId, content, orderId } = await request.json();

    if (!recipientId || !content) {
      return NextResponse.json(
        { success: false, error: "Recipient and content are required" },
        { status: 400 }
      );
    }

    const newMessage = {
      id: Date.now(),
      senderId: "current-user",
      recipientId,
      content,
      orderId: orderId || null,
      createdAt: new Date().toISOString(),
    };

    return NextResponse.json({ success: true, message: newMessage });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to send message" },
      { status: 500 }
    );
  }
}

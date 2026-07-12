import { NextResponse } from "next/server";
import { processMessage, getChatSuggestions } from "@/lib/ai/chat-engine";

export async function POST(request) {
  try {
    const body = await request.json();
    const { message, userRole } = body;

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { success: false, error: "Message is required" },
        { status: 400 }
      );
    }

    const validRoles = ["farmer", "buyer", "admin"];
    const role = validRoles.includes(userRole) ? userRole : "farmer";
    const response = processMessage(message, role);
    const suggestions = getChatSuggestions(role);

    return NextResponse.json({
      success: true,
      response,
      suggestions,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}

import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const ADMIN_SECRETS = ["PATANISHO-2026-ADMIN", "Empower-Hope-2026"];

export async function POST(request) {
  try {
    const { userId, email, fullName, secret } = await request.json();

    if (!ADMIN_SECRETS.includes(secret)) {
      return NextResponse.json(
        { success: false, error: "Invalid admin secret" },
        { status: 403 }
      );
    }

    if (!userId || !email) {
      return NextResponse.json(
        { success: false, error: "userId and email are required" },
        { status: 400 }
      );
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !serviceKey) {
      return NextResponse.json(
        { success: false, error: "Supabase service role key not configured" },
        { status: 500 }
      );
    }

    const supabase = createClient(supabaseUrl, serviceKey);

    const { error } = await supabase
      .from("PROFILE")
      .upsert(
        {
          id: userId,
          email,
          full_name: fullName || "",
          role: "admin",
        },
        { onConflict: "id" }
      );

    if (error) {
      console.error("Admin profile upsert error:", error);
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, message: "Admin profile created" });
  } catch (error) {
    console.error("Admin seed error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}

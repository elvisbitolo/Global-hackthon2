import { NextResponse } from "next/server";

const SAMPLE_USERS = [
  { id: 1, name: "James Kamau", email: "james.kamau@example.com", role: "farmer", status: "active", joinedAt: "2026-03-15", location: "Farming Hub", crops: ["maize", "beans", "potatoes"] },
  { id: 2, name: "Mary Wanjiku", email: "mary.wanjiku@example.com", role: "farmer", status: "active", joinedAt: "2026-04-02", location: "Highland City", crops: ["tomatoes", "kale", "onions"] },
  { id: 3, name: "Peter Ochieng", email: "peter.ochieng@example.com", role: "farmer", status: "active", joinedAt: "2026-02-20", location: "Lakeside City", crops: ["avocados", "mangoes"] },
  { id: 4, name: "Grace Njeri", email: "grace.njeri@example.com", role: "farmer", status: "active", joinedAt: "2026-05-10", location: "Metro Area", crops: ["kale", "spinach"] },
  { id: 5, name: "Joseph Mwangi", email: "joseph.mwangi@example.com", role: "farmer", status: "suspended", joinedAt: "2026-01-08", location: "Coastal City", crops: ["maize", "rice"] },
  { id: 6, name: "Fresh Foods Ltd", email: "orders@freshfoods.com", role: "buyer", status: "active", joinedAt: "2026-03-22", location: "Metro Area" },
  { id: 7, name: "Green Plate Restaurant", email: "procurement@greenplate.com", role: "buyer", status: "active", joinedAt: "2026-04-18", location: "Metro Area" },
  { id: 8, name: "Mama Njeri Supply", email: "info@mamanjeri.com", role: "buyer", status: "active", joinedAt: "2026-05-05", location: "Farming Hub" },
  { id: 9, name: "City Supermarkets", email: "buying@citysuper.com", role: "buyer", status: "active", joinedAt: "2026-06-01", location: "Metro Area" },
  { id: 10, name: "Admin User", email: "admin@aipatanisho.com", role: "admin", status: "active", joinedAt: "2026-01-01", location: "Metro Area" },
];

export async function GET() {
  try {
    return NextResponse.json({ success: true, users: SAMPLE_USERS });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch users" },
      { status: 500 }
    );
  }
}

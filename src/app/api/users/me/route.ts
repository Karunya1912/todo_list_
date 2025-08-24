// src/app/api/users/me/route.ts
import { connectDB } from "@/lib/config/db";
import User from "@/lib/models/userModel";
import { NextRequest, NextResponse } from "next/server";
import { getDataFromToken } from "@/lib/helpers/getDataFromToken";

connectDB();

export async function GET(request: NextRequest) {
  try {
    const userId = await getDataFromToken(request);
    const user = await User.findById(userId).select("-password");
    
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json({
      message: "User found",
      data: {
        id: user._id,
        username: user.username,
        email: user.email
      }
    });

  } catch (error: any) {
    console.error("User API error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
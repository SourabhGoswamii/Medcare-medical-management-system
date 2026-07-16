import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbconnect";
import UserModel from "@/models/user.model";
import { auth } from "@/auth";

export async function GET() {
  try {
    const session = await auth();

    if (!session || session.user.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    await dbConnect();

    // Count all users with role "doctor"
    const doctorCount = await UserModel.countDocuments({ role: "doctor" });

    return NextResponse.json(
      {
        success: true,
        count: doctorCount
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching doctor count:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch doctor count" },
      { status: 500 }
    );
  }
}
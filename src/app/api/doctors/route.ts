import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbconnect";
import UserModel from "@/models/user.model";

export async function GET() {
  try {
    await dbConnect();

    // Fetch all users with role "doctor"
    const doctors = await UserModel.find({ role: "doctor" })
      .select("uid name email specialization")
      .lean();

    return NextResponse.json(
      {
        success: true,
        doctors: doctors.map(doctor => ({
          uid: doctor.uid,
          name: doctor.name,
          email: doctor.email,
          specialization: doctor.specialization || "General Practitioner"
        }))
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching doctors:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch doctors" },
      { status: 500 }
    );
  }
}
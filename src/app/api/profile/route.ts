import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/dbconnect";
import Profile from "@/models/profile.model";   
import User from "@/models/user.model";
import { getServerSession } from "next-auth";
import { authOptions } from "../(auth)/auth/[...nextauth]/options";

// Get profile(s)
export async function GET(req: NextRequest) {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json(
        { error: "Unauthorized access" },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(req.url);
    const uid = searchParams.get("uid");

    // If uid is provided, fetch specific profile
    if (uid) {
      // Check if user has permission to view this profile
      if (session.user.role === "user" && session.user.uid !== uid) {
        return NextResponse.json(
          { error: "Unauthorized to view this profile" },
          { status: 403 }
        );
      }

      // If doctor, check if the profile belongs to their patient
      if (session.user.role === "doctor") {
        const patient = await User.findOne({ uid });
        if (!patient) {
          return NextResponse.json(
            { error: "Patient not found" },
            { status: 404 }
          );
        }
      }

      const profile = await Profile.findOne({ uid });
      if (!profile) {
        return NextResponse.json(
          { error: "Profile not found" },
          { status: 404 }
        );
      }

      return NextResponse.json({ profile }, { status: 200 });
    }

    // If no uid provided, return profiles based on role
    if (session.user.role === "admin") {
      const profiles = await Profile.find();
      return NextResponse.json({ profiles }, { status: 200 });
    } else if (session.user.role === "doctor") {
      // For doctors, fetch only their patients' profiles
      const patients = await User.find({ role: "user" });
      const patientUids = patients.map(patient => patient.uid);
      const profiles = await Profile.find({ uid: { $in: patientUids } });
      return NextResponse.json({ profiles }, { status: 200 });
    } else {
      // Users can only get their own profile
      const profile = await Profile.findOne({ uid: session.user.uid });
      return NextResponse.json({ profile }, { status: 200 });
    }
  } catch (error) {
    console.error("Error fetching profile(s):", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// Create or update profile
export async function POST(req: NextRequest) {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json(
        { error: "Unauthorized access" },
        { status: 401 }
      );
    }

    const data = await req.json();
    const { uid, ...profileData } = data;

    // Users can only create/update their own profile
    if (session.user.role === "user" && session.user.uid !== uid) {
      return NextResponse.json(
        { error: "Unauthorized to modify this profile" },
        { status: 403 }
      );
    }

    // Doctors and admins can't create profiles
    if (session.user.role !== "user") {
      return NextResponse.json(
        { error: "Only users can create/update profiles" },
        { status: 403 }
      );
    }

    const profile = await Profile.findOneAndUpdate(
      { uid: session.user.uid },
      { ...profileData },
      { new: true, upsert: true }
    );

    return NextResponse.json({ profile }, { status: 200 });
  } catch (error) {
    console.error("Error creating/updating profile:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// Delete profile
export async function DELETE(req: NextRequest) {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json(
        { error: "Unauthorized access" },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(req.url);
    const uid = searchParams.get("uid");

    if (!uid) {
      return NextResponse.json(
        { error: "User ID is required" },
        { status: 400 }
      );
    }

    // Only admin or the profile owner can delete profiles
    if (session.user.role !== "admin" && session.user.uid !== uid) {
      return NextResponse.json(
        { error: "Unauthorized to delete this profile" },
        { status: 403 }
      );
    }

    const profile = await Profile.findOneAndDelete({ uid });
    if (!profile) {
      return NextResponse.json(
        { error: "Profile not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: "Profile deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error deleting profile:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
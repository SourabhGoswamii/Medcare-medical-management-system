import { NextRequest, NextResponse } from "next/server";
import User from "@/models/user.model";
import ProfileModel from "@/models/profile.model";
import { ReportModel } from "@/models/report.model";
import dbConnect from "@/lib/dbconnect";

export async function GET(req: NextRequest) {
    try {
        const searchParams = new URL(req.url).searchParams;
        const uid = searchParams.get("uid");

        if (!uid) {
            return NextResponse.json(
                { error: "UID is required" },
                { status: 400 }
            );
        }

        await dbConnect();

        // Find user
        const user = await User.findOne({ uid }).select("-password");
        if (!user) {
            return NextResponse.json(
                { error: "User not found" },
                { status: 404 }
            );
        }

        // Find profile
        const profile = await ProfileModel.findOne({ uid });

        // Find reports
        const reports = await ReportModel.find({ uid });

        // Return all data
        return NextResponse.json({
            success: true,
            data: {
                user,
                profile,
                reports,
            }
        });

    } catch (error) {
        console.error("Search error:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}
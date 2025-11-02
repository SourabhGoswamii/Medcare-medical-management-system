import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/dbconnect";
import ReportModel from "@/models/report.model";
import crypto from "crypto";

export async function GET(request: NextRequest) {
    await dbConnect();
    try {
        const { searchParams } = new URL(request.url);
        const userId = searchParams.get("userId");
        const reportId = searchParams.get("id");

        // If reportId is provided, fetch specific report
        if (reportId) {
            const report = await ReportModel.findById(reportId);
            if (!report) {
                return NextResponse.json({
                    success: false,
                    message: "Report not found"
                }, { status: 404 });
            }
            return NextResponse.json({
                success: true,
                message: "Report fetched successfully",
                data: report
            });
        }

        // Otherwise fetch reports by user's uid
        if (!userId) {
            return NextResponse.json({
                success: false,
                message: "User ID is required"
            }, { status: 400 });
        }

        const reports = await ReportModel.find({ uid: userId });

        if (!reports || reports.length === 0) {
            return NextResponse.json({
                success: false,
                message: "No reports found for this user"
            }, { status: 404 });
        }

        return NextResponse.json({
            success: true,
            message: "Reports fetched successfully",
            data: reports
        }, { status: 200 });

    } catch (error) {
        console.error("Error fetching reports:", error);
        return NextResponse.json({
            success: false,
            message: "Internal server error"
        }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    await dbConnect();
    try {
        const body = await request.json();
        const { uid, reportName, doctorUid, type, fileUrl, issuedBy, issuedAt, validTill, notes } = body;

        if (!uid || !reportName || !doctorUid || !type || !fileUrl || !issuedBy || !issuedAt || !validTill) {
            return NextResponse.json({
                success: false,
                message: "Missing required fields"
            }, { status: 400 });
        }

        const sessionId = crypto.randomUUID();
        const newReport = await ReportModel.create({
            uid,
            reportName,
            sessionId,
            doctorUid,
            type,
            fileUrl,
            issuedBy,
            issuedAt,
            validTill,
            notes: notes || ""
        });

        return NextResponse.json({
            success: true,
            message: "Report created successfully",
            data: newReport
        }, { status: 201 });

    } catch (error) {
        console.error("Error creating report:", error);
        return NextResponse.json({
            success: false,
            message: "Internal server error"
        }, { status: 500 });
    }
}

export async function PUT(request: NextRequest) {
    await dbConnect();
    try {
        const { searchParams } = new URL(request.url);
        const reportId = searchParams.get("id");
        
        if (!reportId) {
            return NextResponse.json({
                success: false,
                message: "Report ID is required"
            }, { status: 400 });
        }

        const body = await request.json();
        const updateData = {
            reportName: body.reportName,
            type: body.type,
            fileUrl: body.fileUrl,
            issuedBy: body.issuedBy,
            issuedAt: body.issuedAt,
            validTill: body.validTill,
            notes: body.notes,
            status: body.status
        };

        const updatedReport = await ReportModel.findByIdAndUpdate(
            reportId,
            updateData,
            { new: true }
        );

        if (!updatedReport) {
            return NextResponse.json({
                success: false,
                message: "Report not found"
            }, { status: 404 });
        }

        return NextResponse.json({
            success: true,
            message: "Report updated successfully",
            data: updatedReport
        }, { status: 200 });

    } catch (error) {
        console.error("Error updating report:", error);
        return NextResponse.json({
            success: false,
            message: "Internal server error"
        }, { status: 500 });
    }
}

export async function DELETE(request: NextRequest) {
    await dbConnect();
    try {
        const { searchParams } = new URL(request.url);
        const reportId = searchParams.get("id");

        if (!reportId) {
            return NextResponse.json({
                success: false,
                message: "Report ID is required"
            }, { status: 400 });
        }

        const deletedReport = await ReportModel.findByIdAndDelete(reportId);

        if (!deletedReport) {
            return NextResponse.json({
                success: false,
                message: "Report not found"
            }, { status: 404 });
        }

        return NextResponse.json({
            success: true,
            message: "Report deleted successfully"
        }, { status: 200 });

    } catch (error) {
        console.error("Error deleting report:", error);
        return NextResponse.json({
            success: false,
            message: "Internal server error"
        }, { status: 500 });
    }
}
import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/dbconnect";
import MedicationModel from "@/models/medication.model";

export async function GET(request: NextRequest) {
    await dbConnect();
    try {
        const { searchParams } = new URL(request.url);
        const userId = searchParams.get("userId");
        const medicationId = searchParams.get("id");

        // If medicationId is provided, fetch specific medication
        if (medicationId) {
            const medication = await MedicationModel.findById(medicationId);
            if (!medication) {
                return NextResponse.json({
                    success: false,
                    message: "Medication not found"
                }, { status: 404 });
            }
            return NextResponse.json({
                success: true,
                message: "Medication fetched successfully",
                data: medication
            });
        }

        // Otherwise fetch medications by user's uid
        if (!userId) {
            return NextResponse.json({
                success: false,
                message: "User ID is required"
            }, { status: 400 });
        }

        const medications = await MedicationModel.find({ uid: userId });

        if (!medications || medications.length === 0) {
            return NextResponse.json({
                success: false,
                message: "No medications found for this user"
            }, { status: 404 });
        }

        return NextResponse.json({
            success: true,
            message: "Medications fetched successfully",
            data: medications
        }, { status: 200 });

    } catch (error) {
        console.error("Error fetching medications:", error);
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
        const { uid, doctorUid, name, dosage, frequency, duration, startDate, endDate, notes } = body;

        if (!uid || !doctorUid || !name || !dosage || !frequency || !duration || !startDate || !endDate) {
            return NextResponse.json({
                success: false,
                message: "Missing required fields"
            }, { status: 400 });
        }

        const newMedication = await MedicationModel.create({
            uid,
            doctorUid,
            name,
            dosage,
            frequency,
            duration,
            startDate,
            endDate,
            notes: notes || ""
        });

        return NextResponse.json({
            success: true,
            message: "Medication created successfully",
            data: newMedication
        }, { status: 201 });

    } catch (error) {
        console.error("Error creating medication:", error);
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
        const medicationId = searchParams.get("id");
        
        if (!medicationId) {
            return NextResponse.json({
                success: false,
                message: "Medication ID is required"
            }, { status: 400 });
        }

        const body = await request.json();
        const updateData = {
            name: body.name,
            dosage: body.dosage,
            frequency: body.frequency,
            duration: body.duration,
            startDate: body.startDate,
            endDate: body.endDate,
            notes: body.notes,
            status: body.status
        };

        const updatedMedication = await MedicationModel.findByIdAndUpdate(
            medicationId,
            updateData,
            { new: true }
        );

        if (!updatedMedication) {
            return NextResponse.json({
                success: false,
                message: "Medication not found"
            }, { status: 404 });
        }

        return NextResponse.json({
            success: true,
            message: "Medication updated successfully",
            data: updatedMedication
        }, { status: 200 });

    } catch (error) {
        console.error("Error updating medication:", error);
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
        const medicationId = searchParams.get("id");

        if (!medicationId) {
            return NextResponse.json({
                success: false,
                message: "Medication ID is required"
            }, { status: 400 });
        }

        const deletedMedication = await MedicationModel.findByIdAndDelete(medicationId);

        if (!deletedMedication) {
            return NextResponse.json({
                success: false,
                message: "Medication not found"
            }, { status: 404 });
        }

        return NextResponse.json({
            success: true,
            message: "Medication deleted successfully"
        }, { status: 200 });

    } catch (error) {
        console.error("Error deleting medication:", error);
        return NextResponse.json({
            success: false,
            message: "Internal server error"
        }, { status: 500 });
    }
}
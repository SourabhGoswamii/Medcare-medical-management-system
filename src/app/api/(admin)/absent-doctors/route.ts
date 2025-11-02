import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import dbConnect from "@/lib/dbconnect";
import UserModel from "@/models/user.model";
import Appointment from "@/models/appointment";
import { authOptions } from "../../(auth)/auth/[...nextauth]/options";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    await dbConnect();

    // Find all doctors who are marked as absent
    const absentDoctors = await UserModel.find({ 
      role: "doctor", 
      isPresent: false 
    })
      .select("uid name email image")
      .lean();

    // Get today's appointments for absent doctors
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const doctorsWithAppointments = await Promise.all(
      absentDoctors.map(async (doctor) => {
        const appointments = await Appointment.find({
          doctorUid: doctor.uid,
          dateTime: {
            $gte: today,
            $lt: tomorrow
          },
          status: { $in: ["pending", "confirmed"] }
        })
          .select("uid type dateTime patientUid reason status")
          .lean();

        // Get patient details for each appointment
        const appointmentsWithPatients = await Promise.all(
          appointments.map(async (appointment) => {
            const patient = await UserModel.findOne({ uid: appointment.patientUid })
              .select("name email")
              .lean() as any;
            
            return {
              ...appointment,
              patientName: patient?.name || "Unknown",
              patientEmail: patient?.email || ""
            };
          })
        );

        return {
          doctor: {
            uid: doctor.uid,
            name: doctor.name,
            email: doctor.email,
            image: doctor.image
          },
          appointments: appointmentsWithPatients
        };
      })
    );

    return NextResponse.json(
      {
        success: true,
        absentDoctors: doctorsWithAppointments
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching absent doctors:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch absent doctors" },
      { status: 500 }
    );
  }
}
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import dbConnect from "@/lib/dbconnect";
import UserModel from "@/models/user.model";
import Appointment from "@/models/appointment";
import MedicationModel from "@/models/medication.model";
import ReportModel from "@/models/report.model";
import ProfileModel from "@/models/profile.model";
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

    // Get current date range for today
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    // Get this week's date range
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay());
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 7);

    // Get this month's date range
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);

    // 1. User Statistics
    const totalUsers = await UserModel.countDocuments({ role: "user" });
    const totalDoctors = await UserModel.countDocuments({ role: "doctor" });
    const totalAdmins = await UserModel.countDocuments({ role: "admin" });
    const verifiedUsers = await UserModel.countDocuments({ 
      role: "user", 
      isVerified: true 
    });
    const presentDoctors = await UserModel.countDocuments({ 
      role: "doctor", 
      isPresent: true 
    });
    const absentDoctors = await UserModel.countDocuments({ 
      role: "doctor", 
      isPresent: false 
    });

    // 2. Appointment Statistics
    const totalAppointments = await Appointment.countDocuments();
    const todayAppointments = await Appointment.countDocuments({
      dateTime: { $gte: today, $lt: tomorrow }
    });
    const weekAppointments = await Appointment.countDocuments({
      dateTime: { $gte: startOfWeek, $lt: endOfWeek }
    });
    const monthAppointments = await Appointment.countDocuments({
      dateTime: { $gte: startOfMonth, $lt: endOfMonth }
    });
    const pendingAppointments = await Appointment.countDocuments({ status: "pending" });
    const confirmedAppointments = await Appointment.countDocuments({ status: "confirmed" });
    const completedAppointments = await Appointment.countDocuments({ status: "completed" });
    const cancelledAppointments = await Appointment.countDocuments({ status: "cancelled" });

    // 3. Medication Statistics
    const totalMedications = await MedicationModel.countDocuments();
    const activeMedications = await MedicationModel.countDocuments({ status: "active" });
    const completedMedications = await MedicationModel.countDocuments({ status: "completed" });

    // 4. Report Statistics
    const totalReports = await ReportModel.countDocuments();
    const validReports = await ReportModel.countDocuments({ status: "valid" });
    const expiredReports = await ReportModel.countDocuments({ status: "expired" });
    const pendingReports = await ReportModel.countDocuments({ status: "pending" });

    // 5. Profile Statistics
    const totalProfiles = await ProfileModel.countDocuments();

    // 6. Recent Appointments (Last 5)
    const recentAppointments = await Appointment.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .lean();

    const recentAppointmentsWithDetails = await Promise.all(
      recentAppointments.map(async (appointment) => {
        const doctor = await UserModel.findOne({ uid: appointment.doctorUid })
          .select("name email")
          .lean() as any;
        const patient = await UserModel.findOne({ uid: appointment.patientUid })
          .select("name email")
          .lean() as any;

        return {
          ...appointment,
          doctorName: doctor?.name || "Unknown",
          patientName: patient?.name || "Unknown",
        };
      })
    );

    // 7. Absent Doctors with Today's Appointments
    const absentDoctorsList = await UserModel.find({ 
      role: "doctor", 
      isPresent: false 
    })
      .select("uid name email image")
      .lean();

    const absentDoctorsWithAppointments = await Promise.all(
      absentDoctorsList.map(async (doctor) => {
        const appointments = await Appointment.find({
          doctorUid: doctor.uid,
          dateTime: { $gte: today, $lt: tomorrow },
          status: { $in: ["pending", "confirmed"] }
        })
          .select("uid type dateTime patientUid reason status")
          .lean();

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
          appointmentCount: appointments.length,
          appointments: appointmentsWithPatients
        };
      })
    );

    // 8. Appointment Type Distribution
    const appointmentTypes = await Appointment.aggregate([
      {
        $group: {
          _id: "$type",
          count: { $sum: 1 }
        }
      }
    ]);

    // 9. Top Doctors by Appointment Count
    const topDoctors = await Appointment.aggregate([
      {
        $group: {
          _id: "$doctorUid",
          appointmentCount: { $sum: 1 }
        }
      },
      { $sort: { appointmentCount: -1 } },
      { $limit: 5 }
    ]);

    const topDoctorsWithDetails = await Promise.all(
      topDoctors.map(async (doc) => {
        const doctor = await UserModel.findOne({ uid: doc._id })
          .select("name email image")
          .lean() as any;
        
        return {
          uid: doc._id,
          name: doctor?.name || "Unknown",
          email: doctor?.email || "",
          image: doctor?.image || "",
          appointmentCount: doc.appointmentCount
        };
      })
    );

    // 10. Recent Activity Summary
    const recentUsers = await UserModel.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select("name email role createdAt")
      .lean();

    return NextResponse.json(
      {
        success: true,
        data: {
          users: {
            total: totalUsers,
            verified: verifiedUsers,
            unverified: totalUsers - verifiedUsers
          },
          doctors: {
            total: totalDoctors,
            present: presentDoctors,
            absent: absentDoctors
          },
          admins: {
            total: totalAdmins
          },
          appointments: {
            total: totalAppointments,
            today: todayAppointments,
            thisWeek: weekAppointments,
            thisMonth: monthAppointments,
            byStatus: {
              pending: pendingAppointments,
              confirmed: confirmedAppointments,
              completed: completedAppointments,
              cancelled: cancelledAppointments
            },
            byType: appointmentTypes.reduce((acc, item) => {
              acc[item._id] = item.count;
              return acc;
            }, {} as Record<string, number>),
            recent: recentAppointmentsWithDetails
          },
          medications: {
            total: totalMedications,
            active: activeMedications,
            completed: completedMedications
          },
          reports: {
            total: totalReports,
            valid: validReports,
            expired: expiredReports,
            pending: pendingReports
          },
          profiles: {
            total: totalProfiles
          },
          absentDoctors: absentDoctorsWithAppointments,
          topDoctors: topDoctorsWithDetails,
          recentUsers: recentUsers
        }
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching overview data:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch overview data" },
      { status: 500 }
    );
  }
}
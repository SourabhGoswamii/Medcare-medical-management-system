import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbconnect';
import Appointment from '@/models/appointment';
import UserModel from '@/models/user.model';
import { getServerSession } from 'next-auth';
import { v4 as uuidv4 } from 'uuid';

// Create appointment
export async function POST(req: Request) {
    try {
        const session = await getServerSession();
        if (!session?.user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await dbConnect();
        const body = await req.json();
        const { doctorUid, patientUid, dateTime, type, reason } = body;

        if (!doctorUid || !patientUid || !dateTime || !type) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        const appointment = await Appointment.create({
            uid: uuidv4(),
            type,
            doctorUid,
            patientUid,
            dateTime: new Date(dateTime),
            reason,
            status: 'pending',
            createdAt: new Date(),
            updatedAt: new Date()
        });

        return NextResponse.json(appointment, { status: 201 });
    } catch (error) {
        console.error('Error creating appointment:', error);
        return NextResponse.json(
            { error: 'Failed to create appointment' },
            { status: 500 }
        );
    }
}

// Get appointments
export async function GET(req: Request) {
    try {
        const session = await getServerSession();
        if (!session?.user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await dbConnect();
        const { searchParams } = new URL(req.url);
        const userId = searchParams.get('userId');
        const role = searchParams.get('role');
        const upcoming = searchParams.get('upcoming');

        let query: any = {};
        if (userId && role) {
            query = role === 'doctor'
                ? { doctorUid: userId }
                : { patientUid: userId };
        }

        if (upcoming === 'true') {
            query.dateTime = { $gt: new Date() };
        }

        const appointments = await Appointment.find(query)
            .sort({ dateTime: -1 });

        // Populate doctor details for each appointment
        const appointmentsWithDetails = await Promise.all(
            appointments.map(async (appointment) => {
                const doctor = await UserModel.findOne({ uid: appointment.doctorUid });
                return {
                    ...appointment.toObject(),
                    doctorName: doctor?.name || 'Unknown',
                    doctorSpecialization: doctor?.specialization || 'General',
                };
            })
        );

        return NextResponse.json(appointmentsWithDetails);
    } catch (error) {
        console.error('Error fetching appointments:', error);
        return NextResponse.json(
            { error: 'Failed to fetch appointments' },
            { status: 500 }
        );
    }
}

// Update appointment
export async function PUT(req: Request) {
    try {
        const session = await getServerSession();
        if (!session?.user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await dbConnect();
        const body = await req.json();
        const { uid, status, reason } = body;

        if (!uid) {
            return NextResponse.json(
                { error: 'Appointment ID is required' },
                { status: 400 }
            );
        }

        const appointment = await Appointment.findOneAndUpdate(
            { uid },
            { status, reason, updatedAt: new Date() },
            { new: true }
        );

        if (!appointment) {
            return NextResponse.json(
                { error: 'Appointment not found' },
                { status: 404 }
            );
        }

        return NextResponse.json(appointment);
    } catch (error) {
        console.error('Error updating appointment:', error);
        return NextResponse.json(
            { error: 'Failed to update appointment' },
            { status: 500 }
        );
    }
}

// Delete appointment
export async function DELETE(req: Request) {
    try {
        const session = await getServerSession();
        if (!session?.user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await dbConnect();
        const { searchParams } = new URL(req.url);
        const uid = searchParams.get('uid');

        if (!uid) {
            return NextResponse.json(
                { error: 'Appointment ID is required' },
                { status: 400 }
            );
        }

        const appointment = await Appointment.findOneAndDelete({ uid });

        if (!appointment) {
            return NextResponse.json(
                { error: 'Appointment not found' },
                { status: 404 }
            );
        }

        return NextResponse.json(
            { message: 'Appointment deleted successfully' }
        );
    } catch (error) {
        console.error('Error deleting appointment:', error);
        return NextResponse.json(
            { error: 'Failed to delete appointment' },
            { status: 500 }
        );
    }
}
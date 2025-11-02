"use client"

import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BookingForm } from "./booking-form"
import { format } from "date-fns"
import { toast } from "sonner"
import { CalendarPlus, Trash2, Stethoscope } from "lucide-react"

interface Appointment {
  uid: string
  type: "checkup" | "follow-up" | "consultation" | "emergency"
  doctorUid: string
  doctorName: string
  doctorSpecialization: string
  patientUid: string
  dateTime: string
  status: "pending" | "confirmed" | "completed" | "cancelled"
  reason?: string
  notes?: string
}

interface Doctor {
  uid: string
  name: string
  email: string
  specialization: string
}

export default function AppointmentsPage() {
  const { data: session } = useSession()
  const [upcomingAppointments, setUpcomingAppointments] = useState<Appointment[]>([])
  const [pastAppointments, setPastAppointments] = useState<Appointment[]>([])
  const [doctors, setDoctors] = useState<Doctor[]>([])
  const [showBookingForm, setShowBookingForm] = useState(false)
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const fetchUpcomingAppointments = async () => {
    try {
      const response = await fetch(`/api/appointment?userId=${session?.user.uid}&role=${session?.user.role}&upcoming=true`)
      if (!response.ok) throw new Error("Failed to fetch upcoming appointments")
      const data = await response.json()
      setUpcomingAppointments(data || [])
    } catch {
      toast.error("Failed to load upcoming appointments")
    } finally {
      setIsLoading(false)
    }
  }

  const fetchPastAppointments = async () => {
    try {
      const response = await fetch(`/api/appointment?userId=${session?.user.uid}&role=${session?.user.role}`)
      if (!response.ok) throw new Error("Failed to fetch past appointments")
      const data = await response.json()
      const past = data.filter((appointment: Appointment) => new Date(appointment.dateTime) < new Date())
      setPastAppointments(past || [])
    } catch {
      toast.error("Failed to load past appointments")
    }
  }

  const fetchDoctors = async () => {
    try {
      const response = await fetch("/api/doctors")
      if (!response.ok) throw new Error("Failed to fetch doctors")
      const data = await response.json()
      setDoctors(data.doctors || [])
    } catch {
      toast.error("Failed to load doctors")
    }
  }

  useEffect(() => {
    fetchUpcomingAppointments()
    fetchPastAppointments()
    fetchDoctors()
  }, [])

  const handleCancelAppointment = async (appointmentId: string) => {
    try {
      const response = await fetch(`/api/appointment/${appointmentId}`, { method: "DELETE" })
      if (!response.ok) throw new Error("Failed to cancel appointment")
      toast.success("Appointment cancelled successfully")
      fetchUpcomingAppointments()
    } catch {
      toast.error("Failed to cancel appointment")
    }
  }

  const getStatusColor = (status: Appointment["status"]) => {
    const colors = {
      pending: "bg-yellow-100 text-yellow-800",
      confirmed: "bg-green-100 text-green-800",
      completed: "bg-blue-100 text-blue-800",
      cancelled: "bg-red-100 text-red-800",
    }
    return colors[status]
  }

  if (!session) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
        <p className="text-lg text-gray-700">Please sign in to view your appointments</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 py-10 px-6">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 via-indigo-600 to-teal-600 drop-shadow-sm">
          <Stethoscope className="inline-block mr-2 w-8 h-8 text-blue-600" />
          My Health Appointments
        </h1>
        <p className="text-gray-600 mt-2">
          Manage your upcoming visits, connect with doctors, and track your past consultations.
        </p>
      </div>

      {/* Available Doctors */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-blue-700 mb-4 border-b border-blue-200 pb-2">
          👩‍⚕️ Available Doctors
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {doctors.map((doctor) => (
            <Card
              key={doctor.uid}
              className="hover:shadow-lg hover:scale-[1.02] transition-all bg-white/80 backdrop-blur-sm rounded-xl"
            >
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-800">
                  Dr. {doctor.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="text-sm text-gray-600">{doctor.specialization}</p>
                  <p className="text-sm text-gray-500">{doctor.email}</p>
                  <Button
                    onClick={() => {
                      setSelectedDoctor(doctor)
                      setShowBookingForm(true)
                    }}
                    className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                  >
                    Book Appointment
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Upcoming Appointments */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-indigo-700 flex items-center gap-2">
          🗓 Upcoming Appointments
        </h1>
        <Button
          onClick={() => setShowBookingForm(true)}
          className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
        >
          <CalendarPlus className="w-4 h-4 mr-2" />
          Book Appointment
        </Button>
      </div>

      {showBookingForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <BookingForm
            doctors={selectedDoctor ? [selectedDoctor] : doctors}
            onClose={() => {
              setShowBookingForm(false)
              setSelectedDoctor(null)
            }}
            onSuccess={fetchUpcomingAppointments}
            userId={session.user?.uid || ""}
          />
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {isLoading ? (
          <p>Loading appointments...</p>
        ) : upcomingAppointments.length === 0 ? (
          <p className="text-gray-600">No upcoming appointments found</p>
        ) : (
          upcomingAppointments.map((appointment) => (
            <Card
              key={appointment.uid}
              className="bg-white/90 hover:shadow-lg hover:scale-[1.01] transition-all rounded-xl"
            >
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <div>
                  <CardTitle className="text-lg font-semibold text-gray-800">
                    Dr. {appointment.doctorName}
                  </CardTitle>
                  <p className="text-sm text-gray-500 capitalize">{appointment.type}</p>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                  {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                </span>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <p className="text-gray-600">{appointment.doctorSpecialization}</p>
                  <p className="text-gray-700">
                    {format(new Date(appointment.dateTime), "MMMM d, yyyy 'at' h:mm a")}
                  </p>
                  {appointment.reason && <p className="text-gray-600">{appointment.reason}</p>}
                  {appointment.status === "pending" && (
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleCancelAppointment(appointment.uid)}
                      className="mt-2"
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Cancel
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Past Appointments */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-blue-700 mb-4 border-b border-blue-200 pb-2">
          🕓 Past Appointments
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {isLoading ? (
            <p>Loading past appointments...</p>
          ) : pastAppointments.length === 0 ? (
            <p className="text-gray-600">No past appointments found</p>
          ) : (
            pastAppointments.map((appointment) => (
              <Card
                key={appointment.uid}
                className="bg-white/80 hover:shadow-lg transition-all rounded-xl"
              >
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <div>
                    <CardTitle className="text-lg font-semibold text-gray-800">
                      Dr. {appointment.doctorName}
                    </CardTitle>
                    <p className="text-sm text-gray-500 capitalize">{appointment.type}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(appointment.status)}`}>
                    {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                  </span>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <p className="text-gray-600">{appointment.doctorSpecialization}</p>
                    <p className="text-gray-700">
                      {format(new Date(appointment.dateTime), "MMMM d, yyyy 'at' h:mm a")}
                    </p>
                    {appointment.reason && <p className="text-gray-600">{appointment.reason}</p>}
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

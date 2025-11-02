"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { format } from "date-fns"
import { toast } from "sonner"
import { X } from "lucide-react"

interface Doctor {
  uid: string
  name: string
  specialization: string
}

interface BookingFormProps {
  doctors: Doctor[]
  onClose: () => void
  onSuccess: () => void
  userId: string
}

export function BookingForm({ doctors, onClose, onSuccess, userId }: BookingFormProps) {
  const [selectedDoctor, setSelectedDoctor] = useState("")
  const [appointmentDate, setAppointmentDate] = useState("")
  const [appointmentTime, setAppointmentTime] = useState("")
  const [reason, setReason] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [appointmentType, setAppointmentType] = useState("consultation")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!selectedDoctor || !appointmentDate || !appointmentTime || !appointmentType) {
      toast.error("Please fill in all required fields")
      return
    }

    const dateTime = new Date(`${appointmentDate}T${appointmentTime}`)
    if (dateTime < new Date()) {
      toast.error("Please select a future date and time")
      return
    }

    setIsSubmitting(true)
    try {
      const response = await fetch("/api/appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          doctorUid: selectedDoctor,
          patientUid: userId,
          dateTime: dateTime.toISOString(),
          type: appointmentType,
          reason,
        }),
      })

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to book appointment");
      }

      toast.success("Appointment booked successfully")
      onSuccess()
      onClose()
    } catch (error) {
      toast.error("Failed to book appointment")
    } finally {
      setIsSubmitting(false)
    }
  }

  const minDate = format(new Date(), "yyyy-MM-dd")
  const minTime = format(new Date(), "HH:mm")

  return (
    <Card className="w-full max-w-lg mx-auto relative">
      <Button
        variant="ghost"
        size="icon"
        className="absolute right-2 top-2"
        onClick={onClose}
      >
        <X className="h-4 w-4" />
      </Button>
      <CardHeader>
        <CardTitle>Book New Appointment</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Appointment Type*</label>
            <select
              value={appointmentType}
              onChange={(e) => setAppointmentType(e.target.value)}
              className="w-full p-2 border rounded-md"
              required
            >
              <option value="consultation">Consultation</option>
              <option value="checkup">Check-up</option>
              <option value="follow-up">Follow-up</option>
              <option value="emergency">Emergency</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Select Doctor*</label>
            <select
              value={selectedDoctor}
              onChange={(e) => setSelectedDoctor(e.target.value)}
              className="w-full p-2 border rounded-md"
              required
            >
              <option value="">Choose a doctor</option>
              {doctors.map((doctor) => (
                <option key={doctor.uid} value={doctor.uid}>
                  Dr. {doctor.name} - {doctor.specialization}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Date*</label>
            <Input
              type="date"
              value={appointmentDate}
              onChange={(e) => setAppointmentDate(e.target.value)}
              min={minDate}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Time*</label>
            <Input
              type="time"
              value={appointmentTime}
              onChange={(e) => setAppointmentTime(e.target.value)}
              min={appointmentDate === minDate ? minTime : undefined}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Reason for Visit</label>
            <Textarea
              value={reason}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setReason(e.target.value)}
              placeholder="Briefly describe your reason for visit"
              className="min-h-[100px]"
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Booking..." : "Book Appointment"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
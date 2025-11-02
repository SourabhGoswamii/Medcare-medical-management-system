"use client";

import { Calendar, Clock, User, FileText, CheckCircle, XCircle, AlertCircle } from "lucide-react";
import { useState } from "react";

// Hardcoded fake data for appointments
const FAKE_APPOINTMENTS = [
  {
    id: 1,
    patientName: "John Smith",
    patientId: "PAT001",
    date: "2024-11-05",
    time: "09:00 AM",
    type: "Regular Checkup",
    status: "confirmed",
    reason: "Annual physical examination",
    phone: "+1 (555) 123-4567"
  },
  {
    id: 2,
    patientName: "Emma Wilson",
    patientId: "PAT002",
    date: "2024-11-05",
    time: "10:30 AM",
    type: "Follow-up",
    status: "confirmed",
    reason: "Post-surgery checkup",
    phone: "+1 (555) 234-5678"
  },
  {
    id: 3,
    patientName: "Maria Garcia",
    patientId: "PAT003",
    date: "2024-11-05",
    time: "11:00 AM",
    type: "Consultation",
    status: "pending",
    reason: "Consultation for chronic pain management",
    phone: "+1 (555) 345-6789"
  },
  {
    id: 4,
    patientName: "Robert Brown",
    patientId: "PAT004",
    date: "2024-11-05",
    time: "02:00 PM",
    type: "Emergency",
    status: "confirmed",
    reason: "Severe headache and dizziness",
    phone: "+1 (555) 456-7890"
  },
  {
    id: 5,
    patientName: "Lisa Anderson",
    patientId: "PAT005",
    date: "2024-11-05",
    time: "03:30 PM",
    type: "Regular Checkup",
    status: "pending",
    reason: "Routine health screening",
    phone: "+1 (555) 567-8901"
  },
  {
    id: 6,
    patientName: "David Lee",
    patientId: "PAT006",
    date: "2024-11-06",
    time: "09:30 AM",
    type: "Follow-up",
    status: "confirmed",
    reason: "Blood pressure monitoring",
    phone: "+1 (555) 678-9012"
  },
  {
    id: 7,
    patientName: "Sarah Taylor",
    patientId: "PAT007",
    date: "2024-11-06",
    time: "11:00 AM",
    type: "Consultation",
    status: "pending",
    reason: "Diabetes management consultation",
    phone: "+1 (555) 789-0123"
  },
  {
    id: 8,
    patientName: "Michael Johnson",
    patientId: "PAT008",
    date: "2024-11-06",
    time: "02:30 PM",
    type: "Regular Checkup",
    status: "confirmed",
    reason: "General wellness checkup",
    phone: "+1 (555) 890-1234"
  }
];

const DAILY_STATS = {
  total: 12,
  confirmed: 7,
  pending: 4,
  completed: 1
};

export default function AppointmentPage() {
  const [selectedDate, setSelectedDate] = useState("2024-11-05");
  const [filter, setFilter] = useState("all");

  const filteredAppointments = FAKE_APPOINTMENTS.filter(apt => {
    if (filter === "all") return true;
    return apt.status === filter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800 border-green-200";
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "completed":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "cancelled":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Emergency":
        return "bg-red-50 text-red-700 border-red-200";
      case "Follow-up":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "Consultation":
        return "bg-purple-50 text-purple-700 border-purple-200";
      default:
        return "bg-green-50 text-green-700 border-green-200";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header with Statistics */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Appointment Management</h1>
          <p className="text-gray-600 mt-1">Manage your daily appointments and schedule</p>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <Calendar className="h-8 w-8 opacity-80" />
          </div>
          <p className="text-blue-100 text-sm font-medium">Total Today</p>
          <p className="text-4xl font-bold mt-2">{DAILY_STATS.total}</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <CheckCircle className="h-8 w-8 opacity-80" />
          </div>
          <p className="text-green-100 text-sm font-medium">Confirmed</p>
          <p className="text-4xl font-bold mt-2">{DAILY_STATS.confirmed}</p>
        </div>

        <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <AlertCircle className="h-8 w-8 opacity-80" />
          </div>
          <p className="text-yellow-100 text-sm font-medium">Pending</p>
          <p className="text-4xl font-bold mt-2">{DAILY_STATS.pending}</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <CheckCircle className="h-8 w-8 opacity-80" />
          </div>
          <p className="text-purple-100 text-sm font-medium">Completed</p>
          <p className="text-4xl font-bold mt-2">{DAILY_STATS.completed}</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium text-gray-700">Filter:</span>
          <div className="flex gap-2">
            {[
              { label: "All", value: "all" },
              { label: "Confirmed", value: "confirmed" },
              { label: "Pending", value: "pending" },
              { label: "Completed", value: "completed" }
            ].map((tab) => (
              <button
                key={tab.value}
                onClick={() => setFilter(tab.value)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  filter === tab.value
                    ? "bg-blue-600 text-white shadow-md"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Appointments List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200 bg-gray-50">
          <h2 className="text-xl font-bold text-gray-900">
            Today's Appointments ({filteredAppointments.length})
          </h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Patient
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Date & Time
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Reason
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredAppointments.map((appointment) => (
                <tr key={appointment.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold shadow-lg">
                        {appointment.patientName.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{appointment.patientName}</div>
                        <div className="text-sm text-gray-500">{appointment.patientId}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex flex-col">
                      <div className="flex items-center text-sm text-gray-900">
                        <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                        {appointment.date}
                      </div>
                      <div className="flex items-center text-sm text-gray-500 mt-1">
                        <Clock className="h-4 w-4 mr-2 text-gray-400" />
                        {appointment.time}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full border-2 ${getTypeColor(appointment.type)}`}>
                      {appointment.type}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900 max-w-xs truncate" title={appointment.reason}>
                      {appointment.reason}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full border-2 capitalize ${getStatusColor(appointment.status)}`}>
                      {appointment.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-3">
                    <button className="text-blue-600 hover:text-blue-900 font-semibold">View</button>
                    <button className="text-green-600 hover:text-green-900 font-semibold">Complete</button>
                    <button className="text-red-600 hover:text-red-900 font-semibold">Cancel</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredAppointments.length === 0 && (
          <div className="p-12 text-center">
            <Calendar className="h-16 w-16 mx-auto mb-4 text-gray-300" />
            <p className="text-gray-500 text-lg font-medium">No appointments found</p>
            <p className="text-gray-400 text-sm mt-2">Try adjusting your filter</p>
          </div>
        )}
      </div>
    </div>
  );
}
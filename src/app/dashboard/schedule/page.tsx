"use client";

import { Clock, Calendar, Coffee, Sun, Moon, AlertCircle, CheckCircle, XCircle } from "lucide-react";
import { useState } from "react";

// Hardcoded working hours data
const WORKING_HOURS = {
  Monday: { start: "09:00 AM", end: "05:00 PM", enabled: true },
  Tuesday: { start: "09:00 AM", end: "05:00 PM", enabled: true },
  Wednesday: { start: "09:00 AM", end: "05:00 PM", enabled: true },
  Thursday: { start: "09:00 AM", end: "05:00 PM", enabled: true },
  Friday: { start: "09:00 AM", end: "05:00 PM", enabled: true },
  Saturday: { start: "10:00 AM", end: "02:00 PM", enabled: true },
  Sunday: { start: "Closed", end: "Closed", enabled: false }
};

const BREAK_TIMES = [
  { id: 1, name: "Morning Break", start: "11:00 AM", end: "11:15 AM" },
  { id: 2, name: "Lunch Break", start: "01:00 PM", end: "02:00 PM" },
  { id: 3, name: "Evening Break", start: "03:30 PM", end: "03:45 PM" }
];

const TIME_OFF_REQUESTS = [
  {
    id: 1,
    startDate: "2024-11-15",
    endDate: "2024-11-17",
    reason: "Family vacation",
    status: "approved",
    days: 3
  },
  {
    id: 2,
    startDate: "2024-12-24",
    endDate: "2024-12-26",
    reason: "Holiday season",
    status: "pending",
    days: 3
  },
  {
    id: 3,
    startDate: "2024-11-08",
    endDate: "2024-11-08",
    reason: "Medical appointment",
    status: "approved",
    days: 1
  }
];

const WEEKLY_SCHEDULE = [
  { day: "Monday", date: "Nov 4", slots: 8, booked: 6, available: 2 },
  { day: "Tuesday", date: "Nov 5", slots: 8, booked: 7, available: 1 },
  { day: "Wednesday", date: "Nov 6", slots: 8, booked: 5, available: 3 },
  { day: "Thursday", date: "Nov 7", slots: 8, booked: 8, available: 0 },
  { day: "Friday", date: "Nov 8", slots: 8, booked: 4, available: 4 },
  { day: "Saturday", date: "Nov 9", slots: 4, booked: 3, available: 1 },
  { day: "Sunday", date: "Nov 10", slots: 0, booked: 0, available: 0 }
];

export default function SchedulePage() {
  const [selectedDay, setSelectedDay] = useState("Monday");

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-800 border-green-200";
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "rejected":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getAvailabilityColor = (available: number, total: number) => {
    const percentage = (available / total) * 100;
    if (percentage > 50) return "bg-green-500";
    if (percentage > 20) return "bg-yellow-500";
    return "bg-red-500";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Schedule Management</h1>
          <p className="text-gray-600 mt-1">Manage your working hours and availability</p>
        </div>
      </div>

      {/* Weekly Overview */}
      <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
        {WEEKLY_SCHEDULE.map((day) => (
          <div
            key={day.day}
            className={`bg-white rounded-xl shadow-sm border-2 p-4 cursor-pointer transition-all hover:shadow-md ${
              selectedDay === day.day ? "border-blue-500 shadow-lg" : "border-gray-200"
            }`}
            onClick={() => setSelectedDay(day.day)}
          >
            <div className="text-center">
              <p className="text-sm font-semibold text-gray-600">{day.day}</p>
              <p className="text-xs text-gray-500 mb-3">{day.date}</p>
              
              {day.slots > 0 ? (
                <>
                  <div className="mb-2">
                    <p className="text-2xl font-bold text-gray-900">{day.available}</p>
                    <p className="text-xs text-gray-500">Available</p>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                    <div
                      className={`h-2 rounded-full ${getAvailabilityColor(day.available, day.slots)}`}
                      style={{ width: `${(day.booked / day.slots) * 100}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-600">{day.booked}/{day.slots} booked</p>
                </>
              ) : (
                <div className="py-4">
                  <XCircle className="h-8 w-8 mx-auto text-gray-300" />
                  <p className="text-xs text-gray-400 mt-2">Closed</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Working Hours */}
        <div className="lg:col-span-2 space-y-6">
          {/* Working Hours Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-blue-600 rounded-xl">
                  <Clock className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Working Hours</h2>
                  <p className="text-sm text-gray-600">Set your weekly availability</p>
                </div>
              </div>
            </div>
            
            <div className="p-6">
              <div className="space-y-4">
                {Object.entries(WORKING_HOURS).map(([day, hours]) => (
                  <div key={day} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200 hover:bg-gray-100 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        hours.enabled ? "bg-green-100" : "bg-gray-200"
                      }`}>
                        {hours.enabled ? (
                          <CheckCircle className="h-5 w-5 text-green-600" />
                        ) : (
                          <XCircle className="h-5 w-5 text-gray-400" />
                        )}
                      </div>
                      <span className="text-sm font-semibold text-gray-900">{day}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {hours.enabled ? (
                        <>
                          <span className="px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700">
                            {hours.start}
                          </span>
                          <span className="text-gray-400">to</span>
                          <span className="px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700">
                            {hours.end}
                          </span>
                        </>
                      ) : (
                        <span className="px-4 py-2 bg-gray-200 rounded-lg text-sm font-medium text-gray-500">
                          Closed
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-6 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all">
                Update Working Hours
              </button>
            </div>
          </div>

          {/* Break Times */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-orange-50 to-amber-50">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-orange-600 rounded-xl">
                  <Coffee className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Break Times</h2>
                  <p className="text-sm text-gray-600">Scheduled breaks during the day</p>
                </div>
              </div>
            </div>
            
            <div className="p-6">
              <div className="space-y-3">
                {BREAK_TIMES.map((breakTime) => (
                  <div key={breakTime.id} className="flex items-center justify-between p-4 bg-orange-50 rounded-xl border-2 border-orange-200">
                    <div className="flex items-center gap-3">
                      <Coffee className="h-5 w-5 text-orange-600" />
                      <span className="text-sm font-semibold text-gray-900">{breakTime.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 bg-white border border-orange-300 rounded-lg text-sm font-medium text-gray-700">
                        {breakTime.start}
                      </span>
                      <span className="text-gray-400">-</span>
                      <span className="px-3 py-1 bg-white border border-orange-300 rounded-lg text-sm font-medium text-gray-700">
                        {breakTime.end}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all">
                Add New Break
              </button>
            </div>
          </div>
        </div>

        {/* Time Off Requests */}
        <div className="space-y-6">
          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
              <Sun className="h-8 w-8 opacity-80 mb-2" />
              <p className="text-purple-100 text-sm font-medium">Total Hours/Week</p>
              <p className="text-3xl font-bold mt-1">42</p>
            </div>
            <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl p-6 text-white shadow-lg">
              <Moon className="h-8 w-8 opacity-80 mb-2" />
              <p className="text-indigo-100 text-sm font-medium">Days Off</p>
              <p className="text-3xl font-bold mt-1">7</p>
            </div>
          </div>

          {/* Time Off Requests Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-green-50 to-emerald-50">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-green-600 rounded-xl">
                  <Calendar className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Time Off</h2>
                  <p className="text-sm text-gray-600">Manage your leaves</p>
                </div>
              </div>
            </div>
            
            <div className="p-6">
              <div className="space-y-3 mb-4">
                {TIME_OFF_REQUESTS.map((request) => (
                  <div key={request.id} className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{request.reason}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          {request.startDate} to {request.endDate}
                        </p>
                        <p className="text-xs text-gray-600 mt-1">
                          {request.days} {request.days === 1 ? "day" : "days"}
                        </p>
                      </div>
                      <span className={`px-3 py-1 text-xs font-bold rounded-full border-2 capitalize ${getStatusColor(request.status)}`}>
                        {request.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Request New Time Off
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="date"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                    <input
                      type="date"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div>
                  <textarea
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    rows={3}
                    placeholder="Reason for time off..."
                  ></textarea>
                </div>
                <button className="w-full px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all">
                  Submit Request
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
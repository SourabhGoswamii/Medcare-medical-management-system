"use client";

import { Card } from "@/components/ui/card";
import { BarChart3, TrendingUp, Users, Activity, Calendar, Clock, UserCheck, AlertTriangle, CheckCircle, XCircle } from "lucide-react";

// Hardcoded analytics data
const ANALYTICS_DATA = {
  overview: {
    totalPatients: 1247,
    totalDoctors: 45,
    totalAppointments: 3892,
    activeUsers: 892,
    growthRate: 12.5,
    satisfactionRate: 94.2
  },
  patientStats: {
    byGender: {
      male: 612,
      female: 598,
      other: 37
    },
    byAgeGroup: {
      "0-18": 156,
      "19-35": 423,
      "36-50": 387,
      "51-65": 198,
      "65+": 83
    },
    byBloodGroup: {
      "A+": 312,
      "A-": 89,
      "B+": 267,
      "B-": 78,
      "AB+": 145,
      "AB-": 56,
      "O+": 234,
      "O-": 66
    }
  },
  appointmentStats: {
    byMonth: {
      January: 298,
      February: 312,
      March: 345,
      April: 389,
      May: 401,
      June: 423,
      July: 456,
      August: 478,
      September: 445,
      October: 412,
      November: 389,
      December: 344
    },
    byStatus: {
      completed: 2845,
      scheduled: 567,
      cancelled: 345,
      noShow: 135
    },
    byType: {
      "General Checkup": 1234,
      "Follow-up": 987,
      "Emergency": 234,
      "Specialist": 789,
      "Laboratory": 456,
      "Radiology": 192
    }
  },
  doctorPerformance: [
    { name: "Dr. Sarah Johnson", patients: 234, rating: 4.9, specialty: "Cardiology", appointments: 312 },
    { name: "Dr. Michael Chen", patients: 198, rating: 4.8, specialty: "Neurology", appointments: 287 },
    { name: "Dr. Robert Martinez", patients: 187, rating: 4.7, specialty: "Orthopedics", appointments: 265 },
    { name: "Dr. James Taylor", patients: 176, rating: 4.9, specialty: "Pediatrics", appointments: 298 },
    { name: "Dr. David Lee", patients: 165, rating: 4.6, specialty: "Dermatology", appointments: 234 }
  ],
  revenueStats: {
    monthly: {
      January: 125000,
      February: 132000,
      March: 145000,
      April: 156000,
      May: 167000,
      June: 178000,
      July: 189000,
      August: 195000,
      September: 187000,
      October: 176000,
      November: 165000,
      December: 154000
    },
    byDepartment: {
      Cardiology: 345000,
      Neurology: 298000,
      Orthopedics: 267000,
      Pediatrics: 234000,
      Dermatology: 198000,
      Other: 156000
    }
  },
  systemUsage: {
    activeHours: {
      "08:00-10:00": 145,
      "10:00-12:00": 234,
      "12:00-14:00": 189,
      "14:00-16:00": 267,
      "16:00-18:00": 198,
      "18:00-20:00": 123
    },
    deviceBreakdown: {
      Desktop: 567,
      Mobile: 423,
      Tablet: 156
    }
  }
};

export default function AnalysisPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <div className="p-3 bg-red-100 rounded-xl">
          <BarChart3 className="h-8 w-8 text-red-600" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
          <p className="text-gray-600">Comprehensive hospital statistics and insights</p>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0 shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <Users className="h-8 w-8 opacity-80" />
            <TrendingUp className="h-5 w-5 opacity-60" />
          </div>
          <p className="text-blue-100 text-sm font-medium">Total Patients</p>
          <p className="text-4xl font-bold mt-2">{ANALYTICS_DATA.overview.totalPatients.toLocaleString()}</p>
          <p className="text-blue-100 text-sm mt-2">+{ANALYTICS_DATA.overview.growthRate}% from last month</p>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0 shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <UserCheck className="h-8 w-8 opacity-80" />
            <Activity className="h-5 w-5 opacity-60" />
          </div>
          <p className="text-purple-100 text-sm font-medium">Total Doctors</p>
          <p className="text-4xl font-bold mt-2">{ANALYTICS_DATA.overview.totalDoctors}</p>
          <p className="text-purple-100 text-sm mt-2">Across 8 departments</p>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-green-500 to-green-600 text-white border-0 shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <Calendar className="h-8 w-8 opacity-80" />
            <CheckCircle className="h-5 w-5 opacity-60" />
          </div>
          <p className="text-green-100 text-sm font-medium">Total Appointments</p>
          <p className="text-4xl font-bold mt-2">{ANALYTICS_DATA.overview.totalAppointments.toLocaleString()}</p>
          <p className="text-green-100 text-sm mt-2">Since platform launch</p>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-orange-500 to-orange-600 text-white border-0 shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <Activity className="h-8 w-8 opacity-80" />
            <TrendingUp className="h-5 w-5 opacity-60" />
          </div>
          <p className="text-orange-100 text-sm font-medium">Active Users</p>
          <p className="text-4xl font-bold mt-2">{ANALYTICS_DATA.overview.activeUsers}</p>
          <p className="text-orange-100 text-sm mt-2">{ANALYTICS_DATA.overview.satisfactionRate}% satisfaction rate</p>
        </Card>
      </div>

      {/* Patient Demographics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-6 border-2 border-blue-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Users className="h-5 w-5 text-blue-600" />
            Gender Distribution
          </h3>
          <div className="space-y-3">
            {Object.entries(ANALYTICS_DATA.patientStats.byGender).map(([gender, count]) => {
              const total = Object.values(ANALYTICS_DATA.patientStats.byGender).reduce((a, b) => a + b, 0);
              const percentage = ((count / total) * 100).toFixed(1);
              return (
                <div key={gender}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700 capitalize">{gender}</span>
                    <span className="text-sm font-bold text-gray-900">{count} ({percentage}%)</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div
                      className={`h-2.5 rounded-full ${
                        gender === 'male' ? 'bg-blue-600' :
                        gender === 'female' ? 'bg-pink-600' :
                        'bg-purple-600'
                      }`}
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card className="p-6 border-2 border-green-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Calendar className="h-5 w-5 text-green-600" />
            Age Groups
          </h3>
          <div className="space-y-3">
            {Object.entries(ANALYTICS_DATA.patientStats.byAgeGroup).map(([age, count]) => {
              const total = Object.values(ANALYTICS_DATA.patientStats.byAgeGroup).reduce((a, b) => a + b, 0);
              const percentage = ((count / total) * 100).toFixed(1);
              return (
                <div key={age}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">{age} years</span>
                    <span className="text-sm font-bold text-gray-900">{count} ({percentage}%)</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div
                      className="bg-green-600 h-2.5 rounded-full"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card className="p-6 border-2 border-red-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Activity className="h-5 w-5 text-red-600" />
            Blood Groups
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {Object.entries(ANALYTICS_DATA.patientStats.byBloodGroup).map(([blood, count]) => (
              <div key={blood} className="bg-red-50 border border-red-200 rounded-lg p-3 text-center">
                <p className="text-2xl font-bold text-red-600">{blood}</p>
                <p className="text-sm text-gray-600 font-medium">{count} patients</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Appointment Statistics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6 border-2 border-purple-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Calendar className="h-5 w-5 text-purple-600" />
            Appointment Status
          </h3>
          <div className="space-y-4">
            {Object.entries(ANALYTICS_DATA.appointmentStats.byStatus).map(([status, count]) => {
              const total = Object.values(ANALYTICS_DATA.appointmentStats.byStatus).reduce((a, b) => a + b, 0);
              const percentage = ((count / total) * 100).toFixed(1);
              const icons = {
                completed: <CheckCircle className="h-5 w-5 text-green-600" />,
                scheduled: <Clock className="h-5 w-5 text-blue-600" />,
                cancelled: <XCircle className="h-5 w-5 text-red-600" />,
                noShow: <AlertTriangle className="h-5 w-5 text-orange-600" />
              };
              return (
                <div key={status} className="flex items-center gap-3">
                  {icons[status as keyof typeof icons]}
                  <div className="flex-1">
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700 capitalize">
                        {status === 'noShow' ? 'No Show' : status}
                      </span>
                      <span className="text-sm font-bold text-gray-900">{count} ({percentage}%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div
                        className={`h-2.5 rounded-full ${
                          status === 'completed' ? 'bg-green-600' :
                          status === 'scheduled' ? 'bg-blue-600' :
                          status === 'cancelled' ? 'bg-red-600' :
                          'bg-orange-600'
                        }`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card className="p-6 border-2 border-indigo-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Activity className="h-5 w-5 text-indigo-600" />
            Appointment Types
          </h3>
          <div className="space-y-3">
            {Object.entries(ANALYTICS_DATA.appointmentStats.byType).map(([type, count]) => {
              const total = Object.values(ANALYTICS_DATA.appointmentStats.byType).reduce((a, b) => a + b, 0);
              const percentage = ((count / total) * 100).toFixed(1);
              return (
                <div key={type}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">{type}</span>
                    <span className="text-sm font-bold text-gray-900">{count} ({percentage}%)</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div
                      className="bg-indigo-600 h-2.5 rounded-full"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Monthly Trends */}
      <Card className="p-6 border-2 border-cyan-200">
        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-cyan-600" />
          Monthly Appointment Trends
        </h3>
        <div className="space-y-2">
          <div className="flex items-end justify-between h-48 gap-2">
            {Object.entries(ANALYTICS_DATA.appointmentStats.byMonth).map(([month, count]) => {
              const maxCount = Math.max(...Object.values(ANALYTICS_DATA.appointmentStats.byMonth));
              const height = (count / maxCount) * 100;
              return (
                <div key={month} className="flex-1 flex flex-col items-center group">
                  <div className="w-full bg-cyan-600 hover:bg-cyan-700 rounded-t-lg transition-all relative group-hover:shadow-lg" 
                       style={{ height: `${height}%`, minHeight: '20px' }}>
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-2 py-1 rounded text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      {count}
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 mt-2 font-medium truncate w-full text-center">
                    {month.slice(0, 3)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </Card>

      {/* Doctor Performance */}
      <Card className="p-6 border-2 border-yellow-200">
        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <UserCheck className="h-5 w-5 text-yellow-600" />
          Top Performing Doctors
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-yellow-50 border-b-2 border-yellow-200">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Rank</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Doctor</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Specialty</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Patients</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Appointments</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Rating</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {ANALYTICS_DATA.doctorPerformance.map((doctor, index) => (
                <tr key={index} className="hover:bg-yellow-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                      index === 0 ? 'bg-yellow-500' :
                      index === 1 ? 'bg-gray-400' :
                      index === 2 ? 'bg-orange-600' :
                      'bg-gray-300'
                    }`}>
                      {index + 1}
                    </div>
                  </td>
                  <td className="px-4 py-3 font-medium text-gray-900">{doctor.name}</td>
                  <td className="px-4 py-3 text-gray-600">{doctor.specialty}</td>
                  <td className="px-4 py-3 font-semibold text-blue-600">{doctor.patients}</td>
                  <td className="px-4 py-3 font-semibold text-green-600">{doctor.appointments}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-500">★</span>
                      <span className="font-bold text-gray-900">{doctor.rating}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* System Usage */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6 border-2 border-teal-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Clock className="h-5 w-5 text-teal-600" />
            Peak Usage Hours
          </h3>
          <div className="space-y-3">
            {Object.entries(ANALYTICS_DATA.systemUsage.activeHours).map(([time, count]) => {
              const maxCount = Math.max(...Object.values(ANALYTICS_DATA.systemUsage.activeHours));
              const percentage = ((count / maxCount) * 100).toFixed(1);
              return (
                <div key={time}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">{time}</span>
                    <span className="text-sm font-bold text-gray-900">{count} sessions</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div
                      className="bg-teal-600 h-2.5 rounded-full"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card className="p-6 border-2 border-pink-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Activity className="h-5 w-5 text-pink-600" />
            Device Usage
          </h3>
          <div className="space-y-4">
            {Object.entries(ANALYTICS_DATA.systemUsage.deviceBreakdown).map(([device, count]) => {
              const total = Object.values(ANALYTICS_DATA.systemUsage.deviceBreakdown).reduce((a, b) => a + b, 0);
              const percentage = ((count / total) * 100).toFixed(1);
              return (
                <div key={device} className="bg-pink-50 border-2 border-pink-200 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-lg font-bold text-gray-900">{device}</span>
                    <span className="text-2xl font-bold text-pink-600">{percentage}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-pink-600 h-3 rounded-full"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">{count} users</p>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
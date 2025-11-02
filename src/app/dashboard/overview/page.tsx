"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

// Hardcoded overview data
const OVERVIEW_DATA = {
  users: {
    total: 1247,
    verified: 1189,
    unverified: 58
  },
  doctors: {
    total: 45,
    present: 42,
    absent: 3
  },
  admins: {
    total: 5
  },
  appointments: {
    total: 3892,
    today: 28,
    thisWeek: 156,
    thisMonth: 612,
    byStatus: {
      pending: 89,
      confirmed: 234,
      completed: 3234,
      cancelled: 335
    },
    byType: {
      "General Checkup": 1234,
      "Follow-up": 987,
      "Emergency": 234,
      "Specialist": 789,
      "Laboratory": 456,
      "Radiology": 192
    },
    recent: [
      {
        uid: "APT001",
        type: "Cardiology",
        dateTime: "2024-11-02T10:00:00Z",
        status: "confirmed",
        doctorName: "Dr. Sarah Johnson",
        patientName: "John Smith"
      },
      {
        uid: "APT002",
        type: "Neurology",
        dateTime: "2024-11-02T11:30:00Z",
        status: "pending",
        doctorName: "Dr. Michael Chen",
        patientName: "Emma Wilson"
      },
      {
        uid: "APT003",
        type: "Orthopedics",
        dateTime: "2024-11-02T14:00:00Z",
        status: "confirmed",
        doctorName: "Dr. Robert Martinez",
        patientName: "Maria Garcia"
      },
      {
        uid: "APT004",
        type: "Pediatrics",
        dateTime: "2024-11-02T15:30:00Z",
        status: "completed",
        doctorName: "Dr. James Taylor",
        patientName: "Lisa Anderson"
      },
      {
        uid: "APT005",
        type: "Dermatology",
        dateTime: "2024-11-01T16:00:00Z",
        status: "completed",
        doctorName: "Dr. David Lee",
        patientName: "Robert Brown"
      }
    ]
  },
  medications: {
    total: 2345,
    active: 1876,
    completed: 469
  },
  reports: {
    total: 4521,
    valid: 3987,
    expired: 445,
    pending: 89
  },
  profiles: {
    total: 1247
  },
  absentDoctors: [
    {
      doctor: {
        uid: "DOC008",
        name: "Dr. Patricia Williams",
        email: "patricia.williams@medcare.com",
        image: "PW"
      },
      appointmentCount: 4,
      appointments: [
        {
          uid: "APT101",
          type: "Consultation",
          dateTime: "2024-11-02T09:00:00Z",
          patientUid: "PAT045",
          reason: "Annual checkup",
          status: "pending",
          patientName: "Alice Johnson",
          patientEmail: "alice.j@email.com"
        },
        {
          uid: "APT102",
          type: "Follow-up",
          dateTime: "2024-11-02T10:30:00Z",
          patientUid: "PAT056",
          reason: "Blood pressure monitoring",
          status: "confirmed",
          patientName: "Bob Martinez",
          patientEmail: "bob.m@email.com"
        },
        {
          uid: "APT103",
          type: "Emergency",
          dateTime: "2024-11-02T14:00:00Z",
          patientUid: "PAT067",
          reason: "Chest pain",
          status: "pending",
          patientName: "Carol Davis",
          patientEmail: "carol.d@email.com"
        },
        {
          uid: "APT104",
          type: "Consultation",
          dateTime: "2024-11-02T16:00:00Z",
          patientUid: "PAT078",
          reason: "Routine checkup",
          status: "confirmed",
          patientName: "Daniel Wilson",
          patientEmail: "daniel.w@email.com"
        }
      ]
    },
    {
      doctor: {
        uid: "DOC012",
        name: "Dr. Jennifer Brown",
        email: "jennifer.brown@medcare.com",
        image: "JB"
      },
      appointmentCount: 3,
      appointments: [
        {
          uid: "APT201",
          type: "Specialist",
          dateTime: "2024-11-02T11:00:00Z",
          patientUid: "PAT089",
          reason: "Skin allergy",
          status: "pending",
          patientName: "Eva Thompson",
          patientEmail: "eva.t@email.com"
        },
        {
          uid: "APT202",
          type: "Follow-up",
          dateTime: "2024-11-02T13:30:00Z",
          patientUid: "PAT090",
          reason: "Post-surgery checkup",
          status: "confirmed",
          patientName: "Frank Garcia",
          patientEmail: "frank.g@email.com"
        },
        {
          uid: "APT203",
          type: "Consultation",
          dateTime: "2024-11-02T15:00:00Z",
          patientUid: "PAT091",
          reason: "Vaccination",
          status: "pending",
          patientName: "Grace Lee",
          patientEmail: "grace.l@email.com"
        }
      ]
    },
    {
      doctor: {
        uid: "DOC015",
        name: "Dr. Christopher Anderson",
        email: "chris.anderson@medcare.com",
        image: "CA"
      },
      appointmentCount: 2,
      appointments: [
        {
          uid: "APT301",
          type: "Emergency",
          dateTime: "2024-11-02T10:00:00Z",
          patientUid: "PAT092",
          reason: "Severe headache",
          status: "pending",
          patientName: "Henry Clark",
          patientEmail: "henry.c@email.com"
        },
        {
          uid: "APT302",
          type: "Consultation",
          dateTime: "2024-11-02T14:30:00Z",
          patientUid: "PAT093",
          reason: "General checkup",
          status: "confirmed",
          patientName: "Iris Martinez",
          patientEmail: "iris.m@email.com"
        }
      ]
    }
  ],
  topDoctors: [
    {
      uid: "DOC001",
      name: "Dr. Sarah Johnson",
      email: "sarah.johnson@medcare.com",
      image: "SJ",
      appointmentCount: 312
    },
    {
      uid: "DOC002",
      name: "Dr. James Taylor",
      email: "james.taylor@medcare.com",
      image: "JT",
      appointmentCount: 298
    },
    {
      uid: "DOC003",
      name: "Dr. Michael Chen",
      email: "michael.chen@medcare.com",
      image: "MC",
      appointmentCount: 287
    },
    {
      uid: "DOC004",
      name: "Dr. Robert Martinez",
      email: "robert.martinez@medcare.com",
      image: "RM",
      appointmentCount: 265
    },
    {
      uid: "DOC005",
      name: "Dr. David Lee",
      email: "david.lee@medcare.com",
      image: "DL",
      appointmentCount: 234
    }
  ],
  recentUsers: [
    {
      name: "Alice Cooper",
      email: "alice.cooper@gmail.com",
      role: "user",
      createdAt: "2024-10-28T10:00:00Z"
    },
    {
      name: "Dr. Brandon Hall",
      email: "brandon.hall@medcare.com",
      role: "doctor",
      createdAt: "2024-10-25T14:30:00Z"
    },
    {
      name: "Catherine Moore",
      email: "catherine.moore@gmail.com",
      role: "user",
      createdAt: "2024-10-22T09:15:00Z"
    },
    {
      name: "Dr. Derek Nelson",
      email: "derek.nelson@medcare.com",
      role: "doctor",
      createdAt: "2024-10-20T11:45:00Z"
    },
    {
      name: "Emily Parker",
      email: "emily.parker@gmail.com",
      role: "user",
      createdAt: "2024-10-18T16:20:00Z"
    }
  ]
};

export default function OverviewPage() {
  const formatTime = (dateTime: string) => {
    const date = new Date(dateTime);
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const formatDate = (dateTime: string) => {
    const date = new Date(dateTime);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="space-y-6">
      {/* Main Statistics Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* Total Users */}
        <Card className="border-2 border-blue-200 hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Patients</CardTitle>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              className="h-5 w-5 text-blue-600"
            >
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
            </svg>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">{OVERVIEW_DATA.users.total}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {OVERVIEW_DATA.users.verified} verified, {OVERVIEW_DATA.users.unverified} unverified
            </p>
          </CardContent>
        </Card>

        {/* Total Doctors */}
        <Card className="border-2 border-purple-200 hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Doctors</CardTitle>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              className="h-5 w-5 text-purple-600"
            >
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-purple-600">{OVERVIEW_DATA.doctors.total}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {OVERVIEW_DATA.doctors.present} present, {OVERVIEW_DATA.doctors.absent} absent
            </p>
          </CardContent>
        </Card>

        {/* Total Appointments Today */}
        <Card className="border-2 border-green-200 hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Appointments Today</CardTitle>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              className="h-5 w-5 text-green-600"
            >
              <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
              <line x1="16" x2="16" y1="2" y2="6" />
              <line x1="8" x2="8" y1="2" y2="6" />
              <line x1="3" x2="21" y1="10" y2="10" />
            </svg>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{OVERVIEW_DATA.appointments.today}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {OVERVIEW_DATA.appointments.thisWeek} this week
            </p>
          </CardContent>
        </Card>

        {/* Total Reports */}
        <Card className="border-2 border-orange-200 hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Reports</CardTitle>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              className="h-5 w-5 text-orange-600"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-orange-600">{OVERVIEW_DATA.reports.total}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {OVERVIEW_DATA.reports.valid} valid, {OVERVIEW_DATA.reports.expired} expired
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Appointment Statistics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="border-2 border-indigo-200">
          <CardHeader>
            <CardTitle className="text-base">Appointment Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between items-center p-2 bg-yellow-50 rounded-lg">
              <span className="text-sm text-gray-700 font-medium">Pending</span>
              <span className="font-bold text-yellow-600">{OVERVIEW_DATA.appointments.byStatus.pending}</span>
            </div>
            <div className="flex justify-between items-center p-2 bg-blue-50 rounded-lg">
              <span className="text-sm text-gray-700 font-medium">Confirmed</span>
              <span className="font-bold text-blue-600">{OVERVIEW_DATA.appointments.byStatus.confirmed}</span>
            </div>
            <div className="flex justify-between items-center p-2 bg-green-50 rounded-lg">
              <span className="text-sm text-gray-700 font-medium">Completed</span>
              <span className="font-bold text-green-600">{OVERVIEW_DATA.appointments.byStatus.completed}</span>
            </div>
            <div className="flex justify-between items-center p-2 bg-red-50 rounded-lg">
              <span className="text-sm text-gray-700 font-medium">Cancelled</span>
              <span className="font-bold text-red-600">{OVERVIEW_DATA.appointments.byStatus.cancelled}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-cyan-200">
          <CardHeader>
            <CardTitle className="text-base">Medications</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between items-center p-2 bg-gray-50 rounded-lg">
              <span className="text-sm text-gray-700 font-medium">Total</span>
              <span className="font-bold text-gray-900">{OVERVIEW_DATA.medications.total}</span>
            </div>
            <div className="flex justify-between items-center p-2 bg-emerald-50 rounded-lg">
              <span className="text-sm text-gray-700 font-medium">Active</span>
              <span className="font-bold text-emerald-600">{OVERVIEW_DATA.medications.active}</span>
            </div>
            <div className="flex justify-between items-center p-2 bg-slate-50 rounded-lg">
              <span className="text-sm text-gray-700 font-medium">Completed</span>
              <span className="font-bold text-slate-600">{OVERVIEW_DATA.medications.completed}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-pink-200">
          <CardHeader>
            <CardTitle className="text-base">System Statistics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between items-center p-2 bg-purple-50 rounded-lg">
              <span className="text-sm text-gray-700 font-medium">Total Appointments</span>
              <span className="font-bold text-purple-600">{OVERVIEW_DATA.appointments.total}</span>
            </div>
            <div className="flex justify-between items-center p-2 bg-teal-50 rounded-lg">
              <span className="text-sm text-gray-700 font-medium">User Profiles</span>
              <span className="font-bold text-teal-600">{OVERVIEW_DATA.profiles.total}</span>
            </div>
            <div className="flex justify-between items-center p-2 bg-rose-50 rounded-lg">
              <span className="text-sm text-gray-700 font-medium">Administrators</span>
              <span className="font-bold text-rose-600">{OVERVIEW_DATA.admins.total}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Absent Doctors Section */}
      {OVERVIEW_DATA.absentDoctors.length > 0 && (
        <div className="space-y-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-gray-900">Absent Doctors & Their Appointments</h2>
            <p className="text-muted-foreground">
              Doctors who are absent today and their scheduled appointments
            </p>
          </div>

          <div className="grid gap-4">
            {OVERVIEW_DATA.absentDoctors.map((absentDoctor) => (
              <Card key={absentDoctor.doctor.uid} className="border-2 border-orange-200 bg-orange-50/30">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="h-14 w-14 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-lg">
                        <span className="text-xl font-bold text-white">
                          {absentDoctor.doctor.image}
                        </span>
                      </div>
                      <div>
                        <CardTitle className="text-lg">{absentDoctor.doctor.name}</CardTitle>
                        <CardDescription>{absentDoctor.doctor.email}</CardDescription>
                      </div>
                    </div>
                    <div className="px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm font-bold border-2 border-orange-300">
                      {absentDoctor.appointmentCount} appointments today
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {absentDoctor.appointments.length > 0 ? (
                    <div className="space-y-2">
                      {absentDoctor.appointments.map((appointment) => (
                        <div 
                          key={appointment.uid} 
                          className="flex items-center justify-between p-4 bg-white border-2 border-orange-100 rounded-xl hover:shadow-md transition-shadow"
                        >
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-bold text-gray-900">{appointment.patientName}</span>
                              <span className="px-3 py-1 text-xs rounded-full bg-orange-100 text-orange-700 font-semibold border border-orange-200">
                                {appointment.type}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground">{appointment.patientEmail}</p>
                            {appointment.reason && (
                              <p className="text-sm text-gray-700 mt-1 font-medium">
                                Reason: {appointment.reason}
                              </p>
                            )}
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-lg text-gray-900">{formatTime(appointment.dateTime)}</p>
                            <p className={`text-xs font-semibold capitalize px-2 py-1 rounded-full mt-1 ${
                              appointment.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                              'bg-yellow-100 text-yellow-700'
                            }`}>
                              {appointment.status}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">No appointments scheduled for today</p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Top Doctors by Appointments */}
      {OVERVIEW_DATA.topDoctors.length > 0 && (
        <Card className="border-2 border-yellow-200">
          <CardHeader>
            <CardTitle>Top Doctors by Appointments</CardTitle>
            <CardDescription>Most active doctors based on appointment count</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {OVERVIEW_DATA.topDoctors.map((doctor, index) => (
                <div key={doctor.uid} className="flex items-center justify-between p-4 bg-gradient-to-r from-yellow-50 to-amber-50 border-2 border-yellow-100 rounded-xl hover:shadow-md transition-all">
                  <div className="flex items-center space-x-4">
                    <div className={`h-12 w-12 rounded-full flex items-center justify-center font-bold text-white shadow-lg ${
                      index === 0 ? 'bg-gradient-to-br from-yellow-400 to-yellow-600' :
                      index === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-500' :
                      index === 2 ? 'bg-gradient-to-br from-orange-400 to-orange-600' :
                      'bg-gradient-to-br from-blue-400 to-blue-600'
                    }`}>
                      {index + 1}
                    </div>
                    <div className="h-12 w-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg">
                      <span className="text-lg font-bold text-white">
                        {doctor.image}
                      </span>
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{doctor.name}</p>
                      <p className="text-sm text-muted-foreground">{doctor.email}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-2xl text-yellow-600">{doctor.appointmentCount}</p>
                    <p className="text-xs text-muted-foreground">appointments</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recent Appointments */}
      {OVERVIEW_DATA.appointments.recent.length > 0 && (
        <Card className="border-2 border-blue-200">
          <CardHeader>
            <CardTitle>Recent Appointments</CardTitle>
            <CardDescription>Latest 5 appointments in the system</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {OVERVIEW_DATA.appointments.recent.map((appointment) => (
                <div 
                  key={appointment.uid} 
                  className="flex items-center justify-between p-4 bg-blue-50/50 border-2 border-blue-100 rounded-xl hover:shadow-md transition-all"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-gray-900">{appointment.patientName}</span>
                      <span className="text-gray-400">→</span>
                      <span className="text-gray-700 font-medium">{appointment.doctorName}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="px-3 py-1 text-xs rounded-full bg-blue-100 text-blue-700 font-semibold border border-blue-200">
                        {appointment.type}
                      </span>
                      <span className="text-xs text-muted-foreground font-medium">
                        {formatDate(appointment.dateTime)} at {formatTime(appointment.dateTime)}
                      </span>
                    </div>
                  </div>
                  <span className={`px-3 py-1 text-xs rounded-full font-bold border-2 ${
                    appointment.status === 'confirmed' ? 'bg-green-100 text-green-700 border-green-200' :
                    appointment.status === 'pending' ? 'bg-yellow-100 text-yellow-700 border-yellow-200' :
                    appointment.status === 'completed' ? 'bg-blue-100 text-blue-700 border-blue-200' :
                    'bg-red-100 text-red-700 border-red-200'
                  }`}>
                    {appointment.status}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recent Users */}
      {OVERVIEW_DATA.recentUsers.length > 0 && (
        <Card className="border-2 border-green-200">
          <CardHeader>
            <CardTitle>Recently Registered Users</CardTitle>
            <CardDescription>Latest users who joined the system</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {OVERVIEW_DATA.recentUsers.map((user, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-green-50/50 border-2 border-green-100 rounded-xl hover:shadow-md transition-all">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white font-bold shadow-lg">
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{user.name}</p>
                      <p className="text-sm text-muted-foreground">{user.email}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`px-3 py-1 text-xs rounded-full font-bold border-2 ${
                      user.role === 'doctor' ? 'bg-purple-100 text-purple-700 border-purple-200' :
                      user.role === 'admin' ? 'bg-red-100 text-red-700 border-red-200' :
                      'bg-gray-100 text-gray-700 border-gray-200'
                    }`}>
                      {user.role}
                    </span>
                    <p className="text-xs text-muted-foreground mt-1 font-medium">
                      {formatDate(user.createdAt)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

"use client";

import { Users, UserPlus, Search, Filter, Mail, Phone, CheckCircle, XCircle, Calendar } from "lucide-react";
import { useState } from "react";

// Hardcoded user data
const FAKE_USERS = [
  {
    id: "USR001",
    name: "Dr. Sarah Johnson",
    email: "sarah.johnson@medcare.com",
    role: "doctor",
    phone: "+1 (555) 123-4567",
    verified: true,
    joinedDate: "2024-01-15",
    department: "Cardiology",
    status: "active",
    image: "SJ"
  },
  {
    id: "USR002",
    name: "John Smith",
    email: "john.smith@gmail.com",
    role: "user",
    phone: "+1 (555) 234-5678",
    verified: true,
    joinedDate: "2024-02-20",
    department: "N/A",
    status: "active",
    image: "JS"
  },
  {
    id: "USR003",
    name: "Dr. Michael Chen",
    email: "michael.chen@medcare.com",
    role: "doctor",
    phone: "+1 (555) 345-6789",
    verified: true,
    joinedDate: "2024-01-10",
    department: "Neurology",
    status: "active",
    image: "MC"
  },
  {
    id: "USR004",
    name: "Emma Wilson",
    email: "emma.wilson@gmail.com",
    role: "user",
    phone: "+1 (555) 456-7890",
    verified: false,
    joinedDate: "2024-03-05",
    department: "N/A",
    status: "pending",
    image: "EW"
  },
  {
    id: "USR005",
    name: "Dr. Robert Martinez",
    email: "robert.martinez@medcare.com",
    role: "doctor",
    phone: "+1 (555) 567-8901",
    verified: true,
    joinedDate: "2024-01-20",
    department: "Orthopedics",
    status: "active",
    image: "RM"
  },
  {
    id: "USR006",
    name: "Admin Alex Thompson",
    email: "admin@medcare.com",
    role: "admin",
    phone: "+1 (555) 678-9012",
    verified: true,
    joinedDate: "2023-12-01",
    department: "Administration",
    status: "active",
    image: "AT"
  },
  {
    id: "USR007",
    name: "Lisa Anderson",
    email: "lisa.anderson@gmail.com",
    role: "user",
    phone: "+1 (555) 789-0123",
    verified: true,
    joinedDate: "2024-02-15",
    department: "N/A",
    status: "active",
    image: "LA"
  },
  {
    id: "USR008",
    name: "Dr. James Taylor",
    email: "james.taylor@medcare.com",
    role: "doctor",
    phone: "+1 (555) 890-1234",
    verified: true,
    joinedDate: "2024-01-25",
    department: "Pediatrics",
    status: "active",
    image: "JT"
  },
  {
    id: "USR009",
    name: "Maria Garcia",
    email: "maria.garcia@gmail.com",
    role: "user",
    phone: "+1 (555) 901-2345",
    verified: false,
    joinedDate: "2024-03-10",
    department: "N/A",
    status: "pending",
    image: "MG"
  },
  {
    id: "USR010",
    name: "Dr. David Lee",
    email: "david.lee@medcare.com",
    role: "doctor",
    phone: "+1 (555) 012-3456",
    verified: true,
    joinedDate: "2024-02-01",
    department: "Dermatology",
    status: "active",
    image: "DL"
  }
];

export default function UsersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterRole, setFilterRole] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  const filteredUsers = FAKE_USERS.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = filterRole === "all" || user.role === filterRole;
    const matchesStatus = filterStatus === "all" || user.status === filterStatus;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const stats = {
    total: FAKE_USERS.length,
    doctors: FAKE_USERS.filter(u => u.role === "doctor").length,
    patients: FAKE_USERS.filter(u => u.role === "user").length,
    admins: FAKE_USERS.filter(u => u.role === "admin").length,
    verified: FAKE_USERS.filter(u => u.verified).length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-red-100 rounded-xl">
            <Users className="h-8 w-8 text-red-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
            <p className="text-gray-600">
              Manage hospital users and permissions
            </p>
          </div>
        </div>
        <button className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl transition-colors shadow-lg hover:shadow-xl">
          <UserPlus className="h-5 w-5" />
          <span className="font-medium">Add User</span>
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Total Users</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{stats.total}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Doctors</p>
              <p className="text-3xl font-bold text-purple-600 mt-1">{stats.doctors}</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <Users className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Patients</p>
              <p className="text-3xl font-bold text-green-600 mt-1">{stats.patients}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <Users className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Admins</p>
              <p className="text-3xl font-bold text-red-600 mt-1">{stats.admins}</p>
            </div>
            <div className="p-3 bg-red-100 rounded-lg">
              <Users className="h-6 w-6 text-red-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Verified</p>
              <p className="text-3xl font-bold text-emerald-600 mt-1">{stats.verified}</p>
            </div>
            <div className="p-3 bg-emerald-100 rounded-lg">
              <CheckCircle className="h-6 w-6 text-emerald-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter Bar */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="h-5 w-5 absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, email, or ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
            />
          </div>
          <select
            value={filterRole}
            onChange={(e) => setFilterRole(e.target.value)}
            className="px-4 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 outline-none focus:ring-2 focus:ring-red-500"
          >
            <option value="all">All Roles</option>
            <option value="admin">Admin</option>
            <option value="doctor">Doctor</option>
            <option value="user">Patient</option>
          </select>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 outline-none focus:ring-2 focus:ring-red-500"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="pending">Pending</option>
          </select>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">
              All Users ({filteredUsers.length})
            </h2>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Filter className="h-4 w-4" />
              <span>Filtered Results</span>
            </div>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Role
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Department
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Joined
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 rounded-full bg-gradient-to-br from-red-500 to-pink-500 flex items-center justify-center text-white font-semibold text-sm">
                        {user.image}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{user.name}</div>
                        <div className="text-sm text-gray-500">{user.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex flex-col space-y-1">
                      <div className="flex items-center text-sm text-gray-900">
                        <Mail className="h-3 w-3 mr-2 text-gray-400" />
                        {user.email}
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <Phone className="h-3 w-3 mr-2 text-gray-400" />
                        {user.phone}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      user.role === 'admin' ? 'bg-red-100 text-red-800' :
                      user.role === 'doctor' ? 'bg-purple-100 text-purple-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {user.department}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {user.verified ? (
                        <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                      ) : (
                        <XCircle className="h-5 w-5 text-yellow-500 mr-2" />
                      )}
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        user.status === 'active' ? 'bg-green-100 text-green-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {user.status}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm text-gray-500">
                      <Calendar className="h-4 w-4 mr-2" />
                      {new Date(user.joinedDate).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric', 
                        year: 'numeric' 
                      })}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button className="text-red-600 hover:text-red-900 mr-3">Edit</button>
                    <button className="text-gray-600 hover:text-gray-900">View</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredUsers.length === 0 && (
          <div className="p-12 text-center">
            <Users className="h-16 w-16 mx-auto mb-4 text-gray-300" />
            <p className="text-gray-500 text-lg font-medium">No users found</p>
            <p className="text-gray-400 text-sm mt-2">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
}

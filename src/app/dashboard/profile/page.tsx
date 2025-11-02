"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import dynamic from "next/dynamic";

// Dynamically import QRCode to avoid SSR issues
const QRCode = dynamic(() => import("react-qr-code"), {
  ssr: false,
});

export default function ProfilePage() {
  const { data: session } = useSession();
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [qrValue, setQrValue] = useState("");
  const [userImage, setUserImage] = useState<string>("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        if (session?.user?.email) {
          const response = await axios.get("/api/verify", {
            params: { uid: session.user.email },
          });
          if (response.data.success && response.data.profile) {
            setProfile(response.data.profile);
            const qrData = {
              uid: session.user.uid,
              name: session.user.name,
              gender: response.data.profile.gender,
              bloodGroup: response.data.profile.bloodGroup,
            };
            setQrValue(JSON.stringify(qrData));
          }

          // Fetch user image from session or user model
          if (session?.user?.image) {
            setUserImage(session.user.image);
          }
        }
      } catch (error) {
        toast.error("Failed to load profile data");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [session]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        Loading...
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        Profile not found
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Header with QR and Photo */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-gradient-to-r from-blue-50 to-indigo-50">
          {/* QR Code */}
          <div className="bg-white rounded-lg p-4 shadow-md">
            <div className="mx-auto w-48 h-48">
              {qrValue && (
                <QRCode
                  value={qrValue}
                  size={256}
                  style={{ height: "auto", maxWidth: "100%", width: "100%" }}
                  viewBox={`0 0 256 256`}
                />
              )}
            </div>
            <p className="text-sm text-gray-500 text-center mt-2">
              Scan for quick access to profile
            </p>
          </div>

          {/* Profile Photo */}
          <div className="bg-white rounded-lg p-4 shadow-md text-center">
            <div className="w-48 h-48 mx-auto bg-gray-200 rounded-lg overflow-hidden flex items-center justify-center">
              {userImage ? (
                <img
                  src={userImage}
                  alt="Profile"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Fallback to initials if image fails to load
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement!.innerHTML = `
                      <div class="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600">
                        <span class="text-6xl font-bold text-white">${session?.user?.name?.charAt(0).toUpperCase() || 'U'}</span>
                      </div>
                    `;
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600">
                  <span className="text-6xl font-bold text-white">
                    {session?.user?.name?.charAt(0).toUpperCase() || 'U'}
                  </span>
                </div>
              )}
            </div>
            <p className="mt-2 text-xs text-gray-500">
              {userImage ? "Profile image from your account" : "No image uploaded"}
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="p-6 space-y-6">
          {/* Basic Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Personal Information */}
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg shadow-lg p-6 border border-gray-200">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-extrabold text-blue-900 bg-blue-100 px-3 py-1 rounded-lg shadow-sm">
                  Personal Information
                </h2>
                <button className="text-blue-700 hover:text-blue-900 font-semibold">
                  Edit
                </button>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-800 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-400 rounded-lg bg-gray-100 font-medium text-gray-900 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                    value={session?.user?.name || ""}
                    disabled
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-800 mb-1">
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    className="w-full px-4 py-2 border border-gray-400 rounded-lg bg-gray-100 font-medium text-gray-900 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                    value={profile.dob?.split("T")[0] || ""}
                    disabled
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-800 mb-1">
                    Gender
                  </label>
                  <select
                    className="w-full px-4 py-2 border border-gray-400 rounded-lg bg-gray-100 font-medium text-gray-900"
                    disabled
                    value={profile.gender}
                  >
                    <option value={profile.gender}>{profile.gender}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-800 mb-1">
                    Blood Group
                  </label>
                  <select
                    className="w-full px-4 py-2 border border-gray-400 rounded-lg bg-gray-100 font-medium text-gray-900"
                    disabled
                    value={profile.bloodGroup}
                  >
                    <option value={profile.bloodGroup}>
                      {profile.bloodGroup}
                    </option>
                  </select>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg shadow-lg p-6 border border-gray-200">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-extrabold text-indigo-900 bg-indigo-100 px-3 py-1 rounded-lg shadow-sm">
                  Contact Information
                </h2>
                <button className="text-blue-700 hover:text-blue-900 font-semibold">
                  Edit
                </button>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-800 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-2 border border-gray-400 rounded-lg bg-gray-100 font-medium text-gray-900"
                    value={session?.user?.email || ""}
                    disabled
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-800 mb-1">
                    Phone
                  </label>
                  <input
                    type="tel"
                    className="w-full px-4 py-2 border border-gray-400 rounded-lg bg-gray-100 font-medium text-gray-900"
                    value={profile.phone || "Not provided"}
                    disabled
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-bold text-gray-800 mb-1">
                    Address
                  </label>
                  <textarea
                    className="w-full px-4 py-2 border border-gray-400 rounded-lg bg-gray-100 font-medium text-gray-900"
                    rows={3}
                    disabled
                    defaultValue={profile.address || "Not provided"}
                  />
                </div>
              </div>
            </div>

            {/* Emergency Contact */}
            <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-lg shadow-lg p-6 border border-red-200 md:col-span-2">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-extrabold text-red-900 bg-red-100 px-3 py-1 rounded-lg shadow-sm">
                  Emergency Contact
                </h2>
                <button className="text-blue-700 hover:text-blue-900 font-semibold">
                  Edit
                </button>
              </div>
              <div className="grid grid-cols-2 gap-6">
                {profile.emergencyContacts?.map((contact: any, index: number) => (
                  <div
                    key={index}
                    className="col-span-2 grid grid-cols-2 gap-6 border-b pb-4 mb-4 last:border-b-0"
                  >
                    <div>
                      <label className="block text-sm font-bold text-gray-800 mb-1">
                        Contact Name
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-2 border border-gray-400 rounded-lg bg-gray-100 font-medium text-gray-900"
                        value={contact.name}
                        disabled
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-800 mb-1">
                        Relationship
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-2 border border-gray-400 rounded-lg bg-gray-100 font-medium text-gray-900"
                        value={contact.relation}
                        disabled
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-800 mb-1">
                        Phone
                      </label>
                      <input
                        type="tel"
                        className="w-full px-4 py-2 border border-gray-400 rounded-lg bg-gray-100 font-medium text-gray-900"
                        value={contact.phone}
                        disabled
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Past Medications */}
          <div className="col-span-full bg-white rounded-lg shadow p-6 mt-6">
            <h2 className="text-xl font-extrabold text-purple-800 bg-purple-50 px-3 py-1 rounded-lg mb-4">
              Past Medications
            </h2>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Medication
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Duration
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Dosage
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  <tr>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      No past medications recorded
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">-</td>
                    <td className="px-6 py-4 text-sm text-gray-500">-</td>
                    <td className="px-6 py-4 text-sm text-gray-500">-</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Highlighted Last Three Blocks */}
          <div className="col-span-full grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            {/* Account Settings */}
            <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg shadow-xl p-6 border border-blue-300 hover:shadow-2xl transition-shadow">
              <h2 className="text-xl font-extrabold text-blue-900 bg-blue-200 px-3 py-1 rounded-lg mb-4 shadow-sm">
                Account Settings
              </h2>
              <div className="space-y-3">
                <button className="w-full px-4 py-2 text-sm text-left border border-blue-300 rounded-lg bg-white hover:bg-blue-50 font-medium transition">
                  Change Password
                </button>
                <button className="w-full px-4 py-2 text-sm text-left border border-blue-300 rounded-lg bg-white hover:bg-blue-50 font-medium transition">
                  Privacy Settings
                </button>
                <button className="w-full px-4 py-2 text-sm text-left border border-blue-300 rounded-lg bg-white hover:bg-blue-50 font-medium transition">
                  Notification Preferences
                </button>
              </div>
            </div>

            {/* Medical History */}
            <div className="bg-gradient-to-br from-teal-100 to-green-100 rounded-lg shadow-xl p-6 border border-green-300 hover:shadow-2xl transition-shadow">
              <h2 className="text-xl font-extrabold text-teal-900 bg-teal-200 px-3 py-1 rounded-lg mb-4 shadow-sm">
                Medical History
              </h2>
              <div className="space-y-3">
                <div className="p-3 bg-white rounded-lg shadow-sm">
                  <p className="text-sm font-semibold text-teal-800">
                    Allergies
                  </p>
                  <p className="text-sm text-gray-800 mt-1">
                    {profile.allergies?.join(", ") || "None reported"}
                  </p>
                </div>
                <div className="p-3 bg-white rounded-lg shadow-sm">
                  <p className="text-sm font-semibold text-teal-800">
                    Chronic Conditions
                  </p>
                  <p className="text-sm text-gray-800 mt-1">
                    {profile.chronicConditions?.join(", ") || "None reported"}
                  </p>
                </div>
              </div>
            </div>

            {/* Account Status */}
            <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg shadow-xl p-6 border border-gray-300 hover:shadow-2xl transition-shadow">
              <h2 className="text-xl font-extrabold text-gray-900 bg-gray-200 px-3 py-1 rounded-lg mb-4 shadow-sm">
                Account Status
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-2 bg-white rounded shadow-sm">
                  <span className="text-sm text-gray-700 font-semibold">
                    Member Since
                  </span>
                  <span className="text-sm font-medium text-gray-900">
                    Jan 2024
                  </span>
                </div>
                <div className="flex justify-between items-center p-2 bg-white rounded shadow-sm">
                  <span className="text-sm text-gray-700 font-semibold">
                    Last Updated
                  </span>
                  <span className="text-sm font-medium text-gray-900">
                    Feb 15, 2024
                  </span>
                </div>
                <div className="flex justify-between items-center p-2 bg-white rounded shadow-sm">
                  <span className="text-sm text-gray-700 font-semibold">
                    Account Type
                  </span>
                  <span className="text-sm font-medium text-gray-900">
                    Patient
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, User, FileText, AlertCircle, Phone, Mail, MapPin, Heart, Activity, Pill } from "lucide-react";

// Sample hardcoded patient data
const SAMPLE_PATIENTS = {
  "PAT001": {
    user: {
      uid: "PAT001",
      name: "John Smith",
      email: "john.smith@gmail.com",
      role: "user",
      image: "JS"
    },
    profile: {
      enrollmentNumber: "MED2024001",
      dob: "1985-05-15",
      gender: "male",
      bloodGroup: "A+",
      phone: "+1 (555) 234-5678",
      address: "123 Main Street, Apt 4B, New York, NY 10001",
      allergies: ["Penicillin", "Peanuts", "Latex"],
      chronicConditions: ["Hypertension", "Type 2 Diabetes"],
      emergencyContacts: [
        {
          name: "Jane Smith",
          phone: "+1 (555) 234-5679",
          relation: "Spouse"
        },
        {
          name: "Robert Smith",
          phone: "+1 (555) 234-5680",
          relation: "Father"
        }
      ]
    },
    reports: [
      {
        reportName: "Annual Health Checkup 2024",
        type: "General Checkup",
        fileUrl: "#",
        issuedBy: "Dr. Sarah Johnson",
        issuedAt: "2024-01-15T10:00:00Z",
        validTill: "2025-01-15T10:00:00Z",
        status: "valid",
        notes: "All vitals within normal range. Continue current medication."
      },
      {
        reportName: "Blood Test Results",
        type: "Laboratory",
        fileUrl: "#",
        issuedBy: "Dr. Michael Chen",
        issuedAt: "2024-02-20T14:30:00Z",
        validTill: "2024-08-20T14:30:00Z",
        status: "valid",
        notes: "HbA1c levels slightly elevated. Diet modification recommended."
      },
      {
        reportName: "X-Ray Chest",
        type: "Radiology",
        fileUrl: "#",
        issuedBy: "Dr. Robert Martinez",
        issuedAt: "2023-12-10T09:00:00Z",
        validTill: "2024-06-10T09:00:00Z",
        status: "expired",
        notes: "No abnormalities detected."
      }
    ]
  },
  "PAT002": {
    user: {
      uid: "PAT002",
      name: "Emma Wilson",
      email: "emma.wilson@gmail.com",
      role: "user",
      image: "EW"
    },
    profile: {
      enrollmentNumber: "MED2024002",
      dob: "1992-08-22",
      gender: "female",
      bloodGroup: "O-",
      phone: "+1 (555) 456-7890",
      address: "456 Oak Avenue, Suite 12, Los Angeles, CA 90001",
      allergies: ["Sulfa drugs", "Shellfish"],
      chronicConditions: ["Asthma", "Migraine"],
      emergencyContacts: [
        {
          name: "David Wilson",
          phone: "+1 (555) 456-7891",
          relation: "Brother"
        }
      ]
    },
    reports: [
      {
        reportName: "Pulmonary Function Test",
        type: "Respiratory",
        fileUrl: "#",
        issuedBy: "Dr. James Taylor",
        issuedAt: "2024-03-05T11:00:00Z",
        validTill: "2024-09-05T11:00:00Z",
        status: "valid",
        notes: "Mild airway obstruction noted. Inhaler dosage adjusted."
      },
      {
        reportName: "Allergy Panel",
        type: "Laboratory",
        fileUrl: "#",
        issuedBy: "Dr. David Lee",
        issuedAt: "2024-01-20T15:00:00Z",
        validTill: "2025-01-20T15:00:00Z",
        status: "valid",
        notes: "Confirmed allergies to shellfish and sulfa drugs."
      }
    ]
  },
  "PAT003": {
    user: {
      uid: "PAT003",
      name: "Maria Garcia",
      email: "maria.garcia@gmail.com",
      role: "user",
      image: "MG"
    },
    profile: {
      enrollmentNumber: "MED2024003",
      dob: "1978-11-30",
      gender: "female",
      bloodGroup: "B+",
      phone: "+1 (555) 901-2345",
      address: "789 Pine Road, Unit 5, Chicago, IL 60601",
      allergies: ["Iodine", "Aspirin"],
      chronicConditions: ["Arthritis", "Hypothyroidism"],
      emergencyContacts: [
        {
          name: "Carlos Garcia",
          phone: "+1 (555) 901-2346",
          relation: "Husband"
        },
        {
          name: "Sofia Garcia",
          phone: "+1 (555) 901-2347",
          relation: "Daughter"
        }
      ]
    },
    reports: [
      {
        reportName: "Thyroid Function Test",
        type: "Laboratory",
        fileUrl: "#",
        issuedBy: "Dr. Sarah Johnson",
        issuedAt: "2024-02-15T10:30:00Z",
        validTill: "2024-08-15T10:30:00Z",
        status: "valid",
        notes: "TSH levels stable on current medication."
      },
      {
        reportName: "Joint X-Ray",
        type: "Radiology",
        fileUrl: "#",
        issuedBy: "Dr. Robert Martinez",
        issuedAt: "2024-01-10T14:00:00Z",
        validTill: "2024-07-10T14:00:00Z",
        status: "valid",
        notes: "Moderate arthritis progression in knee joints."
      }
    ]
  }
};

interface UserData {
  user: {
    uid: string;
    name: string;
    email: string;
    role: string;
    image?: string;
  };
  profile: {
    enrollmentNumber: string;
    dob: string;
    gender: string;
    bloodGroup: string;
    phone: string;
    address: string;
    allergies: string[];
    chronicConditions: string[];
    emergencyContacts: Array<{
      name: string;
      phone: string;
      relation: string;
    }>;
  };
  reports: Array<{
    reportName: string;
    type: string;
    fileUrl: string;
    issuedBy: string;
    issuedAt: string;
    validTill: string;
    status: string;
    notes?: string;
  }>;
}

export default function SearchPage() {
  const [uid, setUid] = useState("");
  const [userData, setUserData] = useState<UserData | null>(null);
  const [error, setError] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(true);

  const handleSearch = () => {
    if (!uid) {
      setError("Please enter a UID");
      setUserData(null);
      return;
    }

    const foundUser = SAMPLE_PATIENTS[uid as keyof typeof SAMPLE_PATIENTS];
    
    if (foundUser) {
      setUserData(foundUser);
      setError("");
      setShowSuggestions(false);
    } else {
      setError("Patient not found. Try PAT001, PAT002, or PAT003");
      setUserData(null);
    }
  };

  const handleSuggestionClick = (suggestedUid: string) => {
    setUid(suggestedUid);
    setShowSuggestions(false);
    const foundUser = SAMPLE_PATIENTS[suggestedUid as keyof typeof SAMPLE_PATIENTS];
    if (foundUser) {
      setUserData(foundUser);
      setError("");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <div className="p-3 bg-red-100 rounded-xl">
          <Search className="h-8 w-8 text-red-600" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Patient Search</h1>
          <p className="text-gray-600">Search and view patient information by UID</p>
        </div>
      </div>

      {/* Search Box */}
      <Card className="p-6 bg-gradient-to-br from-white to-gray-50 shadow-lg border-2 border-red-100">
        <div className="space-y-4">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="h-5 w-5 absolute left-3 top-3 text-gray-400" />
              <Input
                type="text"
                placeholder="Enter Patient UID (e.g., PAT001)"
                value={uid}
                onChange={(e) => {
                  setUid(e.target.value);
                  setShowSuggestions(true);
                }}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                className="pl-10 h-11 text-lg border-2 focus:border-red-500"
              />
            </div>
            <Button 
              onClick={handleSearch} 
              className="bg-red-600 hover:bg-red-700 px-8 h-11 text-base font-medium shadow-lg hover:shadow-xl transition-all"
            >
              Search
            </Button>
          </div>
          
          {error && (
            <div className="flex items-center gap-2 text-red-600 bg-red-50 p-3 rounded-lg border border-red-200">
              <AlertCircle className="h-5 w-5" />
              <p className="font-medium">{error}</p>
            </div>
          )}

          {/* Sample UIDs */}
          {showSuggestions && !userData && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm font-medium text-blue-900 mb-2">Try these sample UIDs:</p>
              <div className="flex flex-wrap gap-2">
                {Object.keys(SAMPLE_PATIENTS).map((sampleUid) => (
                  <button
                    key={sampleUid}
                    onClick={() => handleSuggestionClick(sampleUid)}
                    className="px-4 py-2 bg-white border-2 border-blue-300 rounded-lg hover:bg-blue-100 hover:border-blue-500 transition-colors font-mono text-sm font-medium text-blue-700"
                  >
                    {sampleUid}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </Card>

      {userData && (
        <div className="space-y-6">
          {/* User Information */}
          <Card className="overflow-hidden border-2 border-gray-200">
            <div className="bg-gradient-to-r from-red-500 to-pink-500 p-6 text-white">
              <div className="flex items-center gap-4">
                <div className="h-20 w-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-3xl font-bold border-4 border-white/30">
                  {userData.user.image}
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-1">{userData.user.name}</h2>
                  <div className="flex flex-wrap gap-4 text-white/90">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      <span>{userData.user.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      <span className="uppercase font-semibold">{userData.user.uid}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-1">
                <p className="text-sm text-gray-500 font-medium">Enrollment Number</p>
                <p className="text-lg font-semibold text-gray-900">{userData.profile.enrollmentNumber}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-gray-500 font-medium">Date of Birth</p>
                <p className="text-lg font-semibold text-gray-900">
                  {new Date(userData.profile.dob).toLocaleDateString('en-US', { 
                    month: 'long', 
                    day: 'numeric', 
                    year: 'numeric' 
                  })}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-gray-500 font-medium">Gender</p>
                <p className="text-lg font-semibold text-gray-900 capitalize">{userData.profile.gender}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-gray-500 font-medium">Blood Group</p>
                <div className="flex items-center gap-2">
                  <Heart className="h-5 w-5 text-red-500" />
                  <p className="text-lg font-semibold text-red-600">{userData.profile.bloodGroup}</p>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-gray-500 font-medium">Phone</p>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-gray-400" />
                  <p className="text-lg font-semibold text-gray-900">{userData.profile.phone}</p>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-gray-500 font-medium">Address</p>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  <p className="text-sm text-gray-700">{userData.profile.address}</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Medical Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6 border-2 border-orange-200 bg-orange-50/30">
              <div className="flex items-center gap-2 mb-4">
                <AlertCircle className="h-6 w-6 text-orange-600" />
                <h3 className="text-xl font-bold text-gray-900">Allergies</h3>
              </div>
              <div className="space-y-2">
                {userData.profile.allergies.map((allergy, index) => (
                  <div key={index} className="flex items-center gap-2 bg-white p-3 rounded-lg border border-orange-200">
                    <div className="h-2 w-2 rounded-full bg-orange-500"></div>
                    <span className="font-medium text-gray-800">{allergy}</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6 border-2 border-blue-200 bg-blue-50/30">
              <div className="flex items-center gap-2 mb-4">
                <Activity className="h-6 w-6 text-blue-600" />
                <h3 className="text-xl font-bold text-gray-900">Chronic Conditions</h3>
              </div>
              <div className="space-y-2">
                {userData.profile.chronicConditions.map((condition, index) => (
                  <div key={index} className="flex items-center gap-2 bg-white p-3 rounded-lg border border-blue-200">
                    <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                    <span className="font-medium text-gray-800">{condition}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Emergency Contacts */}
          <Card className="p-6 border-2 border-purple-200">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Emergency Contacts</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {userData.profile.emergencyContacts.map((contact, index) => (
                <div key={index} className="bg-purple-50 border-2 border-purple-200 p-4 rounded-xl hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-10 w-10 rounded-full bg-purple-200 flex items-center justify-center">
                      <User className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{contact.name}</p>
                      <p className="text-sm text-purple-600 font-medium">{contact.relation}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700 ml-13">
                    <Phone className="h-4 w-4" />
                    <span className="font-medium">{contact.phone}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Medical Reports */}
          {userData.reports && userData.reports.length > 0 && (
            <Card className="p-6 border-2 border-green-200">
              <div className="flex items-center gap-2 mb-4">
                <FileText className="h-6 w-6 text-green-600" />
                <h3 className="text-xl font-bold text-gray-900">Medical Reports ({userData.reports.length})</h3>
              </div>
              <div className="space-y-4">
                {userData.reports.map((report, index) => (
                  <div key={index} className="bg-white border-2 border-gray-200 rounded-xl p-5 hover:shadow-lg transition-all">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h4 className="font-bold text-lg text-gray-900 mb-1">{report.reportName}</h4>
                        <div className="flex flex-wrap gap-2">
                          <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
                            {report.type}
                          </span>
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            report.status === 'valid' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                          }`}>
                            {report.status}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mb-3">
                      <div>
                        <p className="text-sm text-gray-500 font-medium">Issued By</p>
                        <p className="font-semibold text-gray-900">{report.issuedBy}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 font-medium">Issued Date</p>
                        <p className="font-semibold text-gray-900">
                          {new Date(report.issuedAt).toLocaleDateString('en-US', { 
                            month: 'short', 
                            day: 'numeric', 
                            year: 'numeric' 
                          })}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 font-medium">Valid Till</p>
                        <p className="font-semibold text-gray-900">
                          {new Date(report.validTill).toLocaleDateString('en-US', { 
                            month: 'short', 
                            day: 'numeric', 
                            year: 'numeric' 
                          })}
                        </p>
                      </div>
                    </div>
                    
                    {report.notes && (
                      <div className="bg-gray-50 p-3 rounded-lg mb-3">
                        <p className="text-sm font-medium text-gray-500 mb-1">Notes:</p>
                        <p className="text-gray-700">{report.notes}</p>
                      </div>
                    )}
                    
                    <Button className="w-full bg-green-600 hover:bg-green-700">
                      <FileText className="h-4 w-4 mr-2" />
                      View Report
                    </Button>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
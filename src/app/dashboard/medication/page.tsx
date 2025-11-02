"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import Link from "next/link";

interface Medication {
    _id: string;
    name: string;
    dosage: string;
    frequency: string;
    duration: string;
    startDate: string;
    endDate: string;
    status: "active" | "completed" | "cancelled";
    notes: string;
    issuedBy: string;
}

type Tab = "all" | "upcoming" | "active" | "completed";

export default function MedicationPage() {
    const { data: session } = useSession();
    const [medications, setMedications] = useState<Medication[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<Tab>("all");

    const fetchMedications = async () => {
        if (session?.user?.uid) {
            try {
                const response = await fetch(`/api/medications?userId=${session.user.uid}`);
                if (response.ok) {
                    const data = await response.json();
                    setMedications(data.data);
                } else {
                    toast.error("Failed to fetch medications");
                }
            } catch (error) {
                console.error("Error fetching medications:", error);
                toast.error("Error fetching medications");
            } finally {
                setLoading(false);
            }
        }
    };

    useEffect(() => {
        fetchMedications();
    }, [session]);

    const handleDelete = async (medicationId: string) => {
        if (window.confirm("Are you sure you want to delete this medication?")) {
            try {
                const response = await fetch(`/api/medications?id=${medicationId}`, {
                    method: "DELETE",
                });

                if (response.ok) {
                    toast.success("Medication deleted successfully");
                    fetchMedications();
                } else {
                    toast.error("Failed to delete medication");
                }
            } catch (error) {
                console.error("Error deleting medication:", error);
                toast.error("Failed to delete medication");
            }
        }
    };

    const filterMedications = (medications: Medication[], tab: Tab) => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        switch (tab) {
            case "upcoming":
                return medications.filter(med => {
                    const startDate = new Date(med.startDate);
                    startDate.setHours(0, 0, 0, 0);
                    return startDate > today;
                });
            case "active":
                return medications.filter(med => {
                    const startDate = new Date(med.startDate);
                    const endDate = new Date(med.endDate);
                    startDate.setHours(0, 0, 0, 0);
                    endDate.setHours(0, 0, 0, 0);
                    return startDate <= today && endDate >= today && med.status === "active";
                });
            case "completed":
                return medications.filter(med => med.status === "completed" || new Date(med.endDate) < today);
            default:
                return medications;
        }
    };

    const filteredMedications = filterMedications(medications, activeTab);

    if (loading) {
        return <div className="flex justify-center items-center h-64">Loading...</div>;
    }

    return (
        <div className="container mx-auto p-6">
            <div className="mb-6">
                <div className="flex justify-between items-center mb-4">
                    <h1 className="text-2xl font-bold">Medications</h1>
                    <Link
                        href="/dashboard/addmedication"
                        className="inline-flex items-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                    >
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Add Medication
                    </Link>
                </div>

                {/* Tabs */}
                <div className="flex space-x-4 border-b">
                    {(["all", "upcoming", "active", "completed"] as Tab[]).map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-4 py-2 text-sm font-medium capitalize ${
                                activeTab === tab
                                    ? "border-b-2 border-blue-500 text-blue-600"
                                    : "text-gray-500 hover:text-gray-700"
                            }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>

            {filteredMedications.length === 0 ? (
                <div className="text-center text-gray-500 bg-white rounded-lg shadow p-6">
                    No {activeTab !== "all" ? activeTab : ""} medications found.
                    <div className="mt-4">
                        <Link
                            href="/dashboard/addmedication"
                            className="text-blue-500 hover:text-blue-600"
                        >
                            Add a new medication
                        </Link>
                    </div>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredMedications.map((medication) => (
                        <div key={medication._id} className="bg-white rounded-lg shadow overflow-hidden">
                            <div className="p-4">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="text-lg font-semibold">{medication.name}</h3>
                                        <p className="text-sm text-gray-500">{medication.dosage}</p>
                                    </div>
                                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                                        new Date(medication.startDate) > new Date()
                                            ? 'bg-yellow-100 text-yellow-800'
                                            : medication.status === 'active' 
                                            ? 'bg-green-100 text-green-800' 
                                            : medication.status === 'completed'
                                            ? 'bg-blue-100 text-blue-800'
                                            : 'bg-red-100 text-red-800'
                                    }`}>
                                        {new Date(medication.startDate) > new Date()
                                            ? 'Upcoming'
                                            : medication.status}
                                    </span>
                                </div>
                                <div className="space-y-2 mb-4">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Frequency:</span>
                                        <span>{medication.frequency}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Duration:</span>
                                        <span>{medication.duration}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Start Date:</span>
                                        <span>{new Date(medication.startDate).toLocaleDateString()}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">End Date:</span>
                                        <span>{new Date(medication.endDate).toLocaleDateString()}</span>
                                    </div>
                                </div>
                                {medication.notes && (
                                    <p className="text-sm text-gray-600 mb-4">
                                        {medication.notes}
                                    </p>
                                )}
                            </div>
                            <div className="border-t px-4 py-3 bg-gray-50 flex justify-end space-x-2">
                                <Link
                                    href={`/dashboard/addmedication?id=${medication._id}`}
                                    className="text-sm text-blue-600 hover:text-blue-800"
                                >
                                    Edit
                                </Link>
                                <button
                                    onClick={() => handleDelete(medication._id)}
                                    className="text-sm text-red-600 hover:text-red-800"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
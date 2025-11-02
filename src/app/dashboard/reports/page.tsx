"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import Link from "next/link";

interface Report {
    _id: string;
    uid: string;
    reportName: string;
    doctorUid: string;
    type: string;
    fileUrl: string;
    issuedBy: string;
    issuedAt: string;
    validTill: string;
    notes: string;
    status: string;
}

export default function ReportsPage() {
    const { data: session } = useSession();
    const [reports, setReports] = useState<Report[]>([]);
    const [loading, setLoading] = useState(true);
    
    // Check if user is a doctor
    const isDoctor = session?.user?.role === "doctor";

    const fetchReports = async () => {
        if (session?.user?.uid) {
            try {
                const response = await fetch(`/api/reports?userId=${session.user.uid}`);
                if (response.ok) {
                    const data = await response.json();
                    setReports(data.data);
                } else {
                    toast.error("Failed to fetch reports");
                }
            } catch (error) {
                console.error("Error fetching reports:", error);
                toast.error("Error fetching reports");
            } finally {
                setLoading(false);
            }
        }
    };

    useEffect(() => {
        fetchReports();
    }, [session]);

    const handleDelete = async (reportId: string) => {
        if (!isDoctor) return;

        if (window.confirm("Are you sure you want to delete this report?")) {
            try {
                const response = await fetch(`/api/reports?id=${reportId}`, {
                    method: "DELETE",
                });

                if (response.ok) {
                    toast.success("Report deleted successfully");
                    fetchReports(); // Refresh the list
                } else {
                    toast.error("Failed to delete report");
                }
            } catch (error) {
                console.error("Error deleting report:", error);
                toast.error("Failed to delete report");
            }
        }
    };

    if (loading) {
        return <div className="flex justify-center items-center h-64">Loading...</div>;
    }

    return (
        <div className="container mx-auto p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">My Medical Reports</h1>
                {isDoctor && (
                    <Link
                        href="/dashboard/addreport"
                        className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                    >
                        Add New Report
                    </Link>
                )}
            </div>

            {reports.length === 0 ? (
                <div className="text-center text-gray-500 bg-white rounded-lg shadow p-6">
                    No reports found. {isDoctor && "Click \"Add New Report\" to create one."}
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {reports.map((report) => (
                        <div key={report._id} className="bg-white rounded-lg shadow overflow-hidden">
                            <div className="p-4">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="text-lg font-semibold">{report.reportName}</h3>
                                        <p className="text-sm text-gray-500">{report.type}</p>
                                    </div>
                                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                                        report.status === 'valid' 
                                            ? 'bg-green-100 text-green-800' 
                                            : report.status === 'pending'
                                            ? 'bg-yellow-100 text-yellow-800'
                                            : 'bg-red-100 text-red-800'
                                    }`}>
                                        {report.status}
                                    </span>
                                </div>
                                <div className="space-y-2 mb-4">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Issued:</span>
                                        <span>{new Date(report.issuedAt).toLocaleDateString()}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Valid Till:</span>
                                        <span>{new Date(report.validTill).toLocaleDateString()}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Doctor:</span>
                                        <span>{report.issuedBy}</span>
                                    </div>
                                </div>
                                <p className="text-sm text-gray-600 mb-4">
                                    {report.notes}
                                </p>
                            </div>
                            <div className="border-t px-4 py-3 bg-gray-50 flex justify-between items-center">
                                <div className="flex space-x-2">
                                    <a 
                                        href={report.fileUrl} 
                                        target="_blank" 
                                        rel="noopener noreferrer" 
                                        className="text-sm text-blue-600 hover:text-blue-800"
                                    >
                                        View
                                    </a>
                                    <a 
                                        href={report.fileUrl} 
                                        download 
                                        className="text-sm text-blue-600 hover:text-blue-800"
                                    >
                                        Download
                                    </a>
                                </div>
                                {isDoctor && (
                                    <div className="flex space-x-2">
                                        <Link
                                            href={`/dashboard/addreport?id=${report._id}`}
                                            className="text-sm text-blue-600 hover:text-blue-800"
                                        >
                                            Edit
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(report._id)}
                                            className="text-sm text-red-600 hover:text-red-800"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
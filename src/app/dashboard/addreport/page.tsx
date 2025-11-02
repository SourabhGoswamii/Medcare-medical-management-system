"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";

interface Report {
  _id?: string;
  uid: string;
  reportName: string;
  doctorUid: string;
  type: string;
  fileUrl: string;
  issuedBy: string;
  issuedAt: string;
  validTill: string;
  notes: string;
  status: "valid" | "expired" | "pending";
}

export default function AddReportPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const searchParams = useSearchParams();
  const reportId = searchParams.get("id");

  const [loading, setLoading] = useState(false);
  const [fileLoading, setFileLoading] = useState(false);

  const [formData, setFormData] = useState<Report>({
    uid: "",
    reportName: "",
    doctorUid: "",
    type: "",
    fileUrl: "",
    issuedBy: "",
    issuedAt: new Date().toISOString().split("T")[0],
    validTill: new Date().toISOString().split("T")[0],
    notes: "",
    status: "pending",
  });

  useEffect(() => {
    if (reportId) {
      fetchReport();
    }
  }, [reportId]);

  const fetchReport = async () => {
    try {
      const response = await fetch(`/api/reports?id=${reportId}`);
      if (response.ok) {
        const data = await response.json();
        setFormData({
          ...data.data,
          issuedAt: new Date(data.data.issuedAt).toISOString().split("T")[0],
          validTill: new Date(data.data.validTill).toISOString().split("T")[0],
        });
      }
    } catch (error) {
      console.error("Error fetching report:", error);
      toast.error("Failed to fetch report details");
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      toast.error("File size must be less than 10MB");
      return;
    }

    const allowedTypes = ["image/jpeg", "image/png", "application/pdf"];
    if (!allowedTypes.includes(file.type)) {
      toast.error("Only JPG, PNG, and PDF files are allowed");
      return;
    }

    setFileLoading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Upload failed");

      const data = await response.json();
      if (data.success) {
        setFormData((prev) => ({
          ...prev,
          fileUrl: data.url,
        }));
        toast.success("File uploaded successfully");
      } else {
        throw new Error(data.message || "Upload failed");
      }
    } catch (error) {
      console.error("Error uploading file:", error);
      toast.error("Failed to upload file");
    } finally {
      setFileLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.uid) {
      toast.error("Please enter patient UID");
      return;
    }

    if (!formData.fileUrl) {
      toast.error("Please upload a report file");
      return;
    }

    setLoading(true);

    try {
      if (!session?.user?._id) {
        toast.error("User not authenticated");
        return;
      }

      const payload = {
        ...formData,
        doctorUid: session.user._id,
        issuedBy: formData.issuedBy || session.user.name,
      };

      const url = reportId ? `/api/reports?id=${reportId}` : "/api/reports";
      const method = reportId ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        toast.success(
          reportId
            ? "Report updated successfully"
            : "Report created successfully"
        );
        router.push("/dashboard/reports");
      } else {
        const data = await response.json();
        throw new Error(data.message || "Failed to save report");
      }
    } catch (error) {
      console.error("Error saving report:", error);
      toast.error(
        error instanceof Error ? error.message : "Failed to save report"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 flex flex-col items-center justify-center py-12 px-10">
      <div className="w-full max-w-7xl bg-white/95 backdrop-blur-xl p-14 rounded-3xl shadow-2xl border border-teal-100 hover:shadow-blue-200 transition-all duration-300">
        <h1 className="text-5xl font-extrabold text-center mb-12 bg-gradient-to-r from-blue-700 via-teal-600 to-green-500 bg-clip-text text-transparent drop-shadow-md tracking-tight">
          {reportId ? "✏️ Edit Medical Report" : "🩺 Add New Medical Report"}
        </h1>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Patient UID */}
          <div>
            <label className="block text-base font-bold text-gray-900 mb-2">
              Patient UID *
            </label>
            <input
              type="text"
              name="uid"
              value={formData.uid}
              onChange={handleInputChange}
              className="w-full px-5 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400 text-gray-800"
              required
              placeholder="Enter patient UID"
            />
          </div>

          {/* Report Name */}
          <div>
            <label className="block text-base font-bold text-gray-900 mb-2">
              Report Name *
            </label>
            <input
              type="text"
              name="reportName"
              value={formData.reportName}
              onChange={handleInputChange}
              className="w-full px-5 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-800"
              required
            />
          </div>

          {/* Report Type */}
          <div>
            <label className="block text-base font-bold text-gray-900 mb-2">
              Report Type *
            </label>
            <select
              name="type"
              value={formData.type}
              onChange={handleInputChange}
              className="w-full px-5 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-800"
              required
            >
              <option value="">Select report type</option>
              <option value="general">General Checkup</option>
              <option value="lab">Laboratory Test</option>
              <option value="xray">X-Ray</option>
              <option value="mri">MRI Scan</option>
              <option value="blood">Blood Test</option>
            </select>
          </div>

          {/* Issued By */}
          <div>
            <label className="block text-base font-bold text-gray-900 mb-2">
              Issued By *
            </label>
            <input
              type="text"
              name="issuedBy"
              value={formData.issuedBy || session?.user?.name || ""}
              onChange={handleInputChange}
              className="w-full px-5 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400 text-gray-800"
              required
            />
          </div>

          {/* Dates */}
          <div>
            <label className="block text-base font-bold text-gray-900 mb-2">
              Issued Date *
            </label>
            <input
              type="date"
              name="issuedAt"
              value={formData.issuedAt}
              onChange={handleInputChange}
              className="w-full px-5 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400 text-gray-800"
              required
            />
          </div>
          <div>
            <label className="block text-base font-bold text-gray-900 mb-2">
              Valid Till *
            </label>
            <input
              type="date"
              name="validTill"
              value={formData.validTill}
              onChange={handleInputChange}
              className="w-full px-5 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400 text-gray-800"
              required
            />
          </div>

          {/* Status */}
          <div>
            <label className="block text-base font-bold text-gray-900 mb-2">
              Status *
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleInputChange}
              className="w-full px-5 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-800"
              required
            >
              <option value="pending">Pending</option>
              <option value="valid">Valid</option>
              <option value="expired">Expired</option>
            </select>
          </div>

          {/* Notes */}
          <div className="lg:col-span-2">
            <label className="block text-base font-bold text-gray-900 mb-2">
              Notes
            </label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleInputChange}
              className="w-full px-5 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-800"
              rows={4}
              placeholder="Add any additional remarks or comments..."
            />
          </div>

          {/* File Upload */}
          <div className="lg:col-span-2">
            <label className="block text-base font-bold text-gray-900 mb-2">
              Report File *
            </label>
            <div className="mt-3 flex justify-center px-6 pt-8 pb-10 border-2 border-dashed rounded-2xl bg-blue-50/40 hover:bg-blue-100/50 transition-all">
              <div className="space-y-3 text-center">
                <svg
                  className="mx-auto h-14 w-14 text-blue-400"
                  stroke="currentColor"
                  fill="none"
                  viewBox="0 0 48 48"
                >
                  <path
                    d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <div className="flex text-sm text-gray-600 justify-center">
                  <label className="relative cursor-pointer bg-white rounded-md font-semibold text-blue-600 hover:text-blue-500">
                    <span>
                      {fileLoading ? "Uploading..." : "Upload a file"}
                    </span>
                    <input
                      type="file"
                      className="sr-only"
                      onChange={handleFileUpload}
                      accept=".pdf,.jpg,.jpeg,.png"
                      disabled={fileLoading}
                      required={!formData.fileUrl}
                    />
                  </label>
                  <p className="pl-1">or drag and drop</p>
                </div>
                <p className="text-xs text-gray-500">
                  PDF, JPG, PNG up to 10MB
                </p>
                {formData.fileUrl && (
                  <div className="mt-2">
                    <p className="text-sm text-green-600 font-medium">
                      ✅ File uploaded successfully
                    </p>
                    <a
                      href={formData.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                    >
                      View uploaded file
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="lg:col-span-2 flex justify-end space-x-6 pt-6">
            <button
              type="button"
              onClick={() => router.push("/dashboard/reports")}
              className="px-8 py-3 border rounded-lg hover:bg-gray-50 font-semibold text-gray-700 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || fileLoading}
              className="px-8 py-3 bg-gradient-to-r from-blue-500 to-teal-500 text-white rounded-lg font-bold shadow-md hover:shadow-lg transition-all duration-300 disabled:opacity-50"
            >
              {loading
                ? "Saving..."
                : reportId
                ? "Update Report"
                : "Create Report"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

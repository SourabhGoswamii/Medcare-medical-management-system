
import mongoose from "mongoose";

export interface ReportDocument extends mongoose.Document {
    uid: { type: string, unique: false };
    reportName: string;
    sessionId: { type: string, unique: true },
    doctorUid: string;
    type: string;
    fileUrl: string;
    issuedBy: string;
    issuedAt: Date;
    validTill: Date;
    notes: string;
    status: "valid" | "expired" | "pending";
    createdAt: Date;
    updatedAt: Date;
}

const ReportSchema = new mongoose.Schema<ReportDocument>({
    uid: { type: String, required: true , unique:false  },
    reportName: { type: String, required: true },
    sessionId: { type: String, unique: true },
    doctorUid: { type: String, required: true },
    type: { type: String, required: true },
    fileUrl: { type: String, required: true },
    issuedBy: { type: String, required: true },
    issuedAt: { type: Date, required: true },
    validTill: { type: Date, required: true },
    notes: { type: String },
    status: { type: String, enum: ["valid", "expired", "pending"], default: "pending" },
}, { timestamps: true });

// Prevent model recompilation error
export const ReportModel = mongoose.models.Report || mongoose.model<ReportDocument>("Report", ReportSchema);

export default ReportModel;
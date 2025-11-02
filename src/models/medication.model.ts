import mongoose from "mongoose";

export interface MedicationDocument extends mongoose.Document {
    uid: string;                  // Patient's UID
    doctorUid: string;           // Doctor's UID who prescribed
    name: string;                // Name of medication
    dosage: string;              // Dosage information
    frequency: string;           // How often to take
    duration: string;            // How long to take
    startDate: Date;             // When to start
    endDate: Date;              // When to stop
    status: "active" | "completed" | "cancelled";
    notes: string;              // Additional notes/instructions
    createdAt: Date;
    updatedAt: Date;
}

const MedicationSchema = new mongoose.Schema<MedicationDocument>({
    uid: { type: String, required: true },
    doctorUid: { type: String, required: true },
    name: { type: String, required: true },
    dosage: { type: String, required: true },
    frequency: { type: String, required: true },
    duration: { type: String, required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    status: { 
        type: String, 
        enum: ["active", "completed", "cancelled"], 
        default: "active" 
    },
    notes: { type: String },
}, { timestamps: true });

// Prevent model recompilation error
export const MedicationModel = mongoose.models.Medication || mongoose.model<MedicationDocument>("Medication", MedicationSchema);

export default MedicationModel;
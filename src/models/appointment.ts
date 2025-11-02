import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema({
  uid: {
    type: String,
    required: true,
    unique: true,
  },
  type: {
    type: String,
    required: true,
    enum: ["checkup", "follow-up", "consultation", "emergency"],
  },
  dateTime: {
    type: Date,
    required: true,
  },
  doctorUid: {
    type: String,
    required: true,
  },
  patientUid: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    required: true,
    enum: ["pending", "confirmed", "completed", "cancelled"],
    default: "pending",
  },
  reason: {
    type: String,
    required: false,
  },
  notes: {
    type: String,
    required: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  }
});

// Update the timestamps
appointmentSchema.pre("save", function(next) {
  this.updatedAt = new Date();
  next();
});

const Appointment = mongoose.models.Appointment || mongoose.model("Appointment", appointmentSchema);

export default Appointment;
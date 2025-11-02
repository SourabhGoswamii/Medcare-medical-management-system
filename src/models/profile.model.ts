import mongoose from "mongoose";

export interface ProfileDocument extends mongoose.Document {
    uid: string;
    enrollmentNumber: string;
    dob: Date;
    gender: 'male' | 'female' | 'other';
    bloodGroup: string;
    address: string;
    phone: string;
    allergies: string[];
    chronicConditions: string[];
    emergencyContacts: Array<{
        name: string;
        phone: string;
        relation: string;
    }>
};

const ProfileSchema = new mongoose.Schema<ProfileDocument>({
    uid: { type: String, required: true, unique: true },
    enrollmentNumber: { type: String, required: true, unique: true },
    dob: { type: Date, required: true },
    gender: { type: String, enum: ['male', 'female', 'other'], required: true },
    bloodGroup: { type: String, required: true },
    address: { type: String, required: true },
    phone: { type: String, required: true },
    allergies: { type: [String], required: true },
    chronicConditions: { type: [String], required: true },
    emergencyContacts: [{
        name: { type: String, required: true },
        phone: { type: String, required: true },
        relation: { type: String, required: true }
    }]
});


const ProfileModel = mongoose.models.Profile || mongoose.model<ProfileDocument>('Profile', ProfileSchema);
export default ProfileModel;
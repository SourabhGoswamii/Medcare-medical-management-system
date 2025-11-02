import { z } from "zod";

const emergencyContactSchema = z.object({
    name: z.string().min(1, "Emergency contact name is required"),
    phone: z.string().min(10, "Invalid phone number").max(15, "Invalid phone number"),
    relation: z.string().min(1, "Relation is required"),
});

export const verifySchema = z.object({
    uid: z.string().min(1, "UID is required"),
    enrollmentNumber: z.string().optional(),
    imageUrl: z.string().url("Please enter a valid image URL").optional().or(z.literal("")),
    dob: z.coerce.date()
        .refine(date => !isNaN(date.getTime()), {
            message: "Invalid date format"
        })
        .refine(date => date <= new Date(), {
            message: "Date of birth cannot be in the future"
        })
        .refine(date => date >= new Date(1900, 0, 1), {
            message: "Date of birth must be after 1900"
        }),
    gender: z.enum(["male", "female", "other"]).refine((val) => ["male", "female", "other"].includes(val), {
        message: "Please select a gender"
    }),
    bloodGroup: z.string().min(1, "Blood group is required"),
    address: z.string().min(1, "Address is required"),
    phone: z.string().min(10, "Invalid phone number").max(15, "Invalid phone number"),
    allergies: z.array(z.string()).min(1, "At least one allergy must be specified (or 'none')"),
    chronicConditions: z.array(z.string()).min(1, "At least one condition must be specified (or 'none')"),
    emergencyContacts: z.array(emergencyContactSchema).min(1, "At least one emergency contact is required"),
});

export type VerifyFormData = z.infer<typeof verifySchema>;
export type EmergencyContact = z.infer<typeof emergencyContactSchema>;

import mongoose, { Document, Schema, Types } from "mongoose";

export interface IStudent extends Document {
    userId: Types.ObjectId;
    addmissionNumber: string;
    firstName: string;
    lastName: string;
    rollNumber: number;
    email: string;
    phoneNumber: string;
    dateOfBirth: Date;
    gender: string;
    address: string;
    addmissionDate: Date;
    Status: string;
}

const studentSchema = new Schema<IStudent>(
    {
        userId: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        addmissionNumber: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },

        firstName: {
            type: String,
            required: true,
            trim: true
        },

        lastName: {
            type: String,
            required: true,
            trim: true
        },

        rollNumber: {
            type: Number,
            required: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        phoneNumber: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },

        dateOfBirth: {
            type: Date,
            required: true
        },

        gender: {
            type: String,
            required: true,
            enum: ["MALE", "FEMALE", "OTHER"]
        },

        address: {
            type: String,
            required: true,
            trim: true
        },

        addmissionDate: {
            type: Date,
            required: true
        },

        Status: {
            type: String,
            enum: ["ACTIVE", "INACTIVE"],
            default: "ACTIVE"
        }
    },
    {
        timestamps: true
    }
);

const Student = mongoose.model<IStudent>("Student", studentSchema);

export default Student;

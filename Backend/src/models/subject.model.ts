import mongoose, { Schema, Document } from "mongoose";

export interface ISubject extends Document {
    name: string;
    code: string;
}

const subjectSchema = new Schema<ISubject>({
    name: {
        type: String,
        required: true
    },
    code: {
        type: String,
        required: true,
        unique: true
    }
}, { timestamps: true });

const Subject = mongoose.model<ISubject>("Subject", subjectSchema);

export default Subject;
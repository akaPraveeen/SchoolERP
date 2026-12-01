import mongoose, { Schema, Document } from "mongoose";

export interface IExam extends Document {
    studentId: mongoose.Types.ObjectId;
    classId: mongoose.Types.ObjectId;
    subjectId: mongoose.Types.ObjectId;
    examName: string;
    totalMarks: number;
    obtainedMarks: number;
    date: Date;
}

const examSchema = new Schema<IExam>({
    studentId: {
        type: Schema.Types.ObjectId,
        ref: "Student",
        required: true
    },
    classId: {
        type: Schema.Types.ObjectId,
        ref: "Class",
        required: true
    },
    subjectId: {
        type: Schema.Types.ObjectId,
        ref: "Subject",
        required: true
    },
    examName: {
        type: String,
        required: true
    },
    totalMarks: {
        type: Number,
        required: true,
        min: 1
    },
    obtainedMarks: {
        type: Number,
        required: true,
        min: 0
    },
    date: {
        type: Date,
        required: true
    }
}, { timestamps: true });

const Exam = mongoose.model<IExam>("Exam", examSchema);

export default Exam;
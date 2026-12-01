import mongoose, { Schema, Document } from "mongoose";

export interface IAttendance extends Document {
    studentId: mongoose.Types.ObjectId;
    classId: mongoose.Types.ObjectId;
    date: Date;
    status: string;
}

const attendanceSchema = new Schema<IAttendance>({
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
    date: {
        type: Date,
        required: true
    },
    status: {
        type: String,
        enum: ["PRESENT", "ABSENT", "LATE"],
        required: true
    }
}, { timestamps: true });

attendanceSchema.index({ studentId: 1, date: 1 }, { unique: true });

const Attendance = mongoose.model<IAttendance>(
    "Attendance",
    attendanceSchema
);

export default Attendance;
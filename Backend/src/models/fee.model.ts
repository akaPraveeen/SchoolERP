import mongoose, { Schema, Document } from "mongoose";

export interface IFee extends Document {
    studentId: mongoose.Types.ObjectId;
    amount: number;
    paidAmount: number;
    dueAmount: number;
    feeType: string;
    dueDate: Date;
    status: string;
}

const feeSchema = new Schema<IFee>({
    studentId: {
        type: Schema.Types.ObjectId,
        ref: "Student",
        required: true
    },
    amount: {
        type: Number,
        required: true,
        min: 0
    },
    paidAmount: {
        type: Number,
        default: 0,
        min: 0
    },
    dueAmount: {
        type: Number,
        required: true
    },
    feeType: {
        type: String,
        required: true
    },
    dueDate: {
        type: Date,
        required: true
    },
    status: {
        type: String,
        enum: ["PAID", "PARTIAL", "PENDING"],
        default: "PENDING"
    }
}, { timestamps: true });

const Fee = mongoose.model<IFee>("Fee", feeSchema);

export default Fee;
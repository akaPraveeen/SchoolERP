import { Request, Response } from "express";
import Fee from "../models/fee.model";

export const createFee = async (req: Request, res: Response) => {
    try {
        const { studentId, amount, paidAmount = 0, feeType, dueDate } = req.body;

        if (amount <= 0 || paidAmount < 0 || paidAmount > amount) {
            res.status(400).json({ message: "Invalid fee amount" });
            return;
        }

        const dueAmount = amount - paidAmount;

        const status =
            dueAmount === 0 ? "PAID" :
            paidAmount > 0 ? "PARTIAL" : "PENDING";

        const fee = await Fee.create({
            studentId,
            amount,
            paidAmount,
            dueAmount,
            feeType,
            dueDate,
            status
        });

        res.status(201).json({
            message: "Fee record created successfully",
            fee
        });

    } catch (error) {
        res.status(500).json({ message: "Failed to create fee", error });
    }
};

export const getFees = async (req: Request, res: Response) => {
    try {
        const filter: any = {};

        if (req.query.studentId) {
            filter.studentId = req.query.studentId;
        }

        if (req.query.status) {
            filter.status = req.query.status;
        }

        const fees = await Fee.find(filter)
            .populate("studentId", "name rollNumber");

        res.status(200).json({ fees });

    } catch (error) {
        res.status(500).json({ message: "Failed to fetch fees", error });
    }
};

export const updateFee = async (req: Request, res: Response) => {
    try {
        const fee = await Fee.findById(req.params.id);

        if (!fee) {
            res.status(404).json({ message: "Fee record not found" });
            return;
        }

        // Only allow updating the amount paid.
        const paidAmount = req.body.paidAmount;

        if (
            typeof paidAmount !== "number" ||
            paidAmount < 0 ||
            paidAmount > fee.amount
        ) {
            res.status(400).json({ message: "Invalid paid amount" });
            return;
        }

        fee.paidAmount = paidAmount;
        fee.dueAmount = fee.amount - paidAmount;

        fee.status =
            fee.dueAmount === 0 ? "PAID" :
            paidAmount > 0 ? "PARTIAL" : "PENDING";

        await fee.save();

        res.status(200).json({
            message: "Fee payment updated successfully",
            fee
        });

    } catch (error) {
        res.status(500).json({ message: "Failed to update fee", error });
    }
};

export const deleteFee = async (req: Request, res: Response) => {
    try {
        const fee = await Fee.findByIdAndDelete(req.params.id);

        if (!fee) {
            res.status(404).json({ message: "Fee record not found" });
            return;
        }

        res.status(200).json({ message: "Fee record deleted successfully" });

    } catch (error) {
        res.status(500).json({ message: "Failed to delete fee", error });
    }
};
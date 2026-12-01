import { Request, Response } from "express";
import Subject from "../models/subject.model";

export const createSubject = async (req: Request, res: Response) => {
    try {
        const subject = await Subject.create(req.body);

        res.status(201).json({
            message: "Subject created successfully",
            subject
        });

    } catch (error) {
        res.status(500).json({ message: "Failed to create subject", error });
    }
};

export const getSubjects = async (req: Request, res: Response) => {
    try {
        const subjects = await Subject.find();

        res.status(200).json({ subjects });

    } catch (error) {
        res.status(500).json({ message: "Failed to fetch subjects", error });
    }
};

export const updateSubject = async (req: Request, res: Response) => {
    try {
        const subject = await Subject.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!subject) {
            res.status(404).json({ message: "Subject not found" });
            return;
        }

        res.status(200).json({ message: "Subject updated", subject });

    } catch (error) {
        res.status(500).json({ message: "Failed to update subject", error });
    }
};

export const deleteSubject = async (req: Request, res: Response) => {
    try {
        const subject = await Subject.findByIdAndDelete(req.params.id);

        if (!subject) {
            res.status(404).json({ message: "Subject not found" });
            return;
        }

        res.status(200).json({ message: "Subject deleted successfully" });

    } catch (error) {
        res.status(500).json({ message: "Failed to delete subject", error });
    }
};
import { Request, Response } from "express";
import Teacher from "../models/Teacher.model";

export const createTeacher = async (req: Request, res: Response) => {
    try {
        const teacher = await Teacher.create(req.body);

        res.status(201).json({
            message: "Teacher created successfully",
            teacher
        });

    } catch (error) {
        res.status(500).json({ message: "Failed to create teacher", error });
    }
};

export const getTeachers = async (req: Request, res: Response) => {
    try {
        const teachers = await Teacher.find()
            .populate("subjectId", "name code")
            .populate("classId", "name section");

        res.status(200).json({ teachers });

    } catch (error) {
        res.status(500).json({ message: "Failed to fetch teachers", error });
    }
};

export const updateTeacher = async (req: Request, res: Response) => {
    try {
        const teacher = await Teacher.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!teacher) {
            res.status(404).json({ message: "Teacher not found" });
            return;
        }

        res.status(200).json({ message: "Teacher updated", teacher });

    } catch (error) {
        res.status(500).json({ message: "Failed to update teacher", error });
    }
};

export const deleteTeacher = async (req: Request, res: Response) => {
    try {
        const teacher = await Teacher.findByIdAndDelete(req.params.id);

        if (!teacher) {
            res.status(404).json({ message: "Teacher not found" });
            return;
        }

        res.status(200).json({ message: "Teacher deleted successfully" });

    } catch (error) {
        res.status(500).json({ message: "Failed to delete teacher", error });
    }
};
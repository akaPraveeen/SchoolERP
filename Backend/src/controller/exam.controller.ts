import { Request, Response } from "express";
import Exam from "../models/exam.model";

export const createExam = async (req: Request, res: Response) => {
    try {
        const {
            studentId,
            classId,
            subjectId,
            examName,
            totalMarks,
            obtainedMarks,
            date
        } = req.body;

        if (
            obtainedMarks < 0 ||
            totalMarks <= 0 ||
            obtainedMarks > totalMarks
        ) {
            res.status(400).json({
                message: "Invalid marks"
            });
            return;
        }

        const exam = await Exam.create({
            studentId,
            classId,
            subjectId,
            examName,
            totalMarks,
            obtainedMarks,
            date
        });

        res.status(201).json({
            message: "Exam result created successfully",
            exam
        });

    } catch (error) {
        res.status(500).json({ message: "Failed to create exam result", error });
    }
};

export const getExams = async (req: Request, res: Response) => {
    try {
        const filter: any = {};

        if (req.query.studentId) filter.studentId = req.query.studentId;
        if (req.query.classId) filter.classId = req.query.classId;
        if (req.query.examName) filter.examName = req.query.examName;

        const exams = await Exam.find(filter)
            .populate("studentId", "name rollNumber")
            .populate("classId", "name section")
            .populate("subjectId", "name code");

        res.status(200).json({ exams });

    } catch (error) {
        res.status(500).json({ message: "Failed to fetch exam results", error });
    }
};

export const updateExam = async (req: Request, res: Response) => {
    try {
        const { totalMarks, obtainedMarks } = req.body;

        if (
            totalMarks !== undefined &&
            (totalMarks <= 0 ||
                (obtainedMarks !== undefined && obtainedMarks > totalMarks))
        ) {
            res.status(400).json({ message: "Invalid marks" });
            return;
        }

        if (obtainedMarks !== undefined && obtainedMarks < 0) {
            res.status(400).json({ message: "Obtained marks cannot be negative" });
            return;
        }

        const exam = await Exam.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!exam) {
            res.status(404).json({ message: "Exam result not found" });
            return;
        }

        if (exam.obtainedMarks > exam.totalMarks) {
            res.status(400).json({ message: "Obtained marks cannot exceed total marks" });
            return;
        }

        res.status(200).json({ message: "Exam updated successfully", exam });

    } catch (error) {
        res.status(500).json({ message: "Failed to update exam", error });
    }
};

export const deleteExam = async (req: Request, res: Response) => {
    try {
        const exam = await Exam.findByIdAndDelete(req.params.id);

        if (!exam) {
            res.status(404).json({ message: "Exam result not found" });
            return;
        }

        res.status(200).json({ message: "Exam result deleted successfully" });

    } catch (error) {
        res.status(500).json({ message: "Failed to delete exam", error });
    }
};
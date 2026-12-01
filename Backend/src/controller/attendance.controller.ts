import { Request, Response } from "express";
import Attendance from "../models/attendance.model";

export const markAttendance = async (req: Request, res: Response) => {
    try {
        const { studentId, classId, date, status } = req.body;

        const attendance = await Attendance.create({
            studentId,
            classId,
            date,
            status
        });

        res.status(201).json({
            message: "Attendance marked successfully",
            attendance
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to mark attendance. Check whether attendance already exists.",
            error
        });
    }
};

export const getAttendance = async (req: Request, res: Response) => {
    try {
        const filter: any = {};

        if (req.query.classId) {
            filter.classId = req.query.classId;
        }

        if (req.query.studentId) {
            filter.studentId = req.query.studentId;
        }

        if (req.query.date) {
            const start = new Date(`${req.query.date}T00:00:00.000Z`);
            const end = new Date(`${req.query.date}T00:00:00.000Z`);
            end.setUTCDate(end.getUTCDate() + 1);

            filter.date = { $gte: start, $lt: end };
        }

        const attendance = await Attendance.find(filter)
            .populate("studentId", "name rollNumber")
            .populate("classId", "name section");

        res.status(200).json({ attendance });

    } catch (error) {
        res.status(500).json({ message: "Failed to fetch attendance", error });
    }
};

export const updateAttendance = async (req: Request, res: Response) => {
    try {
        const attendance = await Attendance.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { new: true, runValidators: true }
        );

        if (!attendance) {
            res.status(404).json({ message: "Attendance not found" });
            return;
        }

        res.status(200).json({ message: "Attendance updated", attendance });

    } catch (error) {
        res.status(500).json({ message: "Failed to update attendance", error });
    }
};
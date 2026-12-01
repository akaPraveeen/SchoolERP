
import { Request, Response } from "express";
import Student from "../models/student.model";
import mongoose from "mongoose";

// CREATE STUDENT
export const createStudent = async (req: Request, res: Response) => {
    try {
        const {
            userId,
            addmissionNumber,
            firstName,
            lastName,
            rollNumber,
            email,
            phoneNumber,
            dateOfBirth,
            gender,
            address,
            addmissionDate,
            Status
        } = req.body;

        // Check required fields
        if (
            !userId ||
            !addmissionNumber ||
            !firstName ||
            !lastName ||
            !rollNumber ||
            !email ||
            !phoneNumber ||
            !dateOfBirth ||
            !gender ||
            !address ||
            !addmissionDate ||
            !Status
        ) {
            res.status(400).json({
                message: "All fields are required"
            });
            return;
        }

        // Check existing student
        const existingStudent = await Student.findOne({
            $or: [
                { email },
                { addmissionNumber },
                { phoneNumber }
            ]
        });

        if (existingStudent) {
            res.status(409).json({
                message: "Student with these details already exists"
            });
            return;
        }

        // Create student
        const student = await Student.create({
            userId,
            addmissionNumber,
            firstName,
            lastName,
            rollNumber,
            email,
            phoneNumber,
            dateOfBirth,
            gender,
            address,
            addmissionDate,
            Status
        });

        res.status(201).json({
            message: "Student created successfully",
            student
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to create student",
            error
        });
    }
};


// GET ALL STUDENTS
export const getStudents = async (req: Request, res: Response) => {
    try {
        const page = Math.max(Number(req.query.page) || 1, 1);

        const limit = Math.min(
            Math.max(Number(req.query.limit) || 10, 1),
            100
        );

        const students = await Student.find()
            .select("-__v")
            .skip((page - 1) * limit)
            .limit(limit)
            .sort({ createdAt: -1 });

        const total = await Student.countDocuments();

        res.status(200).json({
            message: "Students fetched successfully",
            total,
            page,
            totalPages: Math.ceil(total / limit),
            students
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch students",
            error
        });
    }
};


// GET SINGLE STUDENT
export const getStudentById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        if(typeof id !== "string"){
            res.status(400).json({
                message:"Invalid student ID"
            });
            return;
        }

        if (!mongoose.Types.ObjectId.isValid(id)) {
            res.status(400).json({
                message: "Invalid student ID"
            });
            return;
        }

        const student = await Student.findById(id).select("-__v");

        if (!student) {
            res.status(404).json({
                message: "Student not found"
            });
            return;
        }

        res.status(200).json({
            message: "Student fetched successfully",
            student
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch student",
            error
        });
    }
};


// UPDATE STUDENT
export const updateStudent = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        if(typeof id !== "string"){
            res.status(400).json({
                message:"Invalid student ID"
            });
            return;
        }

        if (!mongoose.Types.ObjectId.isValid(id)) {
            res.status(400).json({
                message: "Invalid student ID"
            });
            return;
        }

        const student = await Student.findByIdAndUpdate(
            id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!student) {
            res.status(404).json({
                message: "Student not found"
            });
            return;
        }

        res.status(200).json({
            message: "Student updated successfully",
            student
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update student",
            error
        });
    }
};


// DELETE STUDENT
export const deleteStudent = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        if(typeof id !== "string"){
            res.status(400).json({
                message:"Invalid student ID"
            });
            return;
        }

        if (!mongoose.Types.ObjectId.isValid(id)) {
            res.status(400).json({
                message: "Invalid student ID"
            });
            return;
        }

        const student = await Student.findByIdAndDelete(id);

        if (!student) {
            res.status(404).json({
                message: "Student not found"
            });
            return;
        }

        res.status(200).json({
            message: "Student deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete student",
            error
        });
    }
};

import { Request, Response } from "express";
import Class from "../models/Class.model";

export const createClass = async (req: Request, res: Response) => {
    try {
        const { name, section, classTeacherId } = req.body;

        const newClass = await Class.create({
            name,
            section,
            classTeacherId
        });

        res.status(201).json({
            message: "Class created successfully",
            class: newClass
        });

    } catch (error) {
        res.status(500).json({ message: "Failed to create class", error });
    }
};

export const getClasses = async (req: Request, res: Response) => {
    try {
        const classes = await Class.find()
            .populate("classTeacherId", "name email");

        res.status(200).json({ classes });

    } catch (error) {
        res.status(500).json({ message: "Failed to fetch classes", error });
    }
};

export const updateClass = async (req: Request, res: Response) => {
    try {
        const updatedClass = await Class.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedClass) {
            res.status(404).json({ message: "Class not found" });
            return;
        }

        res.status(200).json({
            message: "Class updated successfully",
            class: updatedClass
        });

    } catch (error) {
        res.status(500).json({ message: "Failed to update class", error });
    }
};

export const deleteClass = async (req: Request, res: Response) => {
    try {
        const deletedClass = await Class.findByIdAndDelete(req.params.id);

        if (!deletedClass) {
            res.status(404).json({ message: "Class not found" });
            return;
        }

        res.status(200).json({ message: "Class deleted successfully" });

    } catch (error) {
        res.status(500).json({ message: "Failed to delete class", error });
    }
};
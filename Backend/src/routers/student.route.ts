
import express from "express";

import {
    createStudent,
    getStudents,
    getStudentById,
    updateStudent,
    deleteStudent
} from "../controller/student.controller";

import { authenticate } from "../middleware/auth.middleware";
import { authorize } from "../middleware/role.middleware";

const router = express.Router();

// Create student - Admin only
router.post(
    "/",
    authenticate,
    authorize("ADMIN"),
    createStudent
);

// Get all students
router.get(
    "/",
    authenticate,
    getStudents
);

// Get student by ID
router.get(
    "/:id",
    authenticate,
    getStudentById
);

// Update student - Admin only
router.put(
    "/:id",
    authenticate,
    authorize("ADMIN"),
    updateStudent
);

// Delete student - Admin only
router.delete(
    "/:id",
    authenticate,
    authorize("ADMIN"),
    deleteStudent
);

export default router;

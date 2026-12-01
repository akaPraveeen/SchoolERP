import express from "express";

import {
    createExam,
    getExams,
    updateExam,
    deleteExam
} from "../controller/exam.controller";

import { authenticate} from "../middleware/auth.middleware";
import { authorize } from "../middleware/role.middleware";
import { UserRole } from "../models/user.model";

const router = express.Router();

router.post(
    "/",
    authenticate,
    authorize(UserRole.ADMIN, UserRole.TEACHER),
    createExam
);

router.get(
    "/",
    authenticate,
    getExams
);

router.put(
    "/:id",
    authenticate,
    authorize(UserRole.ADMIN, UserRole.TEACHER),
    updateExam
);

router.delete(
    "/:id",
    authenticate,
    authorize(UserRole.ADMIN),
    deleteExam
);

export default router;
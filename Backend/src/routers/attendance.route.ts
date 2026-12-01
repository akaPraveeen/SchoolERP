import express from "express";

import {
    markAttendance,
    getAttendance,
    updateAttendance
} from "../controller/attendance.controller";

import { authenticate} from "../middleware/auth.middleware";
import { authorize } from "../middleware/role.middleware";
import { UserRole } from "../models/user.model";

const router = express.Router();

router.post(
    "/",
    authenticate,
    authorize(UserRole.ADMIN, UserRole.TEACHER),
    markAttendance
);

router.get(
    "/",
    authenticate,
    authorize(UserRole.ADMIN, UserRole.TEACHER),
    getAttendance
);

router.put(
    "/:id",
    authenticate,
    authorize(UserRole.ADMIN, UserRole.TEACHER),
    updateAttendance
);

export default router;
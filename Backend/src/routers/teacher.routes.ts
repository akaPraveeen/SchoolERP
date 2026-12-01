import express from "express";

import {
    createTeacher,
    getTeachers,
    updateTeacher,
    deleteTeacher
} from "../controller/teacher.controller";

import { authenticate} from "../middleware/auth.middleware";
import {authorize} from "../middleware/role.middleware";
import { UserRole } from "../models/user.model";

const router = express.Router();

router.post("/", authenticate, authorize(UserRole.ADMIN), createTeacher);

router.get("/", authenticate, getTeachers);

router.put("/:id", authenticate, authorize(UserRole.ADMIN), updateTeacher);

router.delete("/:id", authenticate, authorize(UserRole.ADMIN), deleteTeacher);

export default router;
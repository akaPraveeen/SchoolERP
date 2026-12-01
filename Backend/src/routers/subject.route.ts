import express from "express";

import {
    createSubject,
    getSubjects,
    updateSubject,
    deleteSubject
} from "../controller/subject.controller";

import { authenticate} from "../middleware/auth.middleware";
import { authorize } from "../middleware/role.middleware";

import { UserRole } from "../models/user.model";

const router = express.Router();

router.post("/", authenticate, authorize(UserRole.ADMIN), createSubject);

router.get("/", authenticate, getSubjects);

router.put("/:id", authenticate, authorize(UserRole.ADMIN), updateSubject);

router.delete("/:id", authenticate, authorize(UserRole.ADMIN), deleteSubject);

export default router;
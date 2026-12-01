import express from "express";

import {
    createClass,
    getClasses,
    updateClass,
    deleteClass
} from "../controller/class.controller";

import { authenticate } from "../middleware/auth.middleware";
import { authorize } from "../middleware/role.middleware";
import { UserRole } from "../models/user.model";

const router = express.Router();

router.post("/", authenticate, authorize(UserRole.ADMIN), createClass);

router.get("/", authenticate, getClasses);

router.put("/:id", authenticate, authorize(UserRole.ADMIN), updateClass);

router.delete("/:id", authenticate, authorize(UserRole.ADMIN), deleteClass);

export default router;
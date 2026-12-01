import express from "express";

import {
    createFee,
    getFees,
    updateFee,
    deleteFee
} from "../controller/fees.controller";

import { authenticate} from "../middleware/auth.middleware";
import { authorize } from "../middleware/role.middleware";
import { UserRole } from "../models/user.model";

const router = express.Router();

router.post("/", authenticate, authorize(UserRole.ADMIN), createFee);

router.get("/", authenticate, getFees);

router.put("/:id", authenticate, authorize(UserRole.ADMIN), updateFee);

router.delete("/:id", authenticate, authorize(UserRole.ADMIN), deleteFee);

export default router;
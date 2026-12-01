import express from "express";
import { signup ,signin } from "../controller/auth.controller";

const router = express.Router();

// Signup route 
router.post("/signup",signup);
router.post("/signin",signin)

router.get("/test",(req,res)=>{
    res.send("Auth router is working");
});

export default router;
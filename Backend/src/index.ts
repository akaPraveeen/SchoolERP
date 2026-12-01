import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db";

// Import routes
// Importing Routes
import authRouter from "./routers/auth.routes";
import studentRoutes from "./routers/student.route";
import teacherRoutes from "./routers/teacher.routes";
import classRoutes from "./routers/class.route";
import subjectRoutes from "./routers/subject.route";
import attendanceRoutes from "./routers/attendance.route";
import examRoutes from "./routers/exam.routes";
import feeRoutes from "./routers/fees.routes";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
connectDB();

// API routes
app.use("/api/auth", authRouter);
app.use("/api/students", studentRoutes);
app.use("/api/teachers", teacherRoutes);
app.use("/api/classes", classRoutes);
app.use("/api/subjects", subjectRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/exams", examRoutes);
app.use("/api/fees", feeRoutes);

// Test route
app.get("/", (req, res) => {
    res.send("School ERP Backend is running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
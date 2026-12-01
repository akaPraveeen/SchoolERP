import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import UserRole from "../models/user.model";


interface JwtPayload {
    userId: string;
    role: string;
}

// Verify JWT token
export const authenticate = async(
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        // Get token from Authorization header
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Access denied. No token provided"
            });
        }

        const token = authHeader.split(" ")[1];

        const secret = process.env.JWT_SECRET;

        if (!secret) {
            throw new Error("JWT_SECRET is not configured");
        }

        // Verify token
        const decoded = jwt.verify(token, secret) as JwtPayload;

        // Store user details in request
        req.user = {
            userId: decoded.userId,
            role: decoded.role
        };

        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};
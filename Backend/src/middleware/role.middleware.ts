import { Request, Response, NextFunction } from "express";

export const authorize = (...allowedRoles: string[]) => {

    return (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {

        // Check authentication first
        if (!req.user) {
            return res.status(401).json({
                message: "Please login first"
            });
        }

        // Check user's role
        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                message: "You don't have permission to access this route"
            });
        }

        next();
    };
};
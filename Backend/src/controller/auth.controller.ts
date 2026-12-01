import {Request, Response} from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User, { UserRole } from "../models/user.model";

// SIGNUP API
export const signup = async (req:Request,res:Response)=>{
    try {
        // 1.Get data from frontend
        const { username, email, password} = req.body;

        // 2. Check all fields
        if(!username || !email || !password){
            return res.status(400).json({
                message: "All fields are required"
            });
        }
        // 3.check if user already exists
        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(409).json({
                message:"User already exists"
            });
        }
        // 4.Hash the password
        const hashedPassword = await bcrypt.hash(password,10);

        // 5.Create user
        const newUser = await User.create({
            username,
            email,
            password:hashedPassword,
            role:UserRole.STUDENT
        });
        // 7.Send response
        return res.status(201).json({
            message:"User registered sucessfully",
            user:{
                id:newUser._id,
                name:newUser.username,
                email:newUser.email,
                role:newUser.role
            }
        });
    } catch (error) {
        console.error("Signup error:",error);
        res.status(500).json({
            message:"Internal sercer error"
        });
    }
};

// SIGNIN API
export const signin = async (req:Request,res:Response) => {
    try {
        // 1. Get email and password
        const { email, password } = req.body;

        // 2. Validate fields
        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        // 3. Find user in database
        // Password is select:false, so explicitly include it
        const user = await User.findOne({
            email: email.trim().toLowerCase()
        }).select("+password");

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // 4. Compare entered password with hashed password
        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordCorrect) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // 5. Generate JWT token
        const secret = process.env.JWT_SECRET;

        if (!secret) {
            throw new Error("JWT_SECRET is not configured");
        }

        const token = jwt.sign(
            {
                userId: user._id.toString(),
                role: user.role
            },
            secret,
            { expiresIn: "1d" }
        );

        // 6. Send response
        return res.status(200).json({
            message: "Signin successful",
            token,
            user: {
                id: user._id,
                name: user.username,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Signin error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
}
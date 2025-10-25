import asyncHandler from "./asyncHandler.js";
import jwt from "jsonwebtoken";
import UserModel from "../models/user.Model.js";


const authenticateUser = asyncHandler(async (req, res, next) => { 
    const token = req.cookies.jwt

    if (!token) {
        res.status(401);
        throw new Error("Not authorized, token missing");
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await UserModel.findById(decoded.userId).select(
          '-password'
        );
        if (!user) {
            res.status(401);
            throw new Error("Not authorized, user not found");
        }
        if (!user.isVerified) {
            res.status(401);
            throw new Error("Email not verified");
            
        }
        req.user = user;
        next();
    } catch (error) {
        res.status(401);
        throw new Error("Not authorized, token invalid");
    }
})



export { authenticateUser };
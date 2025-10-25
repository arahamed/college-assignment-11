import express from "express";
import {
  loginUser,
  logoutUser,
  newpassword,
  registerUser,
  sendVerificationEmail,
  verifyEmail,
} from '../controllers/user.Controllers.js';
import { authenticateUser } from "../middlewares/authMiddleware.js";


const userRoutes = express.Router();

userRoutes.route("/").post(registerUser);
userRoutes.post("/send-verification-email", sendVerificationEmail);
userRoutes.post("/verify-email", verifyEmail);
userRoutes.post('/login', loginUser);
userRoutes.post('/logout', logoutUser);
userRoutes.put('/update-password',authenticateUser, newpassword);
  


export default userRoutes;
import express from "express";
import {
  checkAuth,
  login,
  logout,
  signup,
  sendOTP,
  verifyOTP,
  verifySignupOTP,
} from "../controllers/auth.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";
import { updateProfile } from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/signup", signup);

router.post("/verify-signup-otp", verifySignupOTP);

router.post("/login", login);

router.post("/verify-otp", verifyOTP);

router.post("/send-otp", sendOTP);

router.post("/logout", logout);

router.put("/updateProfile", protectRoute, updateProfile);

router.get("/check", protectRoute, checkAuth);

export default router;

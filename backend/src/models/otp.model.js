import mongoose from "mongoose";
import { otpEmailTemplate } from "../utils/emailTemplate.js";
import sendEmail from "../utils/mailSender.js";

const OTPSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
  },
  otp: {
    type: String,
    required: true,
  },
  fullName: {
    type: String,
    default: "User",
  },
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 300, // Document will be automatically deleted after 5 minutes (300 seconds)
  },
});

// Function to send verification email


        async function sendVerificationEmail(email , otp,fullName) {
          const message = otpEmailTemplate(otp,fullName);
          await sendEmail({
            email: email,
            subject: 'Chatty! - Account Verification',
            message,
        });}

// Pre-save hook to send email before saving OTP to database
OTPSchema.pre("save", async function (next) {
  // Only send email if this is a new document
  if (this.isNew) {
    await sendVerificationEmail(this.email, this.otp, this.fullName);
  }
  next();
});

const OTP = mongoose.model("OTP", OTPSchema);

export default OTP;

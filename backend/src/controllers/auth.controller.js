import User from "../models/user.model.js";
import OTP from "../models/otp.model.js";
import bcrypt from "bcryptjs";
import { generateToken } from "../lib/utils.js";
import cloudinary from "../lib/cloudinary.js";
import otpGenerator from "otp-generator";

//signup handler (Step 1: Send OTP for verification)

export const signup = async (req, res) => {
  try {
    const { email, password, fullName } = req.body;
    // Validate input
    if (!email || !password || !fullName) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters",
      });
    }
    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ 
        success: false,
        message: "User already exists" 
      });
    }

    // Generate and send OTP
    let otp = otpGenerator.generate(6, {
      upperCaseAlphabets: false,
      lowerCaseAlphabets: false,
      specialChars: false,
    });

    // Check if OTP is unique
    let result = await OTP.findOne({ otp: otp });
    while (result) {
      otp = otpGenerator.generate(6, {
        upperCaseAlphabets: false,
        lowerCaseAlphabets: false,
        specialChars: false,
      });
      result = await OTP.findOne({ otp: otp });
    }

    // Create OTP entry in database
    const otpPayload = { email, otp, fullName };
    await OTP.create(otpPayload);

    console.log("Signup OTP generated and sent:", otp);

    return res.status(200).json({
      success: true,
      message: "OTP sent to your email. Please verify to complete signup.",
      requiresOTP: true,
      email: email,
    });
  } catch (error) {
    console.log("Error in signup:", error);
    res.status(500).json({
      success: false,
      message: "Internal Server error",
    });
  }
};

//verify signup OTP and create account (Step 2: Verify OTP and create user)
export const verifySignupOTP = async (req, res) => {
  try {
    const { email, otp, password, fullName } = req.body;

    // Validate input
    if (!email || !otp || !password || !fullName) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    // Find most recent OTP for the user
    const recentOtp = await OTP.find({ email })
      .sort({ createdAt: -1 })
      .limit(1);

    // Validate OTP
    if (recentOtp.length === 0) {
      return res.status(400).json({
        success: false,
        message: "OTP expired or not found. Please request a new one.",
      });
    }

    if (otp !== recentOtp[0].otp) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP. Please try again.",
      });
    }

    // OTP is valid, create user
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      email,
      password: hashedPassword,
      fullName,
    });

    await newUser.save();

    // Generate token
    const token = generateToken(newUser._id, res);

    // Delete used OTP
    await OTP.deleteOne({ _id: recentOtp[0]._id });

    console.log("User registered successfully after OTP verification");

    return res.status(201).json({
      success: true,
      message: "Account created successfully",
      _id: newUser._id,
      email: newUser.email,
      fullName: newUser.fullName,
      profilePic: newUser.profilePic,
      token,
    });
  } catch (error) {
    console.log("Error in verifySignupOTP:", error);
    res.status(500).json({
      success: false,
      message: "Internal Server error",
    });
  }
};

//send OTP handler
export const sendOTP = async (req, res) => {
  try {
    const { email } = req.body;

    // Validate input
    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User not found. Please sign up first.",
      });
    }

    // Generate 6-digit OTP
    let otp = otpGenerator.generate(6, {
      upperCaseAlphabets: false,
      lowerCaseAlphabets: false,
      specialChars: false,
    });

    // Check if OTP is unique
    let result = await OTP.findOne({ otp: otp });
    while (result) {
      otp = otpGenerator.generate(6, {
        upperCaseAlphabets: false,
        lowerCaseAlphabets: false,
        specialChars: false,
      });
      result = await OTP.findOne({ otp: otp });
    }

    // Create OTP entry in database (email will be sent via pre-save hook)
    const otpPayload = { email, otp, fullName: user.fullName };
    await OTP.create(otpPayload);

    console.log("OTP generated and sent:", otp);

    return res.status(200).json({
      success: true,
      message: "OTP sent successfully to your email",
    });
  } catch (error) {
    console.log("Error in sendOTP:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to send OTP. Please try again.",
    });
  }
};

//login handler (Step 1: Verify credentials and send OTP)
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    // Validate input
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }
    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid credentials",
      });
    }
    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    // Generate and send OTP
    let otp = otpGenerator.generate(6, {
      upperCaseAlphabets: false,
      lowerCaseAlphabets: false,
      specialChars: false,
    });

    // Check if OTP is unique
    let result = await OTP.findOne({ otp: otp });
    while (result) {
      otp = otpGenerator.generate(6, {
        upperCaseAlphabets: false,
        lowerCaseAlphabets: false,
        specialChars: false,
      });
      result = await OTP.findOne({ otp: otp });
    }

    // Create OTP entry in database
    const otpPayload = { email, otp, fullName: user.fullName };
    await OTP.create(otpPayload);

    console.log("Login credentials verified, OTP sent");

    // Return response indicating OTP has been sent
    res.status(200).json({
      success: true,
      message: "OTP sent to your email. Please verify to complete login.",
      requiresOTP: true,
      email: user.email,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Internal Server error , Error during login",
    });
  }
};

//verify OTP and complete login (Step 2: Verify OTP and generate token)
export const verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;

    // Validate input
    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: "Email and OTP are required",
      });
    }

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User not found",
      });
    }

    // Find most recent OTP for the user
    const recentOtp = await OTP.find({ email })
      .sort({ createdAt: -1 })
      .limit(1);

    // Validate OTP
    if (recentOtp.length === 0) {
      return res.status(400).json({
        success: false,
        message: "OTP expired or not found. Please request a new one.",
      });
    }

    if (otp !== recentOtp[0].otp) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP. Please try again.",
      });
    }

    // OTP is valid, generate token and complete login
    const token = generateToken(user._id, res);

    // Delete used OTP
    await OTP.deleteOne({ _id: recentOtp[0]._id });

    console.log("OTP verified, user logged in successfully");

    res.status(200).json({
      success: true,
      message: "Login successful",
      _id: user._id,
      email: user.email,
      fullName: user.fullName,
      profilePic: user.profilePic,
      token,
    });
  } catch (error) {
    console.log("Error in verifyOTP:", error);
    return res.status(500).json({
      success: false,
      message: "Internal Server error during OTP verification",
    });
  }
};

//logout handler
export const logout = (req, res) => {
    try {
        res.cookie("jwt", "",{maxAge:0});
        return res.status(200).json({
            success: true,
            message: "Logged out successfully",
        });
    }
    catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal Server error , Unable to logout",
        });
    }
};


export const updateProfile = async (req, res) => {
    try {
        const {profilePic} = req.body;
        if(!profilePic){
            return res.status(400).json({
                success: false,
                message: "Profile picture is required",
            });
        }

        const userId = req.user._id;

        const uploadResponse = await cloudinary.uploader.upload(profilePic, {
            folder: "chatAPP",
            resource_type: "auto",
            overwrite: true,
            maxSize: 524 * 1024, // 5MB
            quality: "auto",
        });
        const updatedUser = await User.findByIdAndUpdate(
            userId,
            { profilePic: uploadResponse.secure_url },
            { new: true }
        );

        res.status(200).json(updatedUser);
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal Server error , Unable to update profile",
        });
    }
};

//check auth handler
export const checkAuth = async (req, res) => {
    try {
        if(req.user)
        {
            return res.status(200).json({
                success: true,
                message: "User Authenticated",
                user: req.user,
            });
        }
        else{
            return res.status(401).json({
                success: false,
                message: "Not authenticated",
            });
        }
        
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal Server error , Unable to authenticate",
        });
    }
};


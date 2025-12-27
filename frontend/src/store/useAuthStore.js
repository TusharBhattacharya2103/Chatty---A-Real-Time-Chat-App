import { create } from "zustand";
import { axiosInstance } from "../lib/axios.js";
import toast from "react-hot-toast";
import { useChatStore } from "./useChatStore.js";


const BASE_URL = import.meta.env.VITE_BACKEND_URL || 'https://chatty-backend-12q9.onrender.com';

export const useAuthStore = create((set) => ({
  authUser: null,
  isSigningUp: false,
  isLoggingIn: false,
  isUpdatingProfile: false,
  isVerifyingOTP: false,
  requiresOTP: false,
  otpEmail: null,

  isCheckingAuth: true,
  onlineUsers: [],

  setOnlineUsers: (onlineUsers) => set({ onlineUsers }),

  checkAuth: async () => {
    try {
      const res = await axiosInstance.get("/auth/check");

      // backend returns { success: true, message: 'User Authenticated', user }
      // but login/signup return user object directly — handle both shapes
      const user = res.data?.user || res.data;
      set({ authUser: user });
      useChatStore.getState().connect();
    } catch (error) {
      set({ authUser: null });
      console.log("Error checking auth", error);
    } finally {
      set({ isCheckingAuth: false });
    }
  },

  signup: async (data) => {
    set({ isSigningUp: true });
    try {
      const res = await axiosInstance.post("/auth/signup", data);
      
      // Check if OTP is required
      if (res.data.requiresOTP) {
        set({ 
          requiresOTP: true, 
          otpEmail: res.data.email,
          isSigningUp: false 
        });
        toast.success("OTP sent to your email!");
        return { requiresOTP: true, signupData: data };
      }
      
      // Old flow (if OTP is not enabled)
      set({ authUser: res.data });
      useChatStore.getState().connect();
      toast.success("Account created successfully!");
      return { requiresOTP: false };
    } catch (error) {
      toast.error(error.response?.data?.message || "Error signing up");
      set({ isSigningUp: false });
      throw error;
    }
  },

  verifySignupOTP: async (email, otp, password, fullName) => {
    set({ isVerifyingOTP: true });
    try {
      const res = await axiosInstance.post("/auth/verify-signup-otp", { 
        email, 
        otp, 
        password, 
        fullName 
      });
      set({ 
        authUser: res.data, 
        requiresOTP: false, 
        otpEmail: null 
      });
      useChatStore.getState().connect();
      toast.success("Account created successfully!");
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Invalid OTP");
      return false;
    } finally {
      set({ isVerifyingOTP: false });
    }
  },
  login: async (data) => {
    set({ isLoggingIn: true });
    try {
      const res = await axiosInstance.post("/auth/login", data);
      
      // Check if OTP is required
      if (res.data.requiresOTP) {
        set({ 
          requiresOTP: true, 
          otpEmail: res.data.email,
          isLoggingIn: false 
        });
        toast.success("OTP sent to your email!");
        return { requiresOTP: true };
      }
      
      // Old flow (if OTP is not enabled)
      set({ authUser: res.data });
      useChatStore.getState().connect();
      toast.success("Logged in successfully");
      return { requiresOTP: false };
    } catch (error) {
      toast.error(error.response?.data?.message || "Error logging in");
      set({ isLoggingIn: false });
      throw error;
    }
  },

  verifyOTP: async (email, otp) => {
    set({ isVerifyingOTP: true });
    try {
      const res = await axiosInstance.post("/auth/verify-otp", { email, otp });
      set({ 
        authUser: res.data, 
        requiresOTP: false, 
        otpEmail: null 
      });
      useChatStore.getState().connect();
      toast.success("Login successful!");
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Invalid OTP");
      return false;
    } finally {
      set({ isVerifyingOTP: false });
    }
  },

  resendOTP: async (email) => {
    try {
      await axiosInstance.post("/auth/send-otp", { email });
      toast.success("New OTP sent to your email!");
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to resend OTP");
      return false;
    }
  },

  cancelOTP: () => {
    set({ requiresOTP: false, otpEmail: null });
  },

  logout: async () => {
    try {
      await axiosInstance.post("/auth/logout");
      set({ authUser: null });
      useChatStore.getState().disconnect();
      toast.success("Logged out successfully");
    } catch (error) {
      console.log("Error logging out", error);
      toast.error("Error logging out");
    }
  },

  updateProfile: async (data) => {
    set({ isUpdatingProfile: true });
    try {
      const res = await axiosInstance.put("/auth/updateProfile", data);
      set({ authUser: res.data });
      toast.success("Profile updated successfully");
    } catch (error) {
      console.log("Error updating profile", error);
      toast.error(error.response?.data?.message || "Error updating profile");
    } finally {
      set({ isUpdatingProfile: false });
    }
  },
}));

import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import AuthImagePattern from "../components/AuthImagePattern";
import OTPInput from "../components/OTPInput";
import { Link } from "react-router-dom";
import { Eye, EyeOff, Loader2, Lock, Mail, MessageSquare, ArrowLeft } from "lucide-react";


const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const { 
    login, 
    isLoggingIn, 
    requiresOTP, 
    otpEmail, 
    verifyOTP, 
    isVerifyingOTP,
    resendOTP,
    cancelOTP 
  } = useAuthStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await login(formData);
  };

  const handleVerifyOTP = async (otp) => {
    const success = await verifyOTP(otpEmail, otp);
    if (success) {
      // Reset form
      setFormData({ email: "", password: "" });
    }
  };

  const handleResendOTP = async () => {
    await resendOTP(otpEmail);
  };

  const handleBackToLogin = () => {
    cancelOTP();
    setFormData({ email: "", password: "" });
  };


  return (
    <div className="h-screen grid lg:grid-cols-2">
      {/* Left Side - Form */}
      <div className="flex flex-col justify-center items-center p-6 sm:p-12">
        <div className="w-full max-w-md space-y-8">
          
          {/* Show OTP Input or Login Form */}
          {requiresOTP ? (
            <>
              {/* Back Button */}
              <button
                onClick={handleBackToLogin}
                className="btn btn-ghost btn-sm gap-2 mb-4"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Login
              </button>

              {/* OTP Input Component */}
              <OTPInput
                onVerify={handleVerifyOTP}
                onResend={handleResendOTP}
                isVerifying={isVerifyingOTP}
                email={otpEmail}
              />
            </>
          ) : (
            <>
              {/* Logo */}
              <div className="text-center mb-8">
                <div className="flex flex-col items-center gap-2 group">
                  <div
                    className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20
                  transition-colors"
                  >
                    <MessageSquare className="w-6 h-6 text-primary" />
                  </div>

                  <h1 className="text-2xl font-bold mt-2">Welcome Back</h1>

                  <p className="text-base-content/60">Sign in to your account</p>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6">

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Email</span>
              </label>
              <div className="relative">

                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none z-10">
                  <Mail className="h-5 w-5 text-base-content/40" />
                </div>


                <input
                  type="email"
                  className={`input input-bordered w-full pl-10`}
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>

            </div>


            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Password</span>

              </label>
              <div className="relative">
                
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none z-10">
                  <Lock className="h-5 w-5 text-base-content/40" />
                </div>

                <input
                  type={showPassword ? "text" : "password"}
                  className={`input input-bordered w-full pl-10`}
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-base-content/40" />
                  ) : (
                    <Eye className="h-5 w-5 text-base-content/40" />
                  )}
                </button>
              </div>
            </div>



            <button
              type="submit"
              className="btn btn-primary w-full"
              disabled={isLoggingIn}
            >
              {isLoggingIn ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Loading...
                </>
              ) : (
                "Sign in"
              )}
            </button>
              </form>

              <div className="text-center">
                <p className="text-base-content/60">
                  Don&apos;t have an account?{" "}
                  <Link to="/signup" className="link link-primary">
                    Create account
                  </Link>
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Right Side - Image/Pattern */}
      <AuthImagePattern
        title={requiresOTP ? "Verify Your Identity" : "Welcome back!"}
        subtitle={
          requiresOTP 
            ? "Enter the 6-digit code sent to your email to complete login."
            : "Sign in to continue your conversations and catch up with your messages."
        }
      />
    </div>
  );
};
export default LoginPage;

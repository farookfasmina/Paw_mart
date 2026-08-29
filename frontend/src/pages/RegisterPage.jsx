import React, { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../store/slices/authSlice";
import { verifyOtpApi, resendOtpApi } from "../api/authApi";

export default function RegisterPage() {
  const [searchParams] = useSearchParams();
  const defaultRole = searchParams.get("role") || "customer";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState(defaultRole);
  const [shopName, setShopName] = useState("");

  // Email OTP state
  const [step, setStep] = useState("register"); // "register" | "verify"
  const [otpCode, setOtpCode] = useState("");
  const [otpDemo, setOtpDemo] = useState("");
  const [otpError, setOtpError] = useState("");
  const [otpSuccess, setOtpSuccess] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { error } = useSelector((state) => state.auth);

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setOtpError("");
    const payload = { name, email, password, role, shopName: role === "vendor" ? shopName : undefined };
    const result = await dispatch(registerUser(payload));

    if (registerUser.fulfilled.match(result)) {
      if (result.payload?.requiresOtp) {
        setOtpDemo(result.payload.otpDemo || "");
        setStep("verify");
      } else {
        redirectRole(role);
      }
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (!otpCode || otpCode.length < 6) {
      setOtpError("Please enter your complete 6-digit OTP verification code.");
      return;
    }

    setIsVerifying(true);
    setOtpError("");
    try {
      const res = await verifyOtpApi({ email, otp: otpCode });
      if (res.token) {
        localStorage.setItem("pawmart_token", res.token);
        localStorage.setItem("pawmart_user", JSON.stringify(res));
      }
      setOtpSuccess("Email verified successfully! Logging you in...");
      setTimeout(() => redirectRole(res.role || role), 1200);
    } catch (err) {
      setOtpError(err.response?.data?.message || "Invalid or expired OTP code.");
    } finally {
      setIsVerifying(false);
    }
  };

  const handleResendOtp = async () => {
    setOtpError("");
    setOtpSuccess("");
    try {
      const res = await resendOtpApi({ email });
      setOtpSuccess("A new 6-digit OTP code has been sent to your email!");
      if (res.otpDemo) setOtpDemo(res.otpDemo);
    } catch (err) {
      setOtpError(err.response?.data?.message || "Failed to resend OTP.");
    }
  };

  const redirectRole = (userRole) => {
    if (userRole === "vendor") navigate("/vendor/dashboard");
    else if (userRole === "admin") navigate("/admin/dashboard");
    else if (userRole === "delivery") navigate("/delivery/dashboard");
    else navigate("/catalog");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-gray-200 shadow-lg space-y-6">
        {step === "register" ? (
          <>
            <div className="text-center">
              <div className="w-12 h-12 bg-amber rounded-full flex items-center justify-center text-2xl mx-auto mb-2">
                🐾
              </div>
              <h2 className="text-2xl font-black text-navy">Create PawMart Account</h2>
              <p className="text-xs text-gray-500 mt-1">Email verification OTP code will be sent to your inbox</p>
            </div>

            {error && (
              <div className="bg-red-50 text-red-700 text-xs p-3 rounded-xl border border-red-200">
                {error}
              </div>
            )}

            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-navy mb-1">Account Role</label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setRole("customer")}
                    className={`py-2 px-3 rounded-xl font-bold border transition-colors ${
                      role === "customer" ? "bg-amber text-navy border-amber" : "bg-gray-50 text-gray-600 border-gray-200"
                    }`}
                  >
                    🐶 Customer
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole("vendor")}
                    className={`py-2 px-3 rounded-xl font-bold border transition-colors ${
                      role === "vendor" ? "bg-amber text-navy border-amber" : "bg-gray-50 text-gray-600 border-gray-200"
                    }`}
                  >
                    🏪 Vendor Store
                  </button>
                </div>
              </div>

              {role === "vendor" && (
                <div>
                  <label className="block text-xs font-bold text-navy mb-1">Shop / Storefront Name</label>
                  <input
                    type="text"
                    required
                    value={shopName}
                    onChange={(e) => setShopName(e.target.value)}
                    placeholder="e.g. Happy Tails Pet Boutique"
                    className="w-full bg-gray-50 text-xs text-navy p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-amber"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-navy mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Miller"
                  className="w-full bg-gray-50 text-xs text-navy p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-amber"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-navy mb-1">Email Address (For Email OTP)</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@example.com"
                  className="w-full bg-gray-50 text-xs text-navy p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-amber"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-navy mb-1">Password</label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-gray-50 text-xs text-navy p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-amber"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#F5A623] hover:bg-amber-light text-black font-extrabold py-3.5 rounded-full text-xs transition-all shadow-md cursor-pointer"
              >
                Register & Send Email OTP →
              </button>
            </form>

            <p className="text-center text-xs text-gray-500">
              Already have an account?{" "}
              <Link to="/login" className="text-navy font-bold hover:underline">
                Sign In
              </Link>
            </p>
          </>
        ) : (
          /* STEP 2: EMAIL OTP VERIFICATION SCREEN */
          <>
            <div className="text-center space-y-2">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center text-3xl mx-auto border-2 border-emerald-300">
                ✉️
              </div>
              <h2 className="text-2xl font-black text-navy">Email Verification Code</h2>
              <p className="text-xs text-gray-500">
                We sent a 6-digit OTP code to <strong className="text-navy">{email}</strong>
              </p>

              {otpDemo && (
                <div className="bg-amber-50 border border-amber-300 text-amber-900 p-2.5 rounded-xl text-xs font-bold">
                  ⚡ Sandbox OTP Code: <span className="tracking-widest text-base font-black text-black">{otpDemo}</span>
                </div>
              )}
            </div>

            {otpError && (
              <div className="bg-red-50 text-red-700 text-xs p-3 rounded-xl border border-red-200">
                {otpError}
              </div>
            )}

            {otpSuccess && (
              <div className="bg-emerald-50 text-emerald-800 text-xs p-3 rounded-xl border border-emerald-200 font-bold">
                {otpSuccess}
              </div>
            )}

            <form onSubmit={handleVerifyOtp} className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-center text-navy mb-2">Enter 6-Digit Email OTP</label>
                <input
                  type="text"
                  maxLength={6}
                  required
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ""))}
                  placeholder="849201"
                  className="w-full bg-gray-50 text-center text-2xl font-black tracking-[10px] text-navy p-4 rounded-2xl border-2 border-amber focus:outline-none focus:ring-2 focus:ring-amber/50"
                />
              </div>

              <button
                type="submit"
                disabled={isVerifying}
                className="w-full bg-[#046A38] hover:bg-emerald-700 text-white font-extrabold py-3.5 rounded-full text-xs transition-all shadow-lg hover:scale-105 cursor-pointer disabled:opacity-50"
              >
                {isVerifying ? "Verifying OTP..." : "Verify OTP & Activate Account →"}
              </button>
            </form>

            <div className="flex items-center justify-between text-xs pt-2 border-t border-gray-100">
              <button
                onClick={handleResendOtp}
                className="text-amber-900 font-bold hover:underline"
              >
                Didn't receive email? Resend OTP
              </button>
              <button
                onClick={() => setStep("register")}
                className="text-gray-400 hover:text-navy"
              >
                Change Email
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { Link } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");

  const handleReset = (e) => {
    e.preventDefault();
    console.log("Password reset link sent to:", email);
    alert("Password reset link sent to your email!");
  };

  return (
    <div className="min-h-screen bg-black text-gray-100 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-gray-900 border border-gray-800 rounded-2xl p-8 shadow-xl max-w-md w-full"
      >
        <h2 className="text-3xl font-bold text-center mb-2 text-[#C9A12F]">
          Forgot Password?
        </h2>
        <p className="text-center text-gray-400 mb-8">
          Enter your registered email to reset your password.
        </p>

        <form onSubmit={handleReset} className="space-y-5">
          <div>
            <label className="block text-gray-300 mb-1">Email Address</label>
            <div className="flex items-center bg-gray-800 rounded-lg border border-gray-700">
              <Mail className="ml-3 text-gray-400" size={20} />
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent outline-none px-3 py-2 text-gray-100"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#C9A12F] hover:bg-[#B38F2C] text-black font-semibold py-2 rounded-lg transition"
          >
            Send Reset Link
          </button>
        </form>

        <p className="text-center text-gray-400 text-sm mt-6">
          Remembered your password?{" "}
          <Link
            to="/login"
            className="text-[#C9A12F] font-medium hover:underline"
          >
            Back to Login
          </Link>
        </p>
      </motion.div>
    </div>
  );
}

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, Lock, User, Eye, EyeOff } from "lucide-react";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const BASE_URL = "http://localhost:8080";

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`${BASE_URL}/user/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      if (!response.ok) {
        throw new Error("Registration failed. Please try again.");
      }

      const message = await response.text();
      alert(message || "✅ Registration successful!");
      navigate("/login"); // redirect to login page
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-gray-100 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-gray-900 border border-gray-800 rounded-2xl p-8 shadow-xl max-w-md w-full"
      >
        {/* Title */}
        <h2 className="text-3xl font-bold text-center mb-2 text-[#C9A12F]">
          Create Account
        </h2>
        <p className="text-center text-gray-400 mb-8">
          Join <span className="text-[#C9A12F]">QGenAI</span> and start creating smart question papers!
        </p>

        {/* Register Form */}
        <form onSubmit={handleRegister} className="space-y-5">
          {/* Name Field */}
          <div>
            <label className="block text-gray-300 mb-1">Full Name</label>
            <div className="flex items-center bg-gray-800 rounded-lg border border-gray-700">
              <User className="ml-3 text-gray-400" size={20} />
              <input
                type="text"
                required
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                className="w-full bg-transparent outline-none px-3 py-2 text-gray-100"
              />
            </div>
          </div>

          {/* Email Field */}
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
                autoComplete="email"
                className="w-full bg-transparent outline-none px-3 py-2 text-gray-100"
              />
            </div>
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-gray-300 mb-1">Password</label>
            <div className="flex items-center bg-gray-800 rounded-lg border border-gray-700">
              <Lock className="ml-3 text-gray-400" size={20} />
              <input
                type={showPass ? "text" : "password"}
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
                className="w-full bg-transparent outline-none px-3 py-2 text-gray-100"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="pr-3 text-gray-400 hover:text-[#C9A12F]"
              >
                {showPass ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {/* Register Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-[#C9A12F] hover:bg-[#B38F2C] text-black font-semibold py-2 rounded-lg transition ${
              loading ? "opacity-60 cursor-not-allowed" : ""
            }`}
          >
            {loading ? "Creating Account..." : "Register"}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-grow border-t border-gray-700"></div>
          <span className="px-3 text-gray-500 text-sm">or</span>
          <div className="flex-grow border-t border-gray-700"></div>
        </div>

        {/* Login Redirect */}
        <p className="text-center text-gray-400 text-sm">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-[#C9A12F] font-medium hover:underline"
          >
            Login
          </Link>
        </p>
      </motion.div>
    </div>
  );
}

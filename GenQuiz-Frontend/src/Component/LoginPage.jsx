import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const BASE_URL = "http://localhost:8080";

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`${BASE_URL}/user/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        // try to get error message from JSON, otherwise fallback
        let errMsg = "Invalid email or password";
        try {
          const errJson = await response.json();
          if (errJson && errJson.message) errMsg = errJson.message;
        } catch (_) { /* ignore */ }
        throw new Error(errMsg);
      }

      // response might be plain text (old backend) or JSON { token: "..." }
      let token = null;
      const contentType = response.headers.get("content-type") || "";
      if (contentType.includes("application/json")) {
        const data = await response.json();
        // support both { token: "..." } and { token: "...", success: true }
        token = data.token || data.jwt || (typeof data === "string" ? data : null);
      } else {
        token = await response.text();
      }

      if (!token) throw new Error("Login succeeded but no token received");

      console.log("JWT Token:", token);

      // Store token and email
      localStorage.setItem("jwtToken", token);
      localStorage.setItem("userEmail", email);

      // Notify other components (Navbar) that auth changed
      window.dispatchEvent(new Event("authChange"));

      alert("Login successful ✅");
      navigate("/"); // redirect to dashboard/home
    } catch (err) {
      alert(err.message || "Login failed");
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
        <h2 className="text-3xl font-bold text-center mb-2 text-[#C9A12F]">
          Welcome Back
        </h2>
        <p className="text-center text-gray-400 mb-8">
          Login to your <span className="text-[#C9A12F]">QGenAI</span> account
        </p>

        <form onSubmit={handleLogin} className="space-y-5">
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

          <div className="text-right">
            <Link to="/forgot-password" className="text-sm text-[#C9A12F] hover:underline">
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-[#C9A12F] hover:bg-[#B38F2C] text-black font-semibold py-2 rounded-lg transition ${
              loading ? "opacity-60 cursor-not-allowed" : ""
            }`}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="flex items-center my-6">
          <div className="flex-grow border-t border-gray-700"></div>
          <span className="px-3 text-gray-500 text-sm">or</span>
          <div className="flex-grow border-t border-gray-700"></div>
        </div>

        <p className="text-center text-gray-400 text-sm">
          Don’t have an account?{" "}
          <Link to="/register" className="text-[#C9A12F] font-medium hover:underline">
            Register
          </Link>
        </p>
      </motion.div>
    </div>
  );
}

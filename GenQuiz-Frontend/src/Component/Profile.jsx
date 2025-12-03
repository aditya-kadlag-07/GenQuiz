import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LogOut,
  Mail,
  User,
  FileText,
  Trophy,
  Sparkles,
  Settings,
  ShieldCheck,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();
  const userEmail = localStorage.getItem("userEmail");
  const username = userEmail ? userEmail.split("@")[0] : "User";
  const userRole = "Student"; // can be made dynamic later
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("jwtToken");
    localStorage.removeItem("userEmail");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-950 to-black text-gray-100 flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute w-80 h-80 bg-[#C9A12F]/10 rounded-full blur-3xl top-10 left-10 animate-pulse"></div>
      <div className="absolute w-80 h-80 bg-[#C9A12F]/10 rounded-full blur-3xl bottom-10 right-10 animate-pulse"></div>

      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 bg-gray-900/70 backdrop-blur-md border border-gray-800 rounded-2xl p-8 shadow-[0_0_30px_-5px_rgba(201,161,47,0.2)] max-w-2xl w-full text-center"
      >
        {/* Avatar */}
        <motion.div
          initial={{ y: -10 }}
          animate={{ y: 0 }}
          transition={{ repeat: Infinity, duration: 2, repeatType: "reverse" }}
          className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-r from-[#C9A12F] to-[#B48A24] flex items-center justify-center shadow-lg ring-4 ring-[#C9A12F]/30"
        >
          <User size={56} className="text-black" />
        </motion.div>

        {/* Basic Info */}
        <h2 className="text-4xl font-bold text-[#C9A12F] capitalize tracking-wide">
          {username}
        </h2>
        <p className="text-gray-400 flex justify-center items-center gap-2 mt-2">
          <Mail size={16} /> {userEmail}
        </p>
        <p className="text-sm text-gray-500 italic mt-1">
          <ShieldCheck size={14} className="inline-block mr-1" />
          Role: {userRole}
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex justify-center gap-4 flex-wrap">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => alert("Edit Profile coming soon ✨")}
            className="bg-[#C9A12F] hover:bg-[#B38F2C] text-black font-semibold px-6 py-2 rounded-lg shadow-lg flex items-center gap-2 transition"
          >
            <Settings size={18} /> Edit Profile
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowLogoutConfirm(true)}
            className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-2 rounded-lg shadow-lg flex items-center gap-2 transition"
          >
            <LogOut size={18} /> Logout
          </motion.button>
        </div>

        {/* Stats Section */}
        <div className="grid sm:grid-cols-3 gap-5 mt-12">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-gray-800/60 p-5 rounded-xl border border-gray-700 hover:border-[#C9A12F]/60 transition shadow-md"
          >
            <FileText size={30} className="mx-auto text-[#C9A12F] mb-2" />
            <h3 className="text-2xl font-bold text-[#C9A12F]">12</h3>
            <p className="text-gray-400 text-sm">Papers Generated</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-gray-800/60 p-5 rounded-xl border border-gray-700 hover:border-[#C9A12F]/60 transition shadow-md"
          >
            <Trophy size={30} className="mx-auto text-[#C9A12F] mb-2" />
            <h3 className="text-2xl font-bold text-[#C9A12F]">6</h3>
            <p className="text-gray-400 text-sm">Tests Attempted</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-gray-800/60 p-5 rounded-xl border border-gray-700 hover:border-[#C9A12F]/60 transition shadow-md"
          >
            <Sparkles size={30} className="mx-auto text-[#C9A12F] mb-2" />
            <h3 className="text-2xl font-bold text-[#C9A12F]">98%</h3>
            <p className="text-gray-400 text-sm">Accuracy Rate</p>
          </motion.div>
        </div>

        {/* Motivational Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-10 italic text-gray-400 text-sm"
        >
          “AI will never replace great teachers, but it will empower them to be
          even greater.” 💡
        </motion.div>
      </motion.div>

      {/* Logout Confirmation Modal */}
      <AnimatePresence>
        {showLogoutConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-gray-900 border border-gray-700 rounded-xl p-6 text-center shadow-xl w-[90%] max-w-sm"
            >
              <h3 className="text-xl font-semibold text-[#C9A12F] mb-3">
                Confirm Logout
              </h3>
              <p className="text-gray-400 mb-6">
                Are you sure you want to log out of your QGenAI account?
              </p>
              <div className="flex justify-center gap-4">
                <button
                  onClick={() => setShowLogoutConfirm(false)}
                  className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-md text-gray-200 font-medium transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-md text-white font-semibold transition"
                >
                  Logout
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

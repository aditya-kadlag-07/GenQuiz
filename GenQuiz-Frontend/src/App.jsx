import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./Component/Navbar";
import Footer from "./Component/Footer";
import Dashboard from "./Pages/Dashboard";
import QuestionPaperGenerator from "./Component/QuestionGenrator";
import LoginPage from "./Component/LoginPage";
import RegisterPage from "./Component/RegisterPage";
import ForgotPassword from "./Component/ForgotPassword";
import Profile from "./Component/Profile";
import QuizPage from "./Component/QuizPage";
import ScoreHistory from "./Component/ScoreHistory";

export default function App() {
  return (
    <>
      {/* ✅ Navbar always visible */}
      <Navbar />

      <main className="pt-20 min-h-[calc(100vh-160px)] bg-black text-gray-100">
        <Routes>
          {/* Main User Routes */}
          <Route path="/" element={<Dashboard />} />
          <Route path="/generate" element={<QuestionPaperGenerator />} />
          <Route path="/quiz/:subject" element={<QuizPage />} />

          {/* Auth Pages */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* User & Admin */}
          <Route path="/profile" element={<Profile />} />
          <Route path="/scores" element={<ScoreHistory />} />
          <Route
            path="/scores"
            element={
              <h2 className="text-center text-2xl mt-10 text-gray-200">
                Score History Page
              </h2>
            }
          />
          <Route
            path="/admin"
            element={
              <h2 className="text-center text-2xl mt-10 text-gray-200">
                Admin Panel Coming Soon
              </h2>
            }
          />

          {/* Optional: Fallback Route */}
          <Route
            path="*"
            element={
              <h2 className="text-center text-2xl mt-20 text-red-400">
                404 - Page Not Found 🚫
              </h2>
            }
          />
        </Routes>
      </main>

      {/* ✅ Footer always visible */}
      <Footer />
    </>
  );
}

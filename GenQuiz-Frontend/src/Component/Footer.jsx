import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-4 mt-12 border-t border-gray-800 text-center">
      <p className="text-sm">
        © {new Date().getFullYear()} <span className="text-[#C9A12F] font-semibold">QGenAI</span> — Empowering Smarter Learning with AI
      </p>
    </footer>
  );
}

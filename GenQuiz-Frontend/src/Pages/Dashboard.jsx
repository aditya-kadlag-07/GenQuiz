import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Trophy, UserCog, LogOut, MessageCircle, Send } from "lucide-react";
import { BASE_URL, getAuthHeaders } from "../utils/api";

export default function Dashboard() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [userInput, setUserInput] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("jwtToken");
    const userEmail = localStorage.getItem("userEmail");

    if (!token) {
      navigate("/login");
      return;
    }

    setUsername(userEmail?.split("@")[0] || "User");

    const verifyToken = async () => {
      try {
        const response = await fetch(`${BASE_URL}/user/protected`, {
          headers: getAuthHeaders(),
        });
        if (response.ok) {
          const text = await response.text();
          setMessage(text);
        } else {
          throw new Error("Invalid Token");
        }
      } catch {
        setMessage("Session expired. Please login again.");
        localStorage.removeItem("jwtToken");
        localStorage.removeItem("userEmail");
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };

    verifyToken();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("jwtToken");
    localStorage.removeItem("userEmail");
    navigate("/login");
  };

  const sendMessage = async () => {
    if (!userInput.trim()) return;
    setChatMessages(prev => [...prev, { sender: "user", text: userInput }]);

    try {
      const res = await fetch(`${BASE_URL}/api/chat?q=${encodeURIComponent(userInput)}`, {
        headers: getAuthHeaders(),
      });
      const reply = await res.text();
      setChatMessages(prev => [...prev, { sender: "bot", text: reply }]);
    } catch {
      setChatMessages(prev => [...prev, { sender: "bot", text: "⚠️ Error connecting to chatbot." }]);
    }

    setUserInput("");
  };

  const closeChat = () => {
    setChatOpen(false);
    setChatMessages([]); // clear chat history when closing
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-[#C9A12F] text-xl">
        Loading Dashboard...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-gray-100 flex flex-col pt-20 px-6 pb-10 relative">
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center mb-14"
      >
        <h1 className="text-5xl font-bold text-[#C9A12F] mb-3">
          Welcome, <span className="text-white capitalize">{username}</span> 👋
        </h1>
        <p className="text-gray-400 text-lg">{message}</p>
        <p className="text-gray-500 mt-3 italic">Your AI-powered question-generation hub.</p>
      </motion.div>

      {/* Quick Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto mb-16 flex-1">
        {[
          {
            icon: FileText,
            title: "Generate Paper",
            desc: "Create AI-driven question sets instantly.",
            action: () => navigate("/generate")
          },
          {
            icon: Trophy,
            title: "Score History",
            desc: "Review your performance and trends.",
            action: () => navigate("/scores")
          },
          {
            icon: UserCog,
            title: "Admin Tools",
            desc: "Manage content & exports for exams.",
            action: () => navigate("/admin")
          }
        ].map((card, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.07, boxShadow: "0px 12px 32px rgba(0,0,0,0.5)" }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 * i, duration: 0.7 }}
            onClick={card.action}
            className="cursor-pointer bg-gray-900 border border-gray-800 p-8 rounded-3xl shadow-lg hover:border-[#C9A12F] transition-all"
          >
            <card.icon className="text-[#C9A12F] mb-6" size={50} />
            <h3 className="text-2xl font-semibold mb-2 text-[#C9A12F]">{card.title}</h3>
            <p className="text-gray-400">{card.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Chatbot Floating Icon */}
      <motion.button
        onClick={() => setChatOpen(!chatOpen)}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 bg-[#C9A12F] text-black rounded-full p-4 shadow-2xl hover:bg-[#B38F2C] transition-colors"
      >
        <MessageCircle size={30} />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="fixed bottom-24 right-8 w-96 bg-gray-900 border border-gray-700 rounded-3xl shadow-2xl flex flex-col"
          >
            <div className="bg-[#C9A12F] text-black font-semibold py-4 px-6 rounded-t-3xl flex justify-between items-center">
              <span>AI Chat Assistant 🤖</span>
              <button onClick={closeChat} className="font-bold text-lg">×</button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4 max-h-96">
              {chatMessages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`px-4 py-3 rounded-lg max-w-[70%] ${msg.sender === "user" ? "bg-[#C9A12F] text-black" : "bg-gray-800 text-gray-200"}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex border-t border-gray-700 px-4 py-3">
              <input
                type="text"
                placeholder="Type your message..."
                value={userInput}
                onChange={e => setUserInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && sendMessage()}
                className="flex-1 bg-gray-800 text-gray-100 px-4 py-2 rounded-l-2xl outline-none"
              />
              <button
                onClick={sendMessage}
                className="bg-[#C9A12F] text-black px-5 py-2 rounded-r-2xl hover:bg-[#B38F2C] transition-colors"
              >
                <Send size={20} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Logout Button */}
      <div className="text-center mt-10">
        <motion.button
          whileHover={{ scale: 1.1, backgroundColor: "#FF5E5E" }}
          whileTap={{ scale: 0.95 }}
          onClick={handleLogout}
          className="bg-gradient-to-r from-red-600 to-red-500 text-white font-bold px-12 py-4 rounded-full shadow-xl inline-flex items-center gap-4 transition-all"
        >
          <LogOut size={26} />
          <span className="text-lg">Logout</span>
        </motion.button>
      </div>
    </div>
  );
}

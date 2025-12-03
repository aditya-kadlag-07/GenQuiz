import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function ScoreHistory() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const BASE_URL = "http://localhost:8080/api/scores";

  useEffect(() => {
    const token = localStorage.getItem("jwtToken");
    const email = localStorage.getItem("userEmail");
    if (!token || !email) {
      navigate("/login");
      return;
    }

    axios.get(`${BASE_URL}/user/${encodeURIComponent(email)}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => {
        setHistory(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching score history:", err);
        setError("Could not fetch your score history.");
        setLoading(false);
      });
  }, [navigate]);

  if (loading) {
    return <p className="text-center text-[#C9A12F]">Loading your score history…</p>;
  }

  if (error) {
    return <p className="text-center text-red-500">{error}</p>;
  }

  return (
    <div className="min-h-screen bg-black text-gray-100 p-6">
      <div className="max-w-5xl mx-auto bg-gray-900 p-8 rounded-lg border border-gray-800 shadow-lg">
        <h1 className="text-3xl font-bold text-center text-[#C9A12F] mb-8">
          Your Score History
        </h1>

        {history.length === 0 ? (
          <p className="text-center text-gray-400">You haven’t taken any quizzes yet.</p>
        ) : (
          <table className="w-full text-left border-collapse border border-gray-700">
            <thead className="bg-gray-800 text-[#C9A12F]">
              <tr>
                <th className="border border-gray-700 px-4 py-2">Subject</th>
                <th className="border border-gray-700 px-4 py-2">Difficulty</th>
                <th className="border border-gray-700 px-4 py-2">Score</th>
                <th className="border border-gray-700 px-4 py-2">Total</th>
                <th className="border border-gray-700 px-4 py-2">Taken On</th>
              </tr>
            </thead>
            <tbody>
              {history.map((h, idx) => (
                <tr key={idx} className="hover:bg-gray-800 transition">
                  <td className="border border-gray-700 px-4 py-2">{h.subject}</td>
                  <td className="border border-gray-700 px-4 py-2">{h.difficulty}</td>
                  <td className="border border-gray-700 px-4 py-2 text-green-400">{h.score}</td>
                  <td className="border border-gray-700 px-4 py-2">{h.totalQuestions}</td>
                  <td className="border border-gray-700 px-4 py-2 text-gray-400">
                    {h.takenAt ? new Date(h.takenAt).toLocaleString() : "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

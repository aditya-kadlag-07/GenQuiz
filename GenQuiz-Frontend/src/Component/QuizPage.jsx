import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function QuizPage() {
  const { subject } = useParams();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showExplanation, setShowExplanation] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const count = 10;
  const difficulty = "MEDIUM";

  const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api";

  useEffect(() => {
    const fetchQuestions = async () => {
      setLoading(true);
      setError(null);

      const token = localStorage.getItem("jwtToken");
      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const endpoint =
          subject === "Programming" ? "/questions" :
          subject === "Aptitude" ? "/questions/aptitude" :
          subject === "Logic" ? "/questions/logic" :
          subject === "DSA" ? "/questions/dsa" :
          subject === "AWS" ? "/questions/aws" :
          subject === "DevOps" ? "/questions/devops" :
          subject === "Networking" ? "/questions/networking" :
          "/questions";

        const response = await axios.get(`${BASE_URL}${endpoint}`, {
          params: { count, difficulty, language: subject },
          headers: { Authorization: `Bearer ${token}` }
        });

        const data = response.data;

        if (!Array.isArray(data)) {
          setError("Unexpected response from backend.");
          setQuestions([]);
        } else {
          const normalized = data.map((q) => ({
            ...q,
            explanation: q.explanation?.trim() !== "" ? q.explanation : "No explanation provided by AI."
          }));

          setQuestions(normalized);
        }

      } catch (err) {
        console.error("❌ Error:", err);
        if (err.response?.status === 401) {
          localStorage.removeItem("jwtToken");
          localStorage.removeItem("userEmail");
          navigate("/login");
        } else {
          setError("Failed to fetch questions from backend.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, [subject, navigate]);

  const handleOptionClick = (qIndex, selectedOption) => {
    if (submitted || selectedAnswers[qIndex]) return;
    setSelectedAnswers((prev) => ({ ...prev, [qIndex]: { selected: selectedOption } }));
  };

  const saveScoreToBackend = async (finalScore) => {
    const token = localStorage.getItem("jwtToken");
    const email = localStorage.getItem("userEmail");
    if (!token || !email) {
      navigate("/login");
      return;
    }
    try {
      await axios.post(
        `${BASE_URL}/scores/save`,
        {
          userEmail: email,
          subject: subject || "Unknown",
          difficulty,
          totalQuestions: questions.length,
          score: finalScore
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
    } catch (err) {
      console.error("❌ Score save error:", err);
    }
  };

  const handleSubmitTest = () => {
    let scoreCount = 0;
    questions.forEach((q, index) => {
      const userSel = selectedAnswers[index]?.selected;
      if (userSel === q.answer) scoreCount++;
    });

    setScore(scoreCount);
    setSubmitted(true);
    saveScoreToBackend(scoreCount);
  };

  const toggleExplanation = (index) => {
    setShowExplanation((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  return (
  <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-gray-100 p-6">

    {/* SCORE POPUP */}
    {submitted && (
      <div className="fixed top-6 right-6 bg-gray-800/90 border border-yellow-600 shadow-2xl rounded-xl px-7 py-5 animate-[bounce_1s_ease]">
        <h2 className="text-2xl font-extrabold text-yellow-400 tracking-wide">
          🎉 Your Score: {score} / {questions.length}
        </h2>
      </div>
    )}

    <div className="max-w-4xl mx-auto bg-gray-900/70 backdrop-blur-xl p-8 rounded-2xl border border-gray-700 shadow-xl">

      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-black text-yellow-400 drop-shadow-md tracking-wide">
          {subject} Quiz
        </h1>

        <button
          onClick={() => navigate(-1)}
          className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg shadow-lg text-sm font-semibold"
        >
          ⬅ Back
        </button>
      </div>

      {/* Loading / Error */}
      {loading && (
        <p className="text-center text-yellow-400 text-lg animate-pulse">
          Generating {subject} questions…
        </p>
      )}

      {error && <p className="text-red-500 text-center">{error}</p>}

      {/* QUESTIONS */}
      {!loading && questions.length > 0 && (
        <>
          {questions.map((q, idx) => {
            const selected = selectedAnswers[idx];

            return (
              <div
                key={idx}
                className="bg-gray-800/70 p-6 rounded-2xl border border-gray-700 shadow-lg mb-8 transition-all hover:border-yellow-500/50"
              >
                {/* Question */}
                <p className="font-semibold text-lg text-gray-200 leading-relaxed">
                  <span className="text-yellow-400 font-extrabold mr-2">{idx + 1}.</span>
                  {q.question}
                </p>

                {/* OPTIONS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
                  {["A", "B", "C", "D"].map((key) => {
                    const isSelected = selected?.selected === key;
                    const isCorrect = q.answer === key;

                    let btnClass =
                      "px-4 py-3 rounded-xl text-left font-medium shadow-md transition-all duration-300";

                    if (submitted) {
                      btnClass +=
                        isCorrect
                          ? " bg-green-600 text-white scale-[1.03] shadow-green-800"
                          : isSelected
                          ? " bg-red-600 text-white scale-[1.03] shadow-red-800"
                          : " bg-gray-700/60 text-gray-300";
                    } else if (isSelected) {
                      btnClass += " bg-yellow-400 text-black";
                    } else {
                      btnClass += " bg-gray-700/80 hover:bg-gray-600";
                    }

                    return (
                      <button
                        key={key}
                        disabled={submitted || selected}
                        onClick={() => handleOptionClick(idx, key)}
                        className={btnClass}
                      >
                        <span className="font-bold mr-2">{key}.</span>
                        {q[`option${key}`]}
                      </button>
                    );
                  })}
                </div>

                {/* ANSWER + EXPLANATION */}
                {submitted && (
                  <>
                    <p className="mt-4 text-center text-lg font-semibold">
                      {selected?.selected === q.answer ? (
                        <span className="text-green-400">✅ Correct!</span>
                      ) : (
                        <span className="text-red-400">
                          ❌ Incorrect — <span className="font-bold">Correct Answer: {q.answer}</span>
                        </span>
                      )}
                    </p>

                    <button
                      className="text-yellow-400 underline mt-3 block mx-auto hover:text-yellow-300"
                      onClick={() => toggleExplanation(idx)}
                    >
                      {showExplanation[idx] ? "Hide Explanation" : "Show Explanation"}
                    </button>

                    {showExplanation[idx] && (
                      <div className="bg-gray-700/70 mt-3 p-4 rounded-xl border border-gray-600 shadow-inner animate-[fadeIn_0.4s_ease]">
                        <p className="text-gray-300 whitespace-pre-line leading-relaxed">
                          {q.explanation}
                        </p>
                      </div>
                    )}
                  </>
                )}
              </div>
            );
          })}

          {/* Submit Button */}
          {!submitted && (
            <button
              onClick={handleSubmitTest}
              className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-8 py-4 rounded-xl block mx-auto text-lg shadow-lg transition-all"
            >
              Submit Test
            </button>
          )}

          {/* Final Score Block */}
          {submitted && (
            <div className="text-center mt-10 p-6 bg-gray-800/80 rounded-xl border border-gray-700 shadow-xl">
              <h2 className="text-3xl font-extrabold text-green-400 tracking-wide">
                🎉 Final Score: {score} / {questions.length}
              </h2>
            </div>
          )}
        </>
      )}
    </div>
  </div>
);

}

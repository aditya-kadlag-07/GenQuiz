import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Brain, Cpu, Code, Network, Cloud, Database, Server } from "lucide-react";

export default function QuestionPaperGenerator() {
  const navigate = useNavigate();

  const subjects = [
    { name: "Programming", icon: <Code size={40} />, key: "Programming" },
    { name: "Aptitude",   icon: <Brain size={40} />,      key: "Aptitude" },
    { name: "Logic Building", icon: <Cpu size={40} />,    key: "Logic" },
    { name: "DSA",           icon: <Database size={40} />, key: "DSA" },
    { name: "AWS",           icon: <Cloud size={40} />,    key: "AWS" },
    { name: "DevOps",        icon: <Server size={40} />,   key: "DevOps" },
    { name: "Networking",    icon: <Network size={40} />,  key: "Networking" }
  ];

  const [settings, setSettings] = useState(
    subjects.reduce((acc, subj) => {
      acc[subj.key] = { count: 10, difficulty: "MEDIUM", language: subj.key };
      return acc;
    }, {})
  );

  const handleSettingChange = (subjectKey, field, value) => {
    setSettings(prev => ({
      ...prev,
      [subjectKey]: {
        ...prev[subjectKey],
        [field]: value
      }
    }));
  };

  const handleGenerate = (subject) => {
    const { count, difficulty, language } = settings[subject.key];
    // Create a unique refresh key each time
    const refreshKey = Date.now();
    navigate(`/quiz/${subject.key}`, {
      state: { count, difficulty, language, refreshKey }
    });
  };

  return (
    <div className="min-h-screen bg-black text-gray-100 p-6">
      <div className="max-w-7xl mx-auto bg-gray-900 border border-gray-800 rounded-2xl shadow-lg p-8">
        <h1 className="text-4xl font-bold text-center mb-10 text-[#C9A12F]">
          Multi-Category Question Generator
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjects.map((subject, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.03 }}
              className="bg-gray-800 border border-gray-700 rounded-xl p-6 shadow-md hover:border-[#C9A12F] transition flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="text-[#C9A12F]">{subject.icon}</div>
                <h2 className="text-xl font-semibold text-white">{subject.name}</h2>
              </div>

              {/* Inputs */}
              <div className="space-y-3 mb-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Language / Topic</label>
                  <select
                    value={settings[subject.key].language}
                    onChange={(e) =>
                      handleSettingChange(subject.key, "language", e.target.value)
                    }
                    className="w-full px-3 py-2 rounded bg-gray-700 border border-gray-600 text-gray-100"
                  >
                    {subject.key === "Programming" ? (
                      <>
                        <option value="Java">Java</option>
                        <option value="Python">Python</option>
                        <option value="C++">C++</option>
                        <option value="JavaScript">JavaScript</option>
                      </>
                    ) : (
                      <option value={subject.key}>{subject.key}</option>
                    )}
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-1">No. of Questions</label>
                  <input
                    type="number"
                    min={1}
                    value={settings[subject.key].count}
                    onChange={(e) =>
                      handleSettingChange(subject.key, "count", Number(e.target.value))
                    }
                    className="w-full px-3 py-2 rounded bg-gray-700 border border-gray-600 text-gray-100"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-1">Difficulty</label>
                  <select
                    value={settings[subject.key].difficulty}
                    onChange={(e) =>
                      handleSettingChange(subject.key, "difficulty", e.target.value)
                    }
                    className="w-full px-3 py-2 rounded bg-gray-700 border border-gray-600 text-gray-100"
                  >
                    <option value="EASY">EASY</option>
                    <option value="MEDIUM">MEDIUM</option>
                    <option value="HARD">HARD</option>
                  </select>
                </div>
              </div>

              {/* Button */}
              <button
                onClick={() => handleGenerate(subject)}
                className="w-full bg-[#C9A12F] hover:bg-[#B38F2C] text-black font-semibold py-2 rounded-lg transition"
              >
                Generate Questions
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}


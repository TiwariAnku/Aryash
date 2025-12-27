import React, { useState } from "react";
import { 
  QUESTIONS, 
  CAREER_OPPORTUNITIES, 
  STREAM_DESCRIPTION, 
  LEARNING_PATHS 
} from "../data/questions";

import { 
  FaBrain, FaPalette, FaBriefcase, FaMicrophoneAlt 
} from "react-icons/fa";

export default function QuizComponent() {
  const [showQuiz, setShowQuiz] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);

  // ===========================
  //   RESULT MAPPING
  // ===========================
  const STREAM_MAP = {
    Science: {
      icon: <FaBrain className="text-6xl text-blue-600" />,
      title: "Technology & Science",
    },
    Arts: {
      icon: <FaPalette className="text-6xl text-pink-500" />,
      title: "Creativity & Design",
    },
    Commerce: {
      icon: <FaBriefcase className="text-6xl text-green-600" />,
      title: "Business & Entrepreneurship",
    },
    Vocational: {
      icon: <FaMicrophoneAlt className="text-6xl text-yellow-500" />,
      title: "Communication & Practical Skills",
    }
  };

  // ===========================
  //   SIMPLE RESULT ENGINE
  // ===========================
  const calculateResult = () => {
    let score = { Science: 0, Arts: 0, Commerce: 0, Vocational: 0 };

    answers.forEach(a => {
      if (a === "Maths / Science" || a === "Solving puzzles") score.Science++;
      if (a === "Art / Drawing" || a === "Drawing or crafting") score.Arts++;
      if (a === "Talking/helping friends") score.Commerce++;
      if (a === "Fixing or building things") score.Vocational++;
    });

    const best = Object.keys(score).reduce((a, b) => score[a] > score[b] ? a : b);

    setResult(best);
  };

  // ===========================
  //   OPTION SELECT HANDLER
  // ===========================
  const handleSelect = (opt) => {
    const updated = [...answers, opt];

    if (step + 1 < QUESTIONS.length) {
      setAnswers(updated);
      setStep(step + 1);
    } else {
      setAnswers(updated);
      calculateResult();
    }
  };

  // ===========================
  //      UI START
  // ===========================
  return (
    <div className="w-full">

      {/* START BUTTON */}
      {!showQuiz && !result && (
        <div className="text-center">
          <button
            onClick={() => setShowQuiz(true)}
            className="bg-blue-600 text-white px-10 py-4 rounded-xl shadow-lg text-lg font-semibold
                       hover:bg-blue-700 hover:scale-105 transition-all duration-300"
          >
            🚀 Start Career Quiz
          </button>
        </div>
      )}

      {/* QUESTIONS */}
      {showQuiz && !result && (
        <div className="mt-10 bg-white rounded-3xl shadow-xl p-10">
          <h2 className="text-3xl font-bold text-blue-900 mb-4">
            Question {step + 1} of {QUESTIONS.length}
          </h2>

          <p className="text-gray-800 text-xl mb-6">{QUESTIONS[step].q}</p>

          <div className="space-y-4">
            {QUESTIONS[step].opts.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleSelect(opt)}
                className="w-full bg-blue-50 border border-blue-200 hover:bg-blue-100 
                           text-blue-900 py-4 px-6 rounded-xl shadow transition font-medium"
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ===========================
          RESULT SECTION
      ============================ */}
      {result && (
        <div className="mt-10 bg-white rounded-3xl shadow-2xl p-10 text-center">

          {/* ICON */}
          <div className="flex justify-center mb-4">
            {STREAM_MAP[result].icon}
          </div>

          {/* TITLE */}
          <h2 className="text-3xl font-extrabold text-blue-900">
            {STREAM_MAP[result].title}
          </h2>

          {/* DESCRIPTION */}
          <p className="text-gray-700 mt-4 leading-relaxed">
            {STREAM_DESCRIPTION[result]}
          </p>

          {/* OPPORTUNITIES */}
          <h3 className="text-2xl font-bold text-blue-800 mt-8">
            Future Career Opportunities
          </h3>

          <ul className="mt-4 text-gray-700 space-y-2">
            {CAREER_OPPORTUNITIES[result].map((c, i) => (
              <li key={i}>• {c}</li>
            ))}
          </ul>

          {/* LEARNING PATH */}
          <h3 className="text-2xl font-bold text-blue-800 mt-8">
            Your Learning Path
          </h3>

          <ul className="mt-4 text-gray-700 space-y-2">
            {LEARNING_PATHS[result].map((l, i) => (
              <li key={i}>• {l}</li>
            ))}
          </ul>

          {/* RETAKE BUTTON */}
          <button
            onClick={() => {
              setShowQuiz(false);
              setResult(null);
              setAnswers([]);
              setStep(0);
            }}
            className="mt-10 bg-pink-600 text-white px-8 py-3 rounded-xl shadow-lg hover:bg-pink-700"
          >
            🔄 Retake Quiz
          </button>
        </div>
      )}
    </div>
  );
}

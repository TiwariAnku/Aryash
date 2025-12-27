import React, { useState } from "react";
import { QUESTIONS } from "../data/ques";

export default function Assessment() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState("");

  const totalQuestions = QUESTIONS.length;
  const current = QUESTIONS[step];

  const handleSelect = (score) => {
    setAnswers({ ...answers, [current.id]: score });
  };

  const calculateResult = () => {
    const total = Object.values(answers).reduce((a, b) => a + b, 0);

    if (total >= 95) {
      setResult("You are best suited for Science & Tech (Engineering, AI, Robotics, Research).");
    } else if (total >= 75) {
      setResult("You fit well in Medical & Healthcare careers (MBBS, Nursing, Biotechnology).");
    } else if (total >= 55) {
      setResult("You match Commerce-based fields (Finance, Marketing, Management).");
    } else {
      setResult("You align with Arts & Humanities (Psychology, Journalism, Law, Designing).");
    }
  };

  const nextQuestion = () => {
    if (step + 1 < totalQuestions) {
      setStep(step + 1);
    } else {
      calculateResult();
    }
  };

  const prevQuestion = () => {
    if (step > 0) setStep(step - 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#eaf6ff] to-[#d9ecff] py-10 px-4">
      <div className="max-w-2xl mx-auto bg-white shadow-xl rounded-2xl p-8">

        {/* Title */}
        <h2 className="text-3xl font-extrabold mb-2 text-[#1e293b]">
          Career Assessment Test
        </h2>
        <p className="text-slate-600 mb-6">
          Answer honestly to receive personalized career direction.
        </p>

        {/* QUESTION OR RESULT */}
        {!result ? (
          <>
            {/* Question Number */}
            <div className="text-sm text-slate-500 mb-3">
              Question {step + 1} / {totalQuestions}
            </div>

            {/* Question */}
            <h3 className="text-xl font-semibold mb-4">{current.text}</h3>

            {/* Options */}
            <div className="space-y-3">
              {current.options.map((opt, idx) => (
                <label key={idx} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name={`q${current.id}`}
                    className="w-4 h-4"
                    onChange={() => handleSelect(opt.score)}
                    checked={answers[current.id] === opt.score}
                  />
                  <span className="text-slate-700">{opt.label}</span>
                </label>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex justify-between mt-8">
              <button
                onClick={prevQuestion}
                disabled={step === 0}
                className="px-5 py-2 rounded-lg bg-[#1e293b] text-white shadow hover:opacity-90"
              >
                Previous
              </button>

              <button
                onClick={nextQuestion}
                className="px-5 py-2 rounded-lg bg-[#1e293b] text-white shadow hover:opacity-90"
              >
                {step + 1 === totalQuestions ? "Submit" : "Next"}
              </button>
            </div>
          </>
        ) : (
          // FINAL RESULT
          <div className="p-6 bg-[#e6f3f6] rounded-xl">
            <h3 className="p-6 bg-[#1e293b] text-white rounded-xl
">Your Career Direction</h3>
            <p className="text-slate-700">{result}</p>

            <button
              onClick={() => window.location.reload()}
              className="mt-6 px-6 py-3 bg-[#1e293b] text-white rounded-lg shadow hover:opacity-90"
            >
              Restart Test
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

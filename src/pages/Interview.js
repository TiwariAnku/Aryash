import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

// ✅ CORRECT IMPORTS
import aptitude from "../data/AIML/Rounds";      // or aptitude.js (see note below)
import technical from "../data/AIML/Tech-AIML";
import hr from "../data/AIML/hr";
import managerial from "../data/AIML/managerial";

// ✅ MAP ROUND → DATASET
const dataMap = {
  aptitude,
  technical,
  hr,
  managerial,
};

export default function Interview() {
  const { round } = useParams();

  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  useEffect(() => {
    if (!dataMap[round]) return;

    const shuffled = [...dataMap[round]].sort(
      () => 0.5 - Math.random()
    );

    setQuestions(shuffled.slice(0, 5));
    setCurrent(0);
    setShowAnswer(false);
  }, [round]);

  if (!questions.length) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        No questions found for this round.
      </div>
    );
  }

  const q = questions[current];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-indigo-100 flex items-center justify-center">
      <div className="bg-white max-w-3xl w-full p-8 rounded-2xl shadow-xl">

        <p className="text-sm text-gray-500 mb-2">
          Question {current + 1} of {questions.length}
        </p>

        <h2 className="text-xl font-semibold text-gray-900">
          {q.question}
        </h2>

        {showAnswer && (
          <p className="mt-4 text-green-700">
            <strong>Answer:</strong> {q.answer}
          </p>
        )}

        <div className="flex gap-4 mt-6">
          {!showAnswer && (
            <button
              onClick={() => setShowAnswer(true)}
              className="flex-1 bg-gray-900 text-white py-2 rounded-lg"
            >
              Show Answer
            </button>
          )}

          {showAnswer && current < questions.length - 1 && (
            <button
              onClick={() => {
                setShowAnswer(false);
                setCurrent((c) => c + 1);
              }}
              className="flex-1 bg-indigo-600 text-white py-2 rounded-lg"
            >
              Next
            </button>
          )}

          {showAnswer && current === questions.length - 1 && (
            <button
              onClick={() => window.location.href = "/"}
              className="flex-1 bg-green-600 text-white py-2 rounded-lg"
            >
              Finish
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

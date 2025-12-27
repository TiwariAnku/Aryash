import { useState } from "react";

//import aptitude from "../data/AIML/aptitude";
import technical from "../data/AIML/Tech-AIML";
import hr from "../data/AIML/hr";
import managerial from "../data/AIML/managerial";

const dataMap = {
  
  technical,
  hr,
  managerial,
};

export default function Prepare() {
  const [round, setRound] = useState("technical");

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-3xl font-bold text-indigo-700 text-center">
          Prepare Mode – AIML
        </h1>

        {/* ROUND SELECTOR */}
        <div className="flex gap-4 justify-center mt-6">
          {Object.keys(dataMap).map((r) => (
            <button
              key={r}
              onClick={() => setRound(r)}
              className={`px-4 py-2 rounded-lg font-medium ${
                round === r
                  ? "bg-indigo-600 text-white"
                  : "bg-white text-gray-700"
              }`}
            >
              {r.toUpperCase()}
            </button>
          ))}
        </div>

        {/* QUESTIONS LIST */}
        <div className="mt-8 space-y-4">
          {dataMap[round].map((q, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow"
            >
              <p className="font-semibold text-gray-900">
                Q{index + 1}. {q.question}
              </p>
              <p className="mt-2 text-green-700">
                <strong>Answer:</strong> {q.answer}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

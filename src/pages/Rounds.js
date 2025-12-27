import { useNavigate } from "react-router-dom";
import Card from "../components/Card";

export default function Rounds() {
  const navigate = useNavigate();

  const selectRound = (round) => {
    navigate(`/interview/${round}`);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="max-w-4xl w-full p-8">
        <h1 className="text-3xl font-bold text-center text-indigo-700">
          Select Interview Round
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
          {["aptitude", "technical", "hr", "managerial"].map((r) => (
            <Card
              key={r}
              title={r.toUpperCase()}
              onClick={() => selectRound(r)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

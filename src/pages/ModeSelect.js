import { useNavigate } from "react-router-dom";
import Card from "../components/Card";

export default function ModeSelect() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-blue-100 flex items-center justify-center">
      <div className="max-w-4xl w-full p-8">
        <h1 className="text-3xl font-bold text-center text-indigo-700">
          Choose Your Mode
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
          <Card
            title="Prepare Mode"
            subtitle="Learn & revise questions"
            onClick={() => navigate("/prepare")}
          />

          <Card
            title="Interview Mode"
            subtitle="Real interview experience"
            onClick={() => navigate("/rounds")}
          />
        </div>
      </div>
    </div>
  );
}

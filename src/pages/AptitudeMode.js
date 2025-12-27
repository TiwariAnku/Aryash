import { useNavigate } from "react-router-dom";
import Card from "../components/Card";

export default function AptitudeMode() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-blue-100 flex items-center justify-center">
      <div className="max-w-4xl w-full p-8">
        <h1 className="text-3xl font-bold text-center text-indigo-700">
          Aptitude Preparation
        </h1>
        <p className="text-center text-gray-600 mt-2">
          Choose how you want to prepare
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
          <Card
            title="Prepare Mode"
            subtitle="Learn with explanations"
            onClick={() => navigate("/aptitude/prepare")}
          />

          <div className="opacity-50 cursor-not-allowed">
            <Card
              title="Test Mode"
              subtitle="Coming soon"
              onClick={() => {}}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

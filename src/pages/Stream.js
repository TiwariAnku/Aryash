import { useNavigate } from "react-router-dom";
import Card from "../components/Card";

export default function Stream() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-blue-100 flex items-center justify-center">
      <div className="max-w-3xl w-full p-8">
        <h1 className="text-3xl font-bold text-center text-indigo-700">
          Choose Stream
        </h1>

        <div className="mt-10">
          <Card
            title="AI & Machine Learning"
            subtitle="Aptitude Preparation"
            onClick={() => navigate("/aptitude")}
          />
        </div>
      </div>
    </div>
  );
}

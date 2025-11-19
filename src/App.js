import React from "react";

// MAIN PAGE
import CareerGenAIPage from "./pages/CareerGenAIPage";
// GLOBAL CSS (index.css auto-applies Tailwind + custom styles)
import "./index.css";

export default function App() {
  return (
    <div className="min-h-screen">
      <CareerGenAIPage />
    </div>
  );
}

import { useState } from "react";
import AptitudeModal from "../components/AptitudeModal";
import aptitudeTopics from "../data/aptitudeTopics";

export default function AptitudePrepare() {
  const [openModal, setOpenModal] = useState(false);
  const [activeSection, setActiveSection] = useState("formula");

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-3xl font-bold text-indigo-700 text-center">
          Aptitude Preparation
        </h1>

        {/* PARTNERSHIP CARD */}
        <div
          onClick={() => setOpenModal(true)}
          className="mt-8 bg-white p-6 rounded-xl shadow cursor-pointer hover:shadow-lg transition"
        >
          <h2 className="text-lg font-semibold text-gray-900">
            Partnership
          </h2>
          <p className="text-gray-600 text-sm">
            Formulas, concepts & data sufficiency
          </p>
        </div>

        {/* MODAL */}
        <AptitudeModal
          open={openModal}
          onClose={() => setOpenModal(false)}
          topic={aptitudeTopics.partnership}
          activeSection={activeSection}
          setActiveSection={setActiveSection}
        />
      </div>
    </div>
  );
}

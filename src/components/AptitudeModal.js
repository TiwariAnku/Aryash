export default function AptitudeModal({
  open,
  onClose,
  topic,
  activeSection,
  setActiveSection,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex items-center justify-center">
      <div className="bg-white w-full max-w-4xl rounded-xl shadow-lg p-6 relative">

        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-gray-500 hover:text-black"
        >
          ✕
        </button>

        <h2 className="text-xl font-bold text-indigo-700 mb-4">
          Exercise : {topic.title}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* LEFT CHECKBOX LIST */}
          <div className="space-y-3">
            {topic.sections.map((sec) => (
              <label
                key={sec.id}
                className="flex items-center gap-2 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={activeSection === sec.id}
                  onChange={() => setActiveSection(sec.id)}
                  className="accent-green-600"
                />
                <span
                  className={`text-sm ${
                    activeSection === sec.id
                      ? "text-green-600 font-semibold"
                      : "text-gray-700"
                  }`}
                >
                  {sec.label}
                </span>
              </label>
            ))}
          </div>

          {/* RIGHT CONTENT */}
          <div className="md:col-span-2 bg-gray-50 rounded-lg p-4 whitespace-pre-line text-sm text-gray-800 leading-relaxed">
            {
              topic.sections.find((s) => s.id === activeSection)
                ?.content
            }
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PremiumPopup({ onClose, onUpgrade }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-xl max-w-sm w-full text-center">
        <h2 className="text-xl font-bold mb-3">Premium Required</h2>
        <p className="text-gray-600 mb-4">
          Upgrade to Premium to unlock full roadmaps & PDF downloads.
        </p>

        <button
          onClick={onUpgrade}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg mr-2"
        >
          Upgrade Now
        </button>

        <button
          onClick={onClose}
          className="bg-gray-300 px-4 py-2 rounded-lg"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

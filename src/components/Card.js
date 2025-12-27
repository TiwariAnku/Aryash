export default function Card({ title, subtitle, onClick }) {
  return (
    <div
      onClick={onClick}
      className="cursor-pointer bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition text-center"
    >
      <h2 className="text-xl font-semibold text-indigo-700">
        {title}
      </h2>
      <p className="text-gray-500 mt-2">{subtitle}</p>
    </div>
  );
}

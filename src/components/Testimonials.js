import React from "react";

export default function Testimonials() {
  const reviews = [
    {
      name: "John Doe",
      text: "This platform helped me reach clarity quickly. Highly recommend!",
    },
    {
      name: "Jane Smith",
      text: "Great experience! The mentors are highly professional and very helpful.",
    },
  ];

  return (
    <div className="my-20">
      <h2 className="text-3xl font-bold text-blue-900 text-center mb-10">
        What Students & Parents Say
      </h2>

      <div className="grid md:grid-cols-2 gap-8 px-4 md:px-20">
        {reviews.map((review, index) => (
          <div
            key={index}
            className="bg-white shadow-lg rounded-2xl p-8 border border-gray-100 hover:shadow-xl transition"
          >
            <p className="text-gray-700 mb-6 leading-relaxed italic">
              “{review.text}”
            </p>

            <p className="text-blue-800 font-semibold">— {review.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

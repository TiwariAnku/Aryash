import React from "react";

export default function PricingPlans() {
  const plans = [
    {
      title: "Free",
      price: "0",
      features: ["12-question assessment", "Basic suggestions"],
      button: "Choose Free",
    },
    {
      title: "Premium",
      price: "999",
      features: ["Detailed PDF", "30-min counselling"],
      button: "Choose Premium",
    },
    {
      title: "Pro",
      price: "2499",
      features: ["3 counselling sessions", "Personal roadmap"],
      button: "Choose Pro",
    },
  ];

  return (
    <div className="text-center mb-16">
      <h2 className="text-3xl font-bold text-blue-900 mb-6">Plans & Pricing</h2>

      <div className="grid md:grid-cols-3 gap-8">
        {plans.map((plan, index) => (
          <div
            key={index}
            className="bg-white shadow-xl rounded-3xl p-10 hover:shadow-2xl transition"
          >
            <h3 className="text-center text-xl font-bold text-blue-900 mb-4">
              {plan.title}
            </h3>

            <p className="text-center text-4xl font-extrabold text-blue-500 mb-6">
              ₹{plan.price}
            </p>

            <ul className="text-gray-600 space-y-2 mb-6">
              {plan.features.map((feature, i) => (
                <li key={i}>• {feature}</li>
              ))}
            </ul>

            <button
              className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition"
            >
              {plan.button}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

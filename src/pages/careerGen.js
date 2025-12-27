import React, { useState } from "react";
import serviceImg from "../assets/service.jpg";

/* =======================================
   QUESTIONS DATA (must come before use)
======================================= */
export const QUESTIONS = [
  {
    id: 1,
    text: "Do you enjoy solving logical and technical problems?",
    options: [
      { label: "Strongly Agree", score: 10 },
      { label: "Agree", score: 8 },
      { label: "Neutral", score: 6 },
      { label: "Disagree", score: 4 },
      { label: "Strongly Disagree", score: 2 }
    ],
  },
  {
    id: 2,
    text: "Are you comfortable working with numbers or data?",
    options: [
      { label: "Very Comfortable", score: 10 },
      { label: "Comfortable", score: 8 },
      { label: "Neutral", score: 6 },
      { label: "A Little Comfortable", score: 4 },
      { label: "Not Comfortable", score: 2 }
    ],
  },
  {
    id: 3,
    text: "Do you enjoy learning about the human body or medicine?",
    options: [
      { label: "Strongly Yes", score: 10 },
      { label: "Yes", score: 8 },
      { label: "Maybe", score: 6 },
      { label: "Not Really", score: 4 },
      { label: "No", score: 2 }
    ],
  },
  {
    id: 4,
    text: "Do you like creative activities such as design, writing, or art?",
    options: [
      { label: "Very Much", score: 10 },
      { label: "Somewhat", score: 8 },
      { label: "Neutral", score: 6 },
      { label: "Not Much", score: 4 },
      { label: "Not At All", score: 2 }
    ],
  },
  {
    id: 5,
    text: "Do you enjoy business-related tasks like planning, selling, or managing?",
    options: [
      { label: "Strongly Yes", score: 10 },
      { label: "Yes", score: 8 },
      { label: "Neutral", score: 6 },
      { label: "Not Really", score: 4 },
      { label: "No", score: 2 }
    ],
  },
  {
    id: 6,
    text: "Do you like working with technology such as computers or machines?",
    options: [
      { label: "Strongly Yes", score: 10 },
      { label: "Yes", score: 8 },
      { label: "Neutral", score: 6 },
      { label: "Not Really", score: 4 },
      { label: "No", score: 2 }
    ],
  },
  {
    id: 7,
    text: "Do you enjoy helping people solve emotional or social problems?",
    options: [
      { label: "Strongly Yes", score: 10 },
      { label: "Yes", score: 8 },
      { label: "Neutral", score: 6 },
      { label: "Not Really", score: 4 },
      { label: "No", score: 2 }
    ],
  },
  {
    id: 8,
    text: "Do you prefer practical hands-on work rather than theory?",
    options: [
      { label: "Strongly Yes", score: 10 },
      { label: "Yes", score: 8 },
      { label: "Neutral", score: 6 },
      { label: "Not Really", score: 4 },
      { label: "No", score: 2 }
    ],
  },
  {
    id: 9,
    text: "Do you like leadership roles or managing people?",
    options: [
      { label: "Strong Leader", score: 10 },
      { label: "Good Leader", score: 8 },
      { label: "Sometimes", score: 6 },
      { label: "Rarely", score: 4 },
      { label: "Never", score: 2 }
    ],
  },
  {
    id: 10,
    text: "Are you interested in understanding how the world works (science, physics, biology)?",
    options: [
      { label: "Very Interested", score: 10 },
      { label: "Interested", score: 8 },
      { label: "Neutral", score: 6 },
      { label: "Not Much", score: 4 },
      { label: "Not At All", score: 2 }
    ],
  },
  {
    id: 11,
    text: "Do you enjoy analyzing trends such as stock market, marketing, or business growth?",
    options: [
      { label: "Love It", score: 10 },
      { label: "Yes", score: 8 },
      { label: "Neutral", score: 6 },
      { label: "Not Really", score: 4 },
      { label: "No", score: 2 }
    ],
  },
  {
    id: 12,
    text: "Do you like expressing yourself through art, acting, writing, or music?",
    options: [
      { label: "Very Much", score: 10 },
      { label: "Somewhat", score: 8 },
      { label: "Neutral", score: 6 },
      { label: "Not Much", score: 4 },
      { label: "Not At All", score: 2 }
    ],
  },
];

/* =======================================
   ASSESSMENT COMPONENT
======================================= */
function Assessment() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState("");

  const totalQuestions = QUESTIONS.length;
  const current = QUESTIONS[step];

  const handleSelect = (score) => {
    setAnswers({ ...answers, [current.id]: score });
  };

  const calculateResult = () => {
    const total = Object.values(answers).reduce((a, b) => a + b, 0);

    if (total >= 95) {
      setResult("You are best suited for Science & Tech (Engineering, AI, Robotics, Research).");
    } else if (total >= 75) {
      setResult("You fit well in Medical & Healthcare careers (MBBS, Nursing, Biotechnology).");
    } else if (total >= 55) {
      setResult("You match Commerce-based fields (Finance, Marketing, Management).");
    } else {
      setResult("You align with Arts & Humanities (Psychology, Journalism, Law, Designing).");
    }
  };

  const nextQuestion = () => {
    if (step + 1 < totalQuestions) setStep(step + 1);
    else calculateResult();
  };

  const prevQuestion = () => step > 0 && setStep(step - 1);

  return (
    <div className="bg-white shadow-xl rounded-2xl p-8">
      <h2 className="text-3xl font-extrabold mb-2 text-[#1e293b]">
        Career Assessment Test
      </h2>
      <p className="text-slate-600 mb-6">
        Answer honestly to receive personalized career direction.
      </p>

      {!result ? (
        <>
          <div className="text-sm text-slate-500 mb-3">
            Question {step + 1} / {totalQuestions}
          </div>

          <h3 className="text-xl font-semibold mb-4">{current.text}</h3>

          <div className="space-y-3">
            {current.options.map((opt, idx) => (
              <label key={idx} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name={`q${current.id}`}
                  className="w-4 h-4"
                  onChange={() => handleSelect(opt.score)}
                  checked={answers[current.id] === opt.score}
                />
                <span className="text-slate-700">{opt.label}</span>
              </label>
            ))}
          </div>

          <div className="flex justify-between mt-8">
            <button
              onClick={prevQuestion}
              disabled={step === 0}
              className="px-5 py-2 rounded-lg bg-[#1e293b] text-white shadow hover:opacity-90"
            >
              Previous
            </button>

            <button
              onClick={nextQuestion}
              className="px-5 py-2 rounded-lg bg-[#1e293b] text-white shadow hover:opacity-90"
            >
              {step + 1 === totalQuestions ? "Submit" : "Next"}
            </button>
          </div>
        </>
      ) : (
        <div className="p-6 bg-[#e6f3f6] rounded-xl">
          <h3 className="p-6 bg-[#1e293b] text-white rounded-xl">
            Your Career Direction
          </h3>
          <p className="text-slate-700">{result}</p>

          <button
            onClick={() => window.location.reload()}
            className="mt-6 px-6 py-3 bg-[#1e293b] text-white rounded-lg shadow hover:opacity-90"
          >
            Restart Test
          </button>
        </div>
      )}
    </div>
  );
}

/* =======================================
   MAIN PAGE COMPONENT
======================================= */
export default function CareerGen() {
  const careersData = [
    {
      stream: "Science (PCM / PCB)",
      bullets: [
        "Engineering (AI, ML, Robotics, IT, Civil, Mechanical)",
        "Medical & Paramedical (MBBS, BDS, Nursing, BPT)",
        "Biotechnology / Microbiology",
        "Data Science & Artificial Intelligence",
        "Architecture",
        "Aviation & Aeronautical Science",
        "Pharmacy",
        "B.Sc (Pure Sciences)"
      ],
      desc: "Best for students interested in technology, engineering, medicine, research & innovation."
    },
    {
      stream: "Commerce",
      bullets: [
        "CA / CS / CMA",
        "B.Com / BBA",
        "Finance & Accounting",
        "Digital Business & Marketing",
        "Banking & Insurance",
        "Economics & Statistics",
        "HR & Business Management",
        "Entrepreneurship"
      ],
      desc: "Perfect for students who want to build careers in finance, business & management."
    },
    {
      stream: "Arts / Humanities",
      bullets: [
        "Psychology",
        "Law (BA LLB)",
        "Journalism & Media",
        "Designing (UI/UX, Graphic, Fashion)",
        "Civil Services (UPSC / State Services)",
        "Hotel Management",
        "Social Work",
        "Literature & Sociology"
      ],
      desc: "Ideal for creative, social and analytical students with diverse career options."
    }
  ];

  const trendingCareers = [
    "Data Science & AI",
    "Cybersecurity",
    "Cloud Computing",
    "Digital Marketing",
    "UI/UX Design",
    "Product Management",
    "Animation & VFX",
    "Game Development",
    "Financial Analysis",
    "Medical Lab Science"
  ];

  return (
    <div className="bg-gradient-to-b from-[#c8e3ea] to-[#e6f3f6] min-h-screen text-slate-800 antialiased">

      {/* NAVBAR */}
      <header className="w-full bg-[#f8fcfd]/90 backdrop-blur-md shadow sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#2a3b47] rounded-lg flex items-center justify-center text-white font-bold">CG</div>
            <h1 className="text-2xl md:text-3xl font-extrabold">CareerGen</h1>
          </div>

          <nav className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#home" className="hover:text-slate-600 transition">Home</a>
            <a href="#assessment" className="hover:text-slate-600 transition">Assessment</a>
            <a href="#careers" className="hover:text-slate-600 transition">Careers</a>
            <a href="#trending" className="hover:text-slate-600 transition">Trending</a>
            <a href="#contact" className="hover:text-slate-600 transition">Contact</a>
          </nav>

          <button className="bg-[#2a3b47] text-white px-4 py-2 rounded-lg shadow">Book Session</button>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="max-w-6xl mx-auto px-6 py-10">

        {/* HERO */}
        <section id="home" className="grid md:grid-cols-2 gap-8 items-center bg-[#f8fcfd] rounded-3xl p-8 md:p-12 shadow-2xl">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
              Discover the Perfect Career Path After Class 11th & 12th
            </h2>
            <p className="mt-4 text-slate-600 text-lg">
              Make confident decisions with expert career guidance, personalised roadmaps, aptitude-based suggestions and future-ready career options tailored for you.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row gap-4">
              <a href="#assessment" className="bg-[#2a3b47] text-white px-6 py-3 rounded-xl shadow hover:opacity-95 text-center">
                Start Free Career Assessment
              </a>
              <a href="#careers" className="self-start sm:self-center text-sm text-slate-700 underline">
                Explore Career Paths →
              </a>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-white rounded-xl shadow">
                <h4 className="font-semibold">Entrance Exams</h4>
                <p className="text-sm text-slate-600">JEE, NEET, CUET, CLAT, NIFT — strategy & timelines.</p>
              </div>
              <div className="p-4 bg-white rounded-xl shadow">
                <h4 className="font-semibold">Skill Roadmaps</h4>
                <p className="text-sm text-slate-600">Step-by-step practical skill building for 2025 careers.</p>
              </div>
            </div>

            <div className="mt-6 text-sm text-slate-500">
              Trusted by students, parents and schools — professional counselling with up-to-date market insights.
            </div>
          </div>

          <img src={serviceImg} alt="career-hero" className="w-full max-w-md rounded-2xl shadow-xl" />
        </section>

        {/* WHAT TO DO AFTER 11-12 */}
        <section id="careers" className="mt-12">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold">What to do after 11th–12th?</h3>
              <p className="text-slate-600 mt-1">
                Select your stream and explore carefully curated options, career roadmaps and entry paths.
              </p>
            </div>
            <a href="#" className="text-sm text-slate-700 underline">Book a counsellor →</a>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-6">
            {careersData.map((c, i) => (
              <article key={i} className="bg-[#f8fcfd] p-6 rounded-2xl shadow hover:translate-y-[-4px] transition">
                <h4 className="text-xl font-semibold mb-2">{c.stream}</h4>
                <p className="text-sm text-slate-600 mb-3">{c.desc}</p>
                <ul className="list-disc list-inside text-slate-700 text-sm space-y-1">
                  {c.bullets.map((b, idx) => <li key={idx}>{b}</li>)}
                </ul>
                <button className="mt-4 text-[#2a3b47] font-medium">Explore {c.stream.split(' ')[0]} →</button>
              </article>
            ))}
          </div>
        </section>

        {/* TRENDING */}
        <section id="trending" className="mt-12">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold">Trending Careers in 2025 & Beyond</h3>
            <a href="#" className="text-sm text-slate-700 underline">See full list →</a>
          </div>

          <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {trendingCareers.slice(0, 10).map((t, i) => (
              <div key={i} className="bg-white p-3 rounded-lg shadow text-sm text-center">{t}</div>
            ))}
          </div>
        </section>

        {/* ASSESSMENT SECTION */}
        <section id="assessment" className="mt-16">
          <Assessment />
        </section>

        {/* FOOTER */}
        <footer id="contact" className="mt-12 py-8 text-center text-sm text-slate-600">
          © 2025 CareerGen • Your future deserves the right guidance — let's build it together.
        </footer>

      </main>
    </div>
  );
}

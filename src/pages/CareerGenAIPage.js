import React from "react";

/* ======================================================
        ✅ QUIZ DATA (INLINE)
====================================================== */
const QUESTIONS = [
  {
    id: 1,
    q: "Which school subject do you enjoy the most?",
    opts: ["Maths / Science", "Art / Drawing", "Social Science", "Languages"],
  },
  {
    id: 2,
    q: "What kind of activities do you enjoy in your free time?",
    opts: [
      "Solving puzzles",
      "Drawing or crafting",
      "Talking/helping friends",
      "Watching tech or DIY videos",
    ],
  },
  {
    id: 3,
    q: "How do you learn something new?",
    opts: [
      "By doing hands-on",
      "By watching videos",
      "By reading",
      "By observing others",
    ],
  },
  {
    id: 4,
    q: "What type of work do you enjoy more?",
    opts: [
      "Logical thinking",
      "Creative thinking",
      "Talking/explaining",
      "Fixing or building things",
    ],
  },
  {
    id: 5,
    q: "Do you like working with computers or gadgets?",
    opts: ["Yes, very much", "Sometimes", "Not much", "Not at all"],
  },
  {
    id: 6,
    q: "Do you enjoy public speaking or group discussions?",
    opts: ["Yes, confidently", "Sometimes", "Only with friends", "No, I am shy"],
  },
  {
    id: 7,
    q: "Which describes you the best?",
    opts: ["Logical", "Creative", "Social", "Curious"],
  },
  {
    id: 8,
    q: "Would you enjoy a job that involves travel?",
    opts: ["Yes!", "Maybe", "Sometimes", "No"],
  },
  {
    id: 9,
    q: "Do you like creating things (videos, art, crafts, apps)?",
    opts: ["Yes, I love creating", "Sometimes", "Rarely", "No"],
  },
  {
    id: 10,
    q: "How do you handle a difficult problem?",
    opts: [
      "Break it down logically",
      "Think creatively for ideas",
      "Ask others for opinions",
      "Try until it works",
    ],
  },
  {
    id: 11,
    q: "Do you enjoy helping people with their problems?",
    opts: ["Yes", "Sometimes", "Rarely", "No"],
  },
  {
    id: 12,
    q: "What type of career sounds exciting to you?",
    opts: [
      "Science / Engineering / Technology",
      "Arts / Design / Creativity",
      "Business / Law / Management",
      "Practical skills (repair/build)",
    ],
  },
];

/* ======================================================
        ✅ STREAM OPPORTUNITIES
====================================================== */
const CAREER_OPPORTUNITIES = {
  Science: [
    "Engineer",
    "Doctor",
    "Scientist",
    "AI / ML Engineer",
    "Pilot",
    "Architect",
    "Pharmacist",
    "Software Developer",
  ],

  Commerce: [
    "Business Analyst",
    "Chartered Accountant",
    "Entrepreneur",
    "Banker",
    "Stock Market Analyst",
    "Digital Marketer",
    "Economist",
  ],

  Arts: [
    "Graphic Designer",
    "Psychologist",
    "Lawyer",
    "Journalist",
    "Teacher",
    "Fashion Designer",
    "Content Creator",
  ],

  Vocational: [
    "Electrician",
    "Technician",
    "Drone Operator",
    "Videographer",
    "Chef",
    "Automobile Mechanic",
    "Fitness Trainer",
  ],
};

/* ======================================================
        ✅ STREAM DESCRIPTIONS
====================================================== */
const STREAM_DESCRIPTION = {
  Science:
    "You enjoy logical thinking, problem-solving, and understanding how things work. You are curious about technology, research, innovation, or real-world systems.",

  Commerce:
    "You analyse people, money, systems, and business operations. You excel at planning, communication, and structured tasks.",

  Arts:
    "You are creative, expressive, and imaginative. You enjoy communication, storytelling, design, and people-centric work.",

  Vocational:
    "You learn best by doing, experimenting, and building. You enjoy practical, hands-on work and solving real-world challenges.",
};

/* ======================================================
        ✅ LEARNING PATHS
====================================================== */
const LEARNING_PATHS = {
  Science: [
    "Learn basic coding (Python / Scratch)",
    "Explore robotics or electronics",
    "Try science fair projects",
    "Watch STEM educational channels",
  ],

  Commerce: [
    "Start basic finance learning",
    "Learn MS Excel / Sheets",
    "Explore entrepreneurship",
    "Watch business documentaries",
  ],

  Arts: [
    "Practice drawing/writing daily",
    "Learn design, editing, or animation",
    "Join creative workshops",
    "Follow artists & creators",
  ],

  Vocational: [
    "Try DIY repair projects",
    "Practice photography/video editing",
    "Learn at maker labs",
    "Join skill-building workshops",
  ],
};

/* ======================================================
        ✅ QUIZ COMPONENT
====================================================== */
function QuizComponent() {
  const [step, setStep] = React.useState(0);
  const [answers, setAnswers] = React.useState([]);
  const [result, setResult] = React.useState(null);

  const STREAM_MAP = {
    Science: "🧠 Technology & Science",
    Arts: "🎨 Creativity & Design",
    Commerce: "💼 Business & Entrepreneurship",
    Vocational: "🛠️ Practical Skills",
  };

  const calculateResult = () => {
    let score = { Science: 0, Arts: 0, Commerce: 0, Vocational: 0 };

    answers.forEach(a => {
      if (a.includes("Science") || a.includes("puzzles")) score.Science++;
      if (a.includes("Drawing") || a.includes("creative")) score.Arts++;
      if (a.includes("Talking") || a.includes("business")) score.Commerce++;
      if (a.includes("Fixing") || a.includes("hands-on")) score.Vocational++;
    });

    setResult(Object.keys(score).reduce((a, b) => score[a] > score[b] ? a : b));
  };

  const handleSelect = (opt) => {
    const updated = [...answers, opt];
    if (step + 1 < QUESTIONS.length) {
      setAnswers(updated);
      setStep(step + 1);
    } else {
      setAnswers(updated);
      calculateResult();
    }
  };

  return (
    <div className="w-full text-center">
      {!result ? (
        <>
          <h2 className="text-2xl font-bold mb-4">
            Question {step + 1} of {QUESTIONS.length}
          </h2>
          <p className="text-lg mb-6">{QUESTIONS[step].q}</p>

          <div className="space-y-3 max-w-xl mx-auto">
            {QUESTIONS[step].opts.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleSelect(opt)}
                className="w-full bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-900 py-3 rounded-xl"
              >
                {opt}
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="text-5xl mb-4">{STREAM_MAP[result].split(" ")[0]}</div>
          <h2 className="text-2xl font-bold text-blue-900 mb-4">{STREAM_MAP[result].slice(2)}</h2>

          <p className="text-gray-700 mb-6">{STREAM_DESCRIPTION[result]}</p>

          <h3 className="text-xl font-bold text-blue-800">Future Careers</h3>
          <ul className="mt-3 mb-6">
            {CAREER_OPPORTUNITIES[result].map((c, i) => <li key={i}>• {c}</li>)}
          </ul>

          <h3 className="text-xl font-bold text-blue-800">Learning Path</h3>
          <ul className="mt-3">
            {LEARNING_PATHS[result].map((l, i) => <li key={i}>• {l}</li>)}
          </ul>
        </>
      )}
    </div>
  );
}

/* ======================================================
        ✅ TESTIMONIALS COMPONENT
====================================================== */
function Testimonials() {
  const reviews = [
    { name: "John Doe", text: "Amazing clarity! Highly recommend!" },
    { name: "Jane Smith", text: "Mentors were very helpful!" },
  ];

  return (
    <div className="my-16">
      <h2 className="text-2xl font-bold text-blue-900 text-center mb-8">
        What Students Say
      </h2>

      <div className="grid md:grid-cols-2 gap-8 px-6">
        {reviews.map((r, i) => (
          <div key={i} className="bg-white shadow rounded-2xl p-6">
            <p className="italic text-gray-700 mb-4">“{r.text}”</p>
            <p className="font-semibold text-blue-800">— {r.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ======================================================
        ✅ WHATSAPP BUTTON COMPONENT
====================================================== */
function WhatsAppButton({ phone = "+911234567890" }) {
  const link = `https://wa.me/${phone.replace(/[^0-9]/g, "")}?text=Hi%20I%20need%20career%20counselling`;
  return (
    <a
      className="fixed right-5 bottom-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg"
      href={link}
      target="_blank"
      rel="noreferrer"
    >
      💬
    </a>
  );
}

/* ======================================================
        ✅ MAIN PAGE COMPONENT
====================================================== */
export default function CareerGenAIPage() {
  return (
    <div className="w-full overflow-x-hidden bg-gradient-to-b from-blue-100 to-white">

      <section className="pt-24 pb-28 px-6">
        <div className="container mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="bg-blue-200 text-blue-800 px-4 py-1 rounded-full text-sm font-medium">
              For Class 8th to 10th Students
            </span>

            <h1 className="text-4xl md:text-5xl font-extrabold mt-4 leading-tight text-blue-900">
              Discover Your Talent &<br /> Choose the Right Future!
            </h1>

            <p className="text-gray-700 mt-4 text-lg">
              Fun, friendly and science-based career guidance to help students
              explore their strengths and select the right subjects, skills and path.
            </p>

            <div className="flex gap-4 mt-6">
              <a 
                href="#quiz-section"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700 transition"
              >
                Start Career Quiz
              </a>

              <button className="bg-pink-600 text-white px-6 py-3 rounded-lg shadow hover:bg-pink-700 transition">
                Talk to Mentor
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-full border-8 border-white shadow-xl overflow-hidden w-80 h-80 mx-auto">
              <img
                src="https://images.unsplash.com/photo-1588072432836-e10032774350"
                alt="Student"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute bottom-10 left-0 bg-blue-600 text-white shadow rounded-xl px-4 py-2 text-sm">
              50,000+ Students Guided
            </div>
          </div>
        </div>
      </section>

      <section id="quiz-section" className="py-16 bg-gradient-to-b from-white to-blue-50">
        <h2 className="text-center text-3xl font-extrabold text-blue-900">
          🎯 Discover Your Career Interest
        </h2>
        <p className="text-center text-gray-600 mt-2">
          A fun and interactive quiz designed especially for school students.
        </p>

        <div className="flex justify-center mt-10">
          <div className="bg-white shadow-2xl rounded-3xl p-8 md:p-12 w-full max-w-3xl 
                          transition-all duration-500 hover:shadow-blue-200">
            <QuizComponent />
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <h2 className="text-center text-3xl font-bold text-blue-900">
          What We Help You With
        </h2>

        <div className="container mx-auto mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-8 px-6">
          {[
            {
              title: "Aptitude Test",
              desc: "Know your strengths, interests & skills.",
              icon: "🧠"
            },
            {
              title: "Stream Selection",
              desc: "Choose between Science, Commerce or Arts confidently.",
              icon: "📚"
            },
            {
              title: "Study Planning",
              desc: "Create a smart daily routine for school success.",
              icon: "👦"
            },
            {
              title: "Skill Building",
              desc: "Coding, communication, creativity & mindset lessons.",
              icon: "🎓"
            },
          ].map((service, index) => (
            <div key={index} className="p-6 shadow-lg rounded-2xl bg-blue-50 hover:shadow-xl transition text-center">
              <div className="text-4xl">{service.icon}</div>
              <h3 className="text-xl font-bold mt-4 text-blue-900">{service.title}</h3>
              <p className="text-gray-700 mt-2">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 bg-blue-50">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

          <div>
            <h2 className="text-3xl font-bold text-blue-900">
              Why Students Love SmartCareer?
            </h2>

            <ul className="mt-6 space-y-4 text-gray-700">
              {[ 
                "Fun & friendly learning approach",
                "Simple tests made specially for kids",
                "1:1 mentor guidance",
                "Subject & career clarity early in life",
                "Parent-friendly programs"
              ].map((reason, i) => (
                <li key={i} className="flex gap-3 items-start">
                  <span className="text-blue-600 font-bold text-xl">✓</span>
                  {reason}
                </li>
              ))}
            </ul>
          </div>

          <img
            src="https://images.unsplash.com/photo-1509062522246-3755977927d7"
            className="rounded-xl shadow-lg w-full"
            alt="Kids learning"
          />
        </div>
      </section>

      <section className="py-20 bg-white">
        <h2 className="text-center text-3xl font-bold text-blue-900">
          Career Opportunities You Can Explore
        </h2>

        <p className="text-center text-gray-600 mt-2 mb-10">
          Beginner-friendly paths students can start from school level.
        </p>

        <div className="container mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-8 px-6">
          {[
            {
              title: "Coding & Technology",
              desc: "Learn coding, robotics, AI basics and build mini projects.",
              icon: "💻"
            },
            {
              title: "Design & Creativity",
              desc: "Graphic design, UI/UX basics, drawing & animation.",
              icon: "🎨"
            },
            {
              title: "Business & Entrepreneurship",
              desc: "Leadership, money basics & mini business ideas.",
              icon: "📈"
            },
            {
              title: "Communication Skills",
              desc: "Improve public speaking, confidence & storytelling.",
              icon: "🎤"
            },
          ].map((career, index) => (
            <div key={index} className="p-6 shadow-lg rounded-2xl bg-blue-50 hover:shadow-xl transition text-center">
              <div className="text-4xl">{career.icon}</div>
              <h3 className="text-xl font-bold mt-4 text-blue-900">{career.title}</h3>
              <p className="text-gray-700 mt-2">{career.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="w-full py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <Testimonials />
        </div>
      </div>

      <WhatsAppButton />

    </div>
  );
}

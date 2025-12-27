// ServiceMobileApp.jsx
import React, { useState } from "react";
import { Helmet } from "react-helmet";
import { motion } from "framer-motion";
import {
  FaAndroid,
  FaApple,
  FaReact,
  FaMobileAlt,
  FaDraftingCompass,
  FaCogs,
  FaTools,
  FaRocket,
  FaPalette,
  FaBolt,
  FaLock,
} from "react-icons/fa";




/* -------------------------
  Small animation wrapper
------------------------- */
const FadeUp = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay }}
    viewport={{ once: true, amount: 0.15 }}
  >
    {children}
  </motion.div>
);

/* -------------------------
  Gradient blob background
------------------------- */
const BackgroundBlobs = () => (
  <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
    <div
      className="absolute -left-40 -top-40 w-[520px] h-[520px] rounded-full bg-gradient-to-br from-blue-200/40 to-indigo-200/30 blur-3xl transform rotate-12"
      style={{ filter: "blur(68px)" }}
    />
    <div
      className="absolute right-[-120px] top-40 w-[420px] h-[420px] rounded-full bg-gradient-to-br from-pink-200/30 to-purple-200/30 blur-3xl"
      style={{ filter: "blur(56px)" }}
    />
    <div
      className="absolute left-1/2 bottom-[-120px] -translate-x-1/2 w-[720px] h-[180px] rounded-full bg-gradient-to-r from-blue-50 to-pink-50 opacity-80"
      style={{ filter: "blur(28px)" }}
    />
  </div>
);

/* -------------------------
  Utility: Icon Badge
------------------------- */
const IconBadge = ({ color, icon }) => (
  <div
    className={`relative inline-flex items-center justify-center p-3 rounded-2xl shadow-lg`}
    style={{
      background: `linear-gradient(135deg, ${color[0]}, ${color[1]})`,
      boxShadow: "0 8px 28px rgba(14,30,37,0.08), inset 0 -6px 12px rgba(255,255,255,0.06)",
    }}
  >
    <div style={{ filter: "drop-shadow(0 6px 18px rgba(0,0,0,0.08))" }}>{icon}</div>
  </div>
);


/* -------------------------
  FAQ Accordion Component
------------------------- */
const FAQItem = ({ question, answer }) => {
  const [open, setOpen] = useState(false);

  return (
    <div
      onClick={() => setOpen(!open)}
      className={`cursor-pointer border rounded-2xl p-5 transition-all duration-300 ${
        open
          ? "bg-white shadow-xl border-blue-300"
          : "bg-white/80 border-gray-200"
      }`}
    >
      <div className="flex justify-between items-center">
        <h4 className="text-lg font-semibold text-gray-800">{question}</h4>

        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="text-xl text-gray-600"
        >
          ▼
        </motion.span>
      </div>

      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={
          open
            ? { height: "auto", opacity: 1 }
            : { height: 0, opacity: 0 }
        }
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <p className="mt-3 text-gray-600 leading-relaxed">{answer}</p>
      </motion.div>
    </div>
  );
};


/* -------------------------
  Main Component
------------------------- */
const ServiceMobileApp = () => {
  const whatWeBuild = [
    {
      title: "Android App Development",
      desc: "Feature-rich Android applications built with Kotlin, Java & Flutter.",
      color: ["#34D399", "#10B981"],
      icon: <FaAndroid className="text-white text-2xl" />,
    },
    {
      title: "iOS App Development",
      desc: "High-performance iPhone & iPad apps using Swift & SwiftUI.",
      color: ["#111827", "#374151"],
      icon: <FaApple className="text-white text-2xl" />,
    },
    {
      title: "Hybrid App Development",
      desc: "Cross-platform apps using React Native & Flutter for rapid scaling.",
      color: ["#0ea5e9", "#0369a1"],
      icon: <FaReact className="text-white text-2xl" />,
    },
  ];

  const whyChoose = [
    {
      title: "Clean UI/UX Design",
      desc: "Beautiful, intuitive, user-centered interfaces.",
      color: ["#7C3AED", "#6D28D9"],
      icon: <FaPalette className="text-white text-xl" />,
    },
    {
      title: "High Performance",
      desc: "Fast loading, smooth navigation & optimized codebase.",
      color: ["#0EA5E9", "#0369A1"],
      icon: <FaBolt className="text-white text-xl" />,
    },
    {
      title: "Secure Architecture",
      desc: "Advanced encryption & secure backend APIs.",
      color: ["#EF4444", "#DC2626"],
      icon: <FaLock className="text-white text-xl" />,
    },
    {
      title: "Cross-Platform Support",
      desc: "One codebase running flawlessly on both platforms.",
      color: ["#16A34A", "#059669"],
      icon: <FaMobileAlt className="text-white text-xl" />,
    },
    {
      title: "Continuous Support",
      desc: "Bug fixes, updates & feature enhancements.",
      color: ["#F59E0B", "#D97706"],
      icon: <FaTools className="text-white text-xl" />,
    },
    {
      title: "Rapid Development",
      desc: "Agile workflows ensuring quicker time-to-market.",
      color: ["#14B8A6", "#0D9488"],
      icon: <FaRocket className="text-white text-xl" />,
    },
  ];

  const process = [
    { icon: <FaDraftingCompass className="text-blue-600 text-2xl" />, text: "Requirement Analysis & Planning" },
    { icon: <FaCogs className="text-blue-600 text-2xl" />, text: "UI/UX Design & Wireframing" },
    { icon: <FaTools className="text-blue-600 text-2xl" />, text: "App Development & API Integration" },
    { icon: <FaRocket className="text-blue-600 text-2xl" />, text: "Testing, Deployment & Launch" },
  ];

  return (
    <div className="relative overflow-hidden bg-white font-sans text-gray-800">
      <BackgroundBlobs />

      {/* ================= SEO META ================= */}
      <Helmet>
        <title>Mobile App Development Services | Android & iOS | AryahsWorld</title>
        <meta
          name="description"
          content="AryahsWorld delivers high-quality mobile app development services for Android, iOS, and cross-platform ecosystems using Flutter, React Native, Kotlin, and Swift."
        />
        <meta name="keywords" content="mobile app development, android app, ios development, hybrid apps, flutter developer, react native developer, custom mobile apps" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://www.aryahsworld.com/services/mobile-app-development" />
      </Helmet>

      {/* ================= HERO ================= */}
      <header className="pt-28 pb-16 text-center px-6">
        <FadeUp>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
              Mobile App Development
            </span>
          </h1>
        </FadeUp>

        <FadeUp delay={0.12}>
          <p className="mt-5 max-w-3xl mx-auto text-gray-600 text-lg md:text-xl leading-relaxed">
            We build high-performance Android, iOS, and cross-platform mobile apps with a focus on delightful UX,
            rock-solid security, and long-term scalability.
          </p>
        </FadeUp>

        <FadeUp delay={0.2}>
          <div className="mt-8 flex items-center justify-center gap-6">
            <a href="https://www.aryahsworld.com/contact" className="relative inline-block">
              <button
                className="px-14 py-3 rounded-full text-lg font-semibold text-white shadow-2xl transform-gpu transition duration-300"
                style={{
                  background: "linear-gradient(90deg,#1e3a8a,#06b6d4)",
                }}
              >
                Get Free Quote
              </button>
              {/* subtle glossy shine */}
              <span className="absolute -inset-0.5 rounded-full opacity-0 hover:opacity-100 transition-opacity duration-400" />
            </a>
            <div className="flex items-center gap-6 text-2xl opacity-90">
              <FaAndroid className="text-green-500" />
              <FaApple className="text-gray-900" />
              <FaReact className="text-blue-600" />
            </div>
          </div>
        </FadeUp>
      </header>

      {/* ================= WHAT WE BUILD ================= */}
      <section className="py-20 bg-gradient-to-b from-white to-blue-50/40">
        <div className="max-w-7xl mx-auto px-6">
          <FadeUp>
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">What We Build</h2>
            <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
              We craft robust, scalable mobile apps for startups and enterprises — ensuring performance, security, and stunning UI/UX.
            </p>
          </FadeUp>

          <div className="grid md:grid-cols-3 gap-10">
            {whatWeBuild.map((s, i) => (
              <FadeUp key={i} delay={0.06 * i}>
                <motion.div
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="relative pt-12 p-8 bg-white/95 backdrop-blur-sm rounded-2xl shadow-[0_10px_30px_rgba(15,23,42,0.06)] border border-gray-100 transition-all duration-300"
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2">
                    <IconBadge color={s.color} icon={s.icon} />
                  </div>

                  <h3 className="mt-6 text-center text-lg font-semibold text-gray-900">{s.title}</h3>
                  <p className="mt-3 text-center text-gray-600 leading-relaxed">{s.desc}</p>
                </motion.div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <FadeUp>
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Why Choose Us?</h2>
            <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
              We build mobile apps that are elegant, efficient, secure — and engineered for business growth.
            </p>
          </FadeUp>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChoose.map((c, idx) => (
              <FadeUp key={idx} delay={0.05 * idx}>
                <motion.div
                  whileHover={{ y: -10, scale: 1.03 }}
                  className="relative pt-14 p-8 bg-white/90 backdrop-blur-sm rounded-2xl shadow-[0_14px_40px_rgba(2,6,23,0.06)] border border-gray-100 transition-all duration-300 min-h-[160px]"
                >
                  <div className="absolute -top-9 left-1/2 -translate-x-1/2">
                    <IconBadge color={c.color} icon={c.icon} />
                  </div>

                  <h3 className="text-center text-lg font-semibold text-gray-900 mb-2">{c.title}</h3>
                  <p className="text-center text-gray-600">{c.desc}</p>
                </motion.div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PROCESS TIMELINE ================= */}
      <section className="py-24 bg-gradient-to-r from-blue-50 to-pink-50">
        <div className="max-w-3xl mx-auto px-6">
          <FadeUp>
            <h2 className="text-3xl md:text-4xl font-semibold text-center mb-10">Our App Development Process</h2>
          </FadeUp>

          <div className="relative">
            {/* vertical line */}
            <div className="absolute left-1/2 -translate-x-1/2 top-8 bottom-8 w-1 bg-gradient-to-b from-blue-300 via-pink-300 to-pink-400 rounded-full" />

            <div className="space-y-12">
              {process.map((p, i) => (
                <FadeUp key={i} delay={0.06 * i}>
                  <div className="relative flex items-center justify-center">
                    <div className="z-10 flex items-center gap-6">
                      <div className="bg-white p-4 rounded-full shadow-md border border-gray-100">
                        {p.icon}
                      </div>
                      <div className="bg-white p-5 rounded-2xl shadow-xl border border-gray-100 text-left w-[520px]">
                        <p className="text-gray-700 font-medium">{p.text}</p>
                      </div>
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= TECH STACK ================= */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <FadeUp>
            <h2 className="text-2xl md:text-3xl font-semibold mb-6">Technologies We Use</h2>
            <p className="text-gray-600 mb-8">Tools and frameworks we rely on to build modern apps.</p>
          </FadeUp>

          <div className="flex flex-wrap justify-center gap-4">
            {["Flutter", "React Native", "Kotlin", "Swift", "Node.js", "Firebase", "GraphQL"].map((t, idx) => (
              <FadeUp key={t} delay={0.03 * idx}>
                <span className="px-4 py-2 bg-white border rounded-full text-sm text-gray-700 shadow-sm hover:bg-blue-600 hover:text-white transition">
                  {t}
                </span>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>


      {/* ================= FAQ SECTION ================= */}
<section className="py-24 px-6">
  <FadeUp>
    <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
      Frequently Asked Questions
    </h2>
    <p className="text-center text-gray-600 max-w-2xl mx-auto mb-10">
      Answers to the most common questions about our mobile app development services.
    </p>
  </FadeUp>

  <div className="max-w-3xl mx-auto space-y-6">
    <FadeUp delay={0.1}>
      <FAQItem
        question="How long does it take to develop a mobile app?"
        answer="Most mobile apps take 4–12 weeks depending on complexity, features, and platform (Android / iOS / Both)."
      />
    </FadeUp>

    <FadeUp delay={0.15}>
      <FAQItem
        question="Do you handle both Android and iOS development?"
        answer="Yes — we build native Android, native iOS, and cross-platform apps using React Native and Flutter."
      />
    </FadeUp>

    <FadeUp delay={0.2}>
      <FAQItem
        question="Do you provide UI/UX design?"
        answer="Absolutely. Our team provides complete UX research, wireframes, and high-fidelity UI design."
      />
    </FadeUp>

    <FadeUp delay={0.25}>
      <FAQItem
        question="Will my app be scalable and secure?"
        answer="Yes. We implement secure APIs, encrypted data, scalable backend architecture, and cloud-ready deployment."
      />
    </FadeUp>

    <FadeUp delay={0.3}>
      <FAQItem
        question="Do you offer post-launch support?"
        answer="Yes, we provide ongoing maintenance, updates, feature enhancements, and performance monitoring."
      />
    </FadeUp>
  </div>
</section>


      {/* ================= CTA ================= */}
      <section className="py-20 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <FadeUp>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Build Your Mobile App?</h2>
            <p className="text-gray-600 mb-8">Partner with us to build a powerful mobile app that accelerates your business growth.</p>
          </FadeUp>

          <FadeUp delay={0.12}>
            <a href="https://www.aryahsworld.com/contact" className="inline-block">
              <motion.button
                whileHover={{ scale: 1.04 }}
                className="relative inline-flex items-center justify-center px-12 py-3 rounded-full text-white font-semibold shadow-2xl"
                style={{ background: "linear-gradient(90deg,#1e3a8a,#06b6d4)" }}
              >
                <span className="absolute left-0 right-0 top-0 bottom-0 rounded-full opacity-10" />
                Get Started
              </motion.button>
            </a>
          </FadeUp>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="py-8 text-center text-gray-500 border-t">
        © {new Date().getFullYear()} AryahsWorld — All Rights Reserved.
      </footer>
    </div>
  );
};

export default ServiceMobileApp;

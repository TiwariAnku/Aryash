import React, { useState } from "react";
import { Helmet } from "react-helmet";
import { motion } from "framer-motion";
import {
  FaMobileAlt,
  FaLaptopCode,
  FaDatabase,
  FaDraftingCompass,
  FaCogs,
  FaTools,
  FaRocket,
} from "react-icons/fa";


/* ===================== FAQ COMPONENT ===================== */
const FAQItem = ({ question, answer }) => {
  const [open, setOpen] = useState(false);

  return (
    <div
      onClick={() => setOpen(!open)}
      className={`border rounded-2xl p-5 transition-all duration-300 cursor-pointer ${
        open ? "shadow-lg border-blue-300 bg-white" : "border-gray-300/40 bg-white"
      }`}
    >
      <div className="w-full flex justify-between items-center text-lg font-medium">
        {question}
        <span
          className={`transform transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        >
          ▼
        </span>
      </div>

      {open && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-3 text-gray-600 leading-relaxed"
        >
          {answer}
        </motion.p>
      )}
    </div>
  );
};

/* ===================================================== */
/* ===================== MAIN PAGE ===================== */
/* ===================================================== */

const WebAppDev = () => {
  return (
    <div className="bg-gradient-to-br from-white via-[#eef2ff] to-[#e8f0ff] text-gray-800 font-[Poppins]">

      {/* ================= SEO ================= */}
    <Helmet>
  {/* ================== BASIC SEO ================== */}
  <title>Web & App Development Services | Modern Websites, Mobile Apps & Full-Stack Solutions</title>

  <meta
    name="description"
    content="AryahsWorld offers modern, scalable web & mobile app development using React, Next.js, Node.js, Flutter & secure enterprise-level backend systems. High performance, premium UI/UX & fast delivery."
  />

  <meta
    name="keywords"
    content="web development, website design, mobile app development, full stack developer, React developer, Next.js websites, Node.js APIs, app development company, AryahsWorld web services"
  />

  <meta name="robots" content="index, follow" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />

  {/* ================== CANONICAL ================== */}
  <link rel="canonical" href="https://www.aryahsworld.com/services/web-development" />

  {/* ================== OPEN GRAPH ================== */}
  <meta property="og:title" content="Web & App Development | Premium Websites & Mobile Apps" />
  <meta
    property="og:description"
    content="We build high-performance websites & mobile apps with modern UI/UX, secure architecture & scalable backend systems."
  />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://www.aryahsworld.com/services/web-development" />
  <meta property="og:image" content="https://www.aryahsworld.com/og-images/webdev.png" />
  <meta property="og:site_name" content="AryahsWorld" />

  {/* ================== TWITTER CARD ================== */}
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Web & App Development | AryahsWorld" />
  <meta
    name="twitter:description"
    content="Transform your ideas into high-performance websites & apps with AryahsWorld — modern, fast & secure digital solutions."
  />
  <meta name="twitter:image" content="https://www.aryahsworld.com/og-images/webdev.png" />

  {/* ================== JSON-LD SCHEMA ================== */}
  <script type="application/ld+json">{`
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Web & App Development",
    "provider": {
      "@type": "Organization",
      "name": "AryahsWorld",
      "url": "https://www.aryahsworld.com"
    },
    "description": "Custom website development, mobile app development, UI/UX design & full-stack engineering built using React, Node.js, Next.js, and Flutter.",
    "serviceType": "Web Development, Mobile App Development, UI/UX Design, Full-Stack Development",
    "url": "https://www.aryahsworld.com/services/web-development",
    "areaServed": "Worldwide",
    "offers": {
      "@type": "Offer",
      "availability": "https://schema.org/InStock",
      "price": "0",
      "priceCurrency": "USD"
    }
  }
  `}</script>
</Helmet>


      {/* ================= HERO SECTION ================= */}
      <section className="text-center pt-[150px] pb-24 px-6">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-pink-600 text-transparent bg-clip-text"
        >
          Web & App Development
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-4 max-w-2xl mx-auto text-lg text-gray-600 leading-relaxed"
        >
          We craft high-performance websites and applications engineered for scalability,
          security, and exceptional user engagement.
        </motion.p>

        <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }}>
          <a href="https://www.aryahsworld.com/contact">
            <button className="mt-10 px-14 py-4 text-lg font-semibold rounded-full 
              bg-gradient-to-r from-blue-700 to-green-600 text-white 
              shadow-xl hover:scale-110 transition-all duration-300">
              Get Free Quote
            </button>
          </a>
        </motion.div>

        <div className="mt-12 flex justify-center gap-10 opacity-80 text-4xl">
          <FaLaptopCode className="text-blue-600" />
          <FaMobileAlt className="text-pink-600" />
          <FaDatabase className="text-purple-600" />
        </div>
      </section>

      {/* ================= WHAT WE BUILD ================= */}
      <section className="py-20 bg-white">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
          What We Build
        </h2>

        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-16">
          Scalable digital products for startups, enterprises, and global brands — built with precision and creativity.
        </p>

        <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto px-8">
          {[
            {
              title: "Custom Websites",
              desc: "SEO-friendly, responsive, elegant websites that elevate your online presence.",
              icon: <FaLaptopCode />,
            },
            {
              title: "Mobile App Development",
              desc: "Android, iOS & hybrid apps built for fluid user experience and high performance.",
              icon: <FaMobileAlt />,
            },
            {
              title: "Full-Stack Web Apps",
              desc: "Powerful applications with secure APIs and advanced backend architecture.",
              icon: <FaDatabase />,
            },
          ].map((service, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="p-8 bg-gradient-to-br from-white to-blue-50 rounded-2xl shadow-lg border hover:border-blue-500 transition"
            >
              <div className="text-4xl text-blue-600 mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="max-w-7xl mx-auto px-8 py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Why Choose Us?
        </h2>

        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-16">
          Our development philosophy blends innovation, performance, and precision.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {[
            { title: "Modern UI/UX Design", desc: "Clean, interactive, human-centered digital experiences." },
            { title: "Fully Responsive", desc: "Optimized for all screens — desktop, tablet & mobile." },
            { title: "SEO & High Performance", desc: "Rank-ready websites tuned for speed & visibility." },
            { title: "Secure Integrations", desc: "Robust APIs, authentication, and enterprise systems." },
            { title: "Maintenance & Support", desc: "Long-term updates, enhancements & monitoring." },
            { title: "Rapid Delivery", desc: "Agile sprints ensuring faster launches." },
          ].map((card, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl p-8 border hover:border-blue-500 transition shadow-md"
            >
              <h3 className="text-xl font-semibold mb-2">{card.title}</h3>
              <p className="text-gray-600">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= DEVELOPMENT PROCESS ================= */}
      <section className="bg-gradient-to-r from-blue-50 to-pink-50 py-24 text-center">
        <h2 className="text-3xl md:text-5xl font-semibold mb-14">
          Our Development Process
        </h2>

        <div className="flex flex-col items-center gap-16">
          {[
            { icon: <FaDraftingCompass />, text: "Discovery & Strategy" },
            { icon: <FaCogs />, text: "UI/UX Design & Prototyping" },
            { icon: <FaTools />, text: "Development & Integration" },
            { icon: <FaRocket />, text: "Launch, Optimization & Support" },
          ].map((step, index) => (
            <motion.div key={index} whileHover={{ scale: 1.05 }} className="relative group">
              <div className="bg-white px-12 py-6 rounded-2xl shadow-xl border hover:shadow-2xl transition duration-300 flex items-center gap-4">
                <span className="text-4xl text-blue-600">{step.icon}</span>
                <p className="text-lg font-medium text-gray-700">{step.text}</p>
              </div>

              {index < 3 && (
                <div className="absolute left-1/2 -bottom-12 w-1 h-14 bg-gradient-to-b from-blue-500 to-pink-500 rounded-full"></div>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= FAQ SECTION ================= */}
      <section className="py-24 px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Frequently Asked Questions
        </h2>

        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
          Find answers to commonly asked questions about our web and app development services.
        </p>

        <div className="max-w-3xl mx-auto space-y-6">
          <FAQItem
            question="How long does it take to build a website or app?"
            answer="Most websites take 2–5 weeks and mobile apps take 6–12 weeks depending on project complexity."
          />

          <FAQItem
            question="Do you provide UI/UX design as well?"
            answer="Yes, we offer complete UI/UX design services including wireframes, prototypes, and full product design."
          />

          <FAQItem
            question="Will my website be mobile-friendly?"
            answer="Absolutely. Every website we build is fully responsive across all devices."
          />

          <FAQItem
            question="Do you offer post-launch support?"
            answer="Yes, we provide maintenance, updates, performance monitoring, and technical support."
          />
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="text-center py-24 px-6">
        <h2 className="text-3xl md:text-5xl font-bold text-gray-800">
          Ready to Build Something Amazing?
        </h2>

        <p className="mt-4 text-gray-600 max-w-xl mx-auto">
          Whether it’s a website, mobile app, or a complete system — let's bring your idea to life.
        </p>

        <a href="https://www.aryahsworld.com/contact">
          <button className="mt-10 px-14 py-4 text-lg font-semibold rounded-full 
            bg-gradient-to-r from-blue-700 to-green-600 text-white 
            shadow-xl hover:scale-110 transition-all duration-300">
            Contact Us Now
          </button>
        </a>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="text-center py-8 bg-white border-t text-gray-500">
        © 2025 AryahsWorld — All Rights Reserved.
      </footer>

    </div>
  );
};

export default WebAppDev;

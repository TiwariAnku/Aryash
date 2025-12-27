import React from "react";
import { Helmet } from "react-helmet";
import { motion } from "framer-motion";
import {
  FaBrain,
  FaRobot,
  FaLayerGroup,
  FaChartLine,
  FaNetworkWired,
  FaMicroscope,
  FaCogs,
  FaServer,
  FaTools,
} from "react-icons/fa";

const ServiceAIML = () => {
  return (
    <div className="bg-gradient-to-br from-white via-[#eef2ff] to-[#e8f0ff] text-gray-800 font-[Poppins]">

      {/* ================= SEO ================= */}
      <Helmet>
        <title>AI & ML (GenAI) Development Services | AryahsWorld</title>

        <meta
          name="description"
          content="AryahsWorld delivers enterprise-grade AI & ML solutions including Generative AI, NLP, Computer Vision, Predictive Analytics, automation tools, and production-ready model deployment."
        />

        <meta
          name="keywords"
          content="AI development, machine learning services, generative AI, NLP solutions, LLM development, RAG workflows, computer vision, predictive analytics, AI consulting, AryahsWorld"
        />

        <link rel="canonical" href="https://www.aryahsworld.com/services/ai-ml-solutions" />

        {/* Open Graph */}
        <meta property="og:title" content="AI & ML (GenAI) Services | AryahsWorld" />
        <meta
          property="og:description"
          content="Build intelligent AI systems with Generative AI, NLP, ML models, Computer Vision, and automation tools."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.aryahsworld.com/services/ai-ml-solutions" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />

        {/* Schema */}
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "Service",
              "name": "AI & ML (GenAI) Solutions",
              "provider": {
                "@type": "Organization",
                "name": "AryahsWorld",
                "url": "https://www.aryahsworld.com"
              },
              "description": "Enterprise-grade AI solutions including LLMs, NLP, ML models, automation tools and full-stack AI deployment.",
              "serviceType": "AI & Machine Learning Development",
              "url": "https://www.aryahsworld.com/services/ai-ml-solutions"
            }
          `}
        </script>
      </Helmet>

      {/* ================= HERO ================= */}
      <section className="text-center pt-[150px] pb-24 px-6">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold 
          bg-gradient-to-r from-purple-600 to-blue-600 
          text-transparent bg-clip-text"
        >
          AI & ML Development
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-4 max-w-2xl mx-auto text-lg text-gray-600 leading-relaxed"
        >
          We build intelligent AI systems — from Generative AI and NLP to computer vision,
          predictive analytics, automation tools, and enterprise-grade model deployment.
        </motion.p>

        <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }}>
          
          <a href="https://www.aryahsworld.com/">
  <button className="mt-10 px-14 py-4 text-lg font-semibold rounded-full 
    bg-gradient-to-r from-blue-700 to-green-600 text-white 
    shadow-xl hover:scale-110 transition-all duration-300">
              Get Free Consultation
  </button>
</a>
        </motion.div>

        {/* Icons */}
        <div className="mt-12 flex justify-center gap-10 opacity-80 text-4xl">
          <FaBrain className="text-purple-600" />
          <FaRobot className="text-blue-600" />
          <FaLayerGroup className="text-indigo-600" />
        </div>
      </section>

      {/* ================= WHAT WE BUILD ================= */}
      <section className="py-20 bg-white">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
          What We Build
        </h2>

        <p className="text-center max-w-2xl mx-auto text-gray-600 mb-16">
          From Generative AI ecosystems to advanced predictive engines — we deliver
          high-performance, secure, industry-ready AI solutions.
        </p>

        <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto px-8">
          {[
            {
              title: "Generative AI Solutions",
              desc: "Custom LLMs, RAG systems, fine-tuning, AI copilots & content automation.",
              icon: <FaBrain />,
            },
            {
              title: "Machine Learning Models",
              desc: "Prediction, forecasting, recommendation systems, optimization & automation.",
              icon: <FaChartLine />,
            },
            {
              title: "NLP & Enterprise Automation",
              desc: "Chatbots, semantic search, entity extraction, text intelligence & workflows.",
              icon: <FaNetworkWired />,
            },
          ].map((service, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="p-8 bg-gradient-to-br from-white to-purple-50 
              rounded-2xl shadow-lg border hover:border-purple-500 transition"
            >
              <div className="text-4xl text-purple-600 mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold mb-2">{service.title}</h3>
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

  <p className="text-center text-gray-600 max-w-2xl mx-auto mb-14">
    Our AI engineering team builds scalable, secure, highly optimized AI systems designed
    for enterprise and startup environments.
  </p>

  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12">
    {[
      {
        title: "End-to-End AI Development",
        desc: "Research → model → APIs → deployment → monitoring.",
        color: "from-blue-500 to-blue-700",
      },
      {
        title: "Production-Ready Models",
        desc: "Optimized pipelines for accuracy, speed, and scalability.",
        color: "from-green-500 to-green-700",
      },
      {
        title: "Cloud & MLOps Expertise",
        desc: "AWS, Azure, GCP, Docker, K8s, CI/CD for AI workloads.",
        color: "from-purple-500 to-purple-700",
      },
      {
        title: "Strong Research Foundation",
        desc: "Expertise in LLMs, NLP, Deep Learning, Computer Vision.",
        color: "from-pink-500 to-rose-600",
      },
      {
        title: "Enterprise Automation",
        desc: "Custom workflows, AI copilots & intelligent assistants.",
        color: "from-orange-500 to-red-600",
      },
      {
        title: "Continuous Support",
        desc: "Monitoring, retraining & model lifecycle management.",
        color: "from-teal-500 to-teal-700",
      },
    ].map((card, i) => (
      <motion.div
        key={i}
        whileHover={{ y: -10, scale: 1.03 }}
        className="relative pt-14 p-10 bg-white rounded-3xl shadow-lg 
                   border border-gray-100 hover:shadow-2xl transition-all duration-300"
      >
        {/* Floating Icon Badge */}
        <div
          className={`absolute -top-7 left-1/2 transform -translate-x-1/2 
                       rounded-xl p-3 shadow-xl border bg-gradient-to-r ${card.color}`}
        >
          <span className="text-white text-2xl">⚙️</span>
        </div>

        <h3 className="text-xl font-semibold mb-3 text-gray-900 text-center">
          {card.title}
        </h3>

        <p className="text-gray-600 leading-relaxed text-center mb-6">
          {card.desc}
        </p>

        
      </motion.div>
    ))}
  </div>
</section>


      {/* ================= PROCESS ================= */}
      <section className="bg-gradient-to-r from-purple-50 to-blue-50 py-24 text-center">
        <h2 className="text-3xl md:text-5xl font-semibold mb-14">
          Our AI Development Process
        </h2>

        <div className="flex flex-col items-center gap-16">
          {[
            {
              icon: <FaMicroscope />,
              text: "Business Understanding & Data Analysis",
            },
            {
              icon: <FaBrain />,
              text: "Model Development & Experimentation",
            },
            {
              icon: <FaServer />,
              text: "API Integration & System Engineering",
            },
            {
              icon: <FaTools />,
              text: "Deployment, Optimization & Continuous Monitoring",
            },
          ].map((step, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="relative"
            >
              <div className="bg-white px-12 py-6 rounded-2xl shadow-xl border 
              hover:shadow-2xl transition duration-300 flex items-center gap-5">
                <span className="text-4xl text-purple-600">{step.icon}</span>
                <p className="text-lg font-medium text-gray-700">{step.text}</p>
              </div>

              {index < 3 && (
                <div className="absolute left-1/2 -bottom-12 w-1 h-14 bg-gradient-to-b from-purple-500 to-blue-500 rounded-full"></div>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= TECH STACK ================= */}
      <section className="py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-10">Technologies We Use</h2>

        <div className="flex flex-wrap justify-center gap-6 text-gray-700">
          {[
            "Python",
            "TensorFlow",
            "PyTorch",
            "HuggingFace",
            "FastAPI",
            "OpenCV",
            "Docker",
            "Kubernetes",
            "AWS",
            "GCP",
          ].map((tech, i) => (
            <span
              key={i}
              className="px-5 py-2 bg-white border rounded-full 
              hover:bg-purple-600 hover:text-white transition shadow-sm"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="text-center py-24">
        <h2 className="text-3xl md:text-5xl font-bold text-gray-800">
          Build Smart AI Solutions With Us
        </h2>

        <p className="mt-4 text-gray-600 max-w-xl mx-auto leading-relaxed">
          Let’s transform your business using advanced Machine Learning, Generative AI,
          NLP automation, and production-ready engineering.
        </p>

       
        <a href="https://www.aryahsworld.com/">
  <button className="mt-10 px-14 py-4 text-lg font-semibold rounded-full 
    bg-gradient-to-r from-blue-700 to-green-600 text-white 
    shadow-xl hover:scale-110 transition-all duration-300">
            Consult Our AI Team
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

export default ServiceAIML;

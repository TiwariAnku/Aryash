import React from "react";
import { Helmet } from "react-helmet";
import { motion } from "framer-motion";
import {
  FaDatabase,
  FaChartLine,
  FaBrain,
  FaChartPie,
  FaRobot,
  FaCogs,
  FaProjectDiagram,
} from "react-icons/fa";

const ServiceDataScience = () => {
  return (
    <div className="bg-gradient-to-br from-white via-[#eef2ff] to-[#e8f0ff] text-gray-800 font-[Poppins]">

      {/* =================== SEO =================== */}
      <Helmet>
        <title>Data Science Solutions | Predictive Analytics, ML, BI Dashboards | AryahsWorld</title>

        <meta
          name="description"
          content="AryahsWorld provides enterprise-grade Data Science solutions including predictive analytics, machine learning models, BI dashboards, data engineering pipelines, automation, and AI-driven insights to accelerate business growth."
        />

        <meta
          name="keywords"
          content="data science services, predictive analytics, machine learning, business intelligence dashboards, data engineering, ETL pipelines, BI dashboards, ML deployment, forecasting models, AryahsWorld"
        />

        <link rel="canonical" href="https://www.aryahsworld.com/services/data-science" />

        {/* Open Graph */}
        <meta property="og:title" content="Data Science Solutions | AryahsWorld" />
        <meta
          property="og:description"
          content="Enterprise AI & ML modeling, BI dashboards, predictive analytics & data engineering systems by AryahsWorld."
        />
        <meta property="og:url" content="https://www.aryahsworld.com/services/data-science" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://www.aryahsworld.com/assets/datascience-banner.png" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Data Science Solutions | AryahsWorld" />
        <meta name="twitter:description" content="Data science, ML solutions & BI dashboards tailored for enterprise needs." />

        {/* Schema Markup */}
        <script type="application/ld+json">
          {`
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "Data Science Solutions",
            "provider": {
              "@type": "Organization",
              "name": "AryahsWorld",
              "url": "https://www.aryahsworld.com"
            },
            "serviceType": "Data Science & Analytics",
            "description": "Predictive analytics, BI dashboards, ML modeling, ETL pipelines, and business intelligence solutions.",
            "areaServed": "Global",
            "url": "https://www.aryahsworld.com/services/data-science"
          }
        `}
        </script>

        {/* FAQ Schema – Boosts SEO Ranking */}
        <script type="application/ld+json">
          {`
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "What data science services does AryahsWorld offer?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "We offer predictive analytics, BI dashboards, machine learning models, data engineering, automation pipelines, and real-time analytics."
                }
              },
              {
                "@type": "Question",
                "name": "Do you build custom machine learning models?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes, we develop end-to-end ML models including forecasting, classification, clustering, anomaly detection, NLP models, and deployment pipelines."
                }
              }
            ]
          }
        `}
        </script>
      </Helmet>

      {/* =================== HERO =================== */}
      <section className="text-center pt-[150px] pb-24 px-6">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-extrabold 
          bg-gradient-to-r from-blue-700 to-green-600 
          text-transparent bg-clip-text tracking-tight"
        >
          Data Science Solutions
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-5 max-w-2xl mx-auto text-lg text-gray-600 leading-relaxed"
        >
          Turn raw data into intelligent insights with powerful analytics, advanced machine learning, 
          real-time dashboards, and enterprise-grade data engineering solutions.
        </motion.p>

        <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }}>
         <a href="https://www.aryahsworld.com/">
  <button className="mt-10 px-14 py-4 text-lg font-semibold rounded-full 
    bg-gradient-to-r from-blue-700 to-green-600 text-white 
    shadow-xl hover:scale-110 transition-all duration-300">
    Book a Strategy Call
  </button>
</a>

        </motion.div>

        {/* Icon Row */}
        <div className="mt-14 flex justify-center gap-12 opacity-90 text-4xl">
          <FaDatabase className="text-blue-700" />
          <FaChartLine className="text-green-600" />
          <FaBrain className="text-indigo-600" />
        </div>
      </section>

      {/* =================== WHAT WE DELIVER =================== */}
      <section className="py-24 bg-white">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-10 text-gray-800">
          What We Deliver
        </h2>

        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-16 text-lg">
          Comprehensive and scalable Data Science solutions tailored for your business model.
        </p>

        <div className="grid md:grid-cols-3 gap-12 max-w-7xl mx-auto px-8">
          {[
            {
              title: "Analytics & BI Dashboards",
              desc: "Interactive dashboards (Power BI, Tableau) for real-time decision intelligence.",
              icon: <FaChartPie />,
            },
            {
              title: "Predictive Modeling",
              desc: "Forecasting, churn prediction, anomaly detection & ML-powered insights.",
              icon: <FaChartLine />,
            },
            {
              title: "Data Engineering & Pipelines",
              desc: "ETL pipelines, data warehouses, workflow automation & big data architecture.",
              icon: <FaProjectDiagram />,
            },
          ].map((service, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.04, y: -6 }}
              className="p-10 bg-gradient-to-br from-white to-green-50 rounded-3xl 
              shadow-lg border border-gray-200 hover:border-green-600 
              transition-all duration-300"
            >
              <div className="text-4xl text-green-600 mb-5">{service.icon}</div>
              <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* =================== WHY CHOOSE US =================== */}
      <section className="py-24 bg-gradient-to-b from-[#f5f7ff] to-[#e8edff]">
  <div className="max-w-7xl mx-auto px-8 text-center">

    <h2 className="text-4xl md:text-5xl font-extrabold mb-6 
    bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-green-600">
      Why Choose AryahsWorld?
    </h2>

    <p className="text-gray-600 max-w-2xl mx-auto mb-16 text-lg leading-relaxed">
      Our data science team brings deep technical expertise, domain knowledge, 
      and engineering excellence — ensuring every solution delivers measurable impact.
    </p>

    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12">
      {[
        {
          icon: <FaChartLine className="text-blue-700 text-3xl" />,
          title: "Accurate Business Forecasting",
          desc: "Highly optimized ML models for revenue forecasting, churn prediction & risk analysis."
        },
        {
          icon: <FaDatabase className="text-green-600 text-3xl" />,
          title: "Enterprise-Level Data Systems",
          desc: "Scalable data lakes, warehouses & pipelines engineered for performance."
        },
        {
          icon: <FaBrain className="text-indigo-600 text-3xl" />,
          title: "Advanced ML Engineering",
          desc: "NLP, deep learning, optimization models & real-time ML deployment."
        },
        {
          icon: <FaChartPie className="text-purple-600 text-3xl" />,
          title: "Interactive BI Dashboards",
          desc: "Power BI, Tableau dashboards enabling clarity, visibility & intelligence."
        },
        {
          icon: <FaCogs className="text-orange-500 text-3xl" />,
          title: "Secure Data Workflows",
          desc: "End-to-end encrypted architecture with enterprise-grade compliance."
        },
        {
          icon: <FaProjectDiagram className="text-teal-600 text-3xl" />,
          title: "End-to-End Implementation",
          desc: "Raw data → ML → deployment → automation — handled by our experts."
        }
      ].map((item, i) => (
        <motion.div
          key={i}
          whileHover={{ y: -8, scale: 1.02 }}
          className="relative pt-12 p-8 bg-white rounded-3xl shadow-lg 
                     border border-gray-100 hover:shadow-2xl transition-all duration-300"
        >
          {/* Floating Icon Badge */}
          <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 
                          bg-white shadow-md rounded-xl p-3 border border-gray-200">
            {item.icon}
          </div>

          <h3 className="text-xl font-semibold text-gray-800 mb-3">{item.title}</h3>

          <p className="text-gray-600 text-sm leading-relaxed mb-6">
            {item.desc}
          </p>

          {/* Arrow Icon */}
          <div className="w-10 h-10 mx-auto flex items-center justify-center 
                          rounded-full border border-gray-300 text-gray-500">
            →
          </div>
        </motion.div>
      ))}
    </div>
  </div>
</section>


      {/* =================== WORKFLOW =================== */}
      <section className="bg-gradient-to-r from-green-50 to-blue-50 py-24 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-14">
          Our Data Science Workflow
        </h2>

        <div className="flex flex-col items-center gap-16">
          {[
            { icon: <FaDatabase />, text: "Data Audit & Requirement Mapping" },
            { icon: <FaCogs />, text: "Data Cleaning, Engineering & Pipeline Automation" },
            { icon: <FaBrain />, text: "ML Modeling, Evaluation & Optimization" },
            { icon: <FaRobot />, text: "Deployment, Monitoring & Automation" },
          ].map((step, index) => (
            <motion.div key={index} whileHover={{ scale: 1.05 }} className="relative group">
              <div className="bg-white px-14 py-6 rounded-2xl shadow-xl border 
              hover:shadow-2xl transition duration-300 flex items-center gap-6">
                <span className="text-4xl text-green-600">{step.icon}</span>
                <p className="text-lg font-medium text-gray-700">{step.text}</p>
              </div>

              {index < 3 && (
                <div className="absolute left-1/2 -bottom-12 w-1 h-14 
                bg-gradient-to-b from-green-600 to-blue-500 rounded-full"></div>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* =================== TECH STACK =================== */}
      <section className="py-24 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-10 text-gray-800">
          Technologies We Use
        </h2>

        <div className="flex flex-wrap justify-center gap-6 text-gray-700 max-w-5xl mx-auto">
          {[
            "Python", "Pandas", "NumPy", "Scikit-Learn", "TensorFlow",
            "PyTorch", "SQL", "Tableau", "Power BI", "Airflow",
            "AWS", "GCP", "Snowflake", "Docker"
          ].map((tech, i) => (
            <span
              key={i}
              className="px-6 py-2 bg-white border rounded-full 
              hover:bg-green-600 hover:text-white transition shadow-sm"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* =================== CTA =================== */}
      <section className="text-center py-28">
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800">
          Ready to Turn Your Data into Business Growth?
        </h2>

        <p className="mt-6 text-gray-600 max-w-xl mx-auto text-lg">
          Partner with AryahsWorld to build scalable, intelligent, and automated data-driven systems.
        </p>

        <a href="/contact">
          <button className="mt-12 px-16 py-5 text-xl font-semibold rounded-full 
            bg-gradient-to-r from-blue-700 to-green-600 text-white shadow-xl 
            hover:scale-110 transition-all">
            Start Your Data Journey
          </button>
        </a>
      </section>

      {/* =================== FOOTER =================== */}
      <footer className="text-center py-10 bg-white border-t text-gray-600 text-sm">
        © 2025 AryahsWorld — All Rights Reserved.
      </footer>
    </div>
  );
};

export default ServiceDataScience;

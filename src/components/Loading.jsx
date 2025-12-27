import React from "react";
import { motion } from "framer-motion";
import logo from "../assets/logo.png";

export default function LogoLoader() {
  return (
    <div className="relative flex items-center justify-center h-screen bg-[#FAFAF9] overflow-hidden">

      {/* Soft background depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(59,130,246,0.06),transparent_60%)]" />

      <div className="relative flex flex-col items-center">

        {/* Loader */}
        <div className="relative w-36 h-36 mb-10">

          {/* Subtle blue aura */}
          <motion.div
            className="absolute inset-[-16px] rounded-full blur-[60px]
            bg-[radial-gradient(circle,rgba(59,130,246,0.16),transparent_75%)]"
            animate={{ opacity: [0.3, 0.55, 0.3] }}
            transition={{ duration: 3, ease: "easeInOut", repeat: Infinity }}
          />

          {/* SINGLE FAST SCAN RING */}
          <svg className="absolute inset-0" viewBox="0 0 120 120">
            <defs>
              <linearGradient id="scanGradient">
                <stop offset="0%" stopColor="#2563EB" stopOpacity="0" />
                <stop offset="50%" stopColor="#2563EB" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
              </linearGradient>
            </defs>

            <motion.circle
              cx="60"
              cy="60"
              r="48"
              fill="none"
              stroke="url(#scanGradient)"
              strokeWidth="2.4"
              strokeDasharray="90 260"
              animate={{ strokeDashoffset: [0, -350] }}
              transition={{
                duration: 2,          // 🔥 FAST
                ease: "linear",       // smooth & premium
                repeat: Infinity,
              }}
            />
          </svg>

          {/* Logo */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2.5, ease: "easeInOut", repeat: Infinity }}
          >
            <img
              src={logo}
              alt="CareerGen AI"
              className="w-23 h-23 object-contain
              drop-shadow-[0_8px_22px_rgba(59,130,246,0.25)]"
            />
          </motion.div>
        </div>

        {/* Brand */}
        <h1 className="text-[30px] font-medium tracking-[0.02em] text-[#111827]">
          Career<span className="text-blue-600 font-semibold">Gen</span> AI
        </h1>

        <p className="mt-2 text-[13px] text-gray-500 tracking-wide">
          Intelligent Career Guidance Platform
        </p>

        {/* Dots */}
     <div className="mt-10 flex text-[20px] tracking-[0.35em] text-blue-700">
  <span>Shaping your future</span>
  {[0, 1, 2].map((i) => (
    <motion.span
      key={i}
      animate={{ opacity: [0, 1, 0] }}
      transition={{
        duration: 1.2,
        repeat: Infinity,
        delay: i * 0.25,
      }}
    >
      
     <span className="text-[25px]">.</span> 
    </motion.span>
  ))}
</div>

      </div>
    </div>
  );
}

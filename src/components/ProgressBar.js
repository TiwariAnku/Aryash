import React from "react";
import { motion } from "framer-motion";

export default function ProgressBar({ current, total }) {
  const pct = Math.round((current / total) * 100);
  return (
    <div className="w-full">
      <div className="text-sm mb-2 flex items-center justify-between">
        <div className="font-medium">Progress</div>
        <div className="text-xs text-slate-600">{pct}%</div>
      </div>
      <div className="bg-slate-200 h-2 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.6 }}
          className="h-2 rounded-full bg-gradient-to-r from-[#7dd3fc] to-[#60a5fa]"
        />
      </div>
    </div>
  );
}

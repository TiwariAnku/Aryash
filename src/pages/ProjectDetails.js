"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX } from "react-icons/fi";


const CreateProjectModal = ({ isOpen, onClose }) => {
  const [features, setFeatures] = useState([""]);
  const [tech, setTech] = useState([""]);

  const addFeature = () => setFeatures([...features, ""]);
  const addTech = () => setTech([...tech, ""]);

  const handleFeatureChange = (i, val) => {
    const updated = [...features];
    updated[i] = val;
    setFeatures(updated);
  };

  const handleTechChange = (i, val) => {
    const updated = [...tech];
    updated[i] = val;
    setTech(updated);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const project = {
      project_name: e.target.project_name.value,
      category: e.target.category.value,
      year: e.target.year.value,
      overview: e.target.overview.value,
      problem_statement: e.target.problem_statement.value,
      solution: e.target.solution.value,
      key_features: features,
      technologies_used: tech,
      img: e.target.image_url.value,
    };

    console.log("📌 New Project Data:", project);
    alert("Project created successfully!");

    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center 
                     bg-gradient-to-br from-indigo-900/80 via-purple-900/80 to-black/90 
                     backdrop-blur-md p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 40 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 40 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="relative w-full max-w-5xl bg-white/95 backdrop-blur-xl 
                       rounded-3xl shadow-2xl border border-gray-200 
                       overflow-hidden p-10 md:p-12"
          >
            {/* Gradient Background Accent */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.25 }}
              transition={{ delay: 0.5 }}
              className="absolute -top-24 -right-24 w-96 h-96 
                         bg-gradient-to-r from-purple-500 to-indigo-500 
                         rounded-full blur-3xl"
            ></motion.div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 bg-white/90 hover:bg-white 
                         text-gray-700 hover:text-indigo-600 shadow-lg p-2 
                         rounded-full transition-all z-10"
            >
              <FiX size={22} />
            </button>

            {/* Header */}
            <div className="text-center mb-10">
              <h2
                className="text-4xl md:text-5xl font-extrabold 
                           bg-gradient-to-r from-indigo-600 to-purple-600 
                           bg-clip-text text-transparent"
              >
                Create New Project
              </h2>

              <p className="text-gray-600 mt-2 text-lg">
                Add your complete project details here
              </p>
            </div>

            {/* FORM START */}
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* Project Name */}
              <div className="md:col-span-2">
                <label className="text-sm font-medium text-gray-700">Project Name</label>
                <input
                  name="project_name"
                  className="w-full mt-1 px-4 py-3 border rounded-lg bg-white/50 
                             focus:ring-2 focus:ring-indigo-400 transition"
                  placeholder="Enter project name"
                  required
                />
              </div>

              {/* Category */}
              <div>
                <label className="text-sm font-medium text-gray-700">Category</label>
                <select
                  name="category"
                  className="w-full mt-1 px-4 py-3 border rounded-lg bg-white/50 
                             text-gray-700 focus:ring-2 focus:ring-indigo-400"
                >
                  <option>AI & ML</option>
                  <option>Web Development</option>
                  <option>Mobile App</option>
                  <option>6G / Research</option>
                </select>
              </div>

              {/* Year */}
              <div>
                <label className="text-sm font-medium text-gray-700">Year</label>
                <input
                  name="year"
                  type="number"
                  defaultValue="2025"
                  className="w-full mt-1 px-4 py-3 border rounded-lg bg-white/50 
                             focus:ring-2 focus:ring-indigo-400"
                />
              </div>

              {/* Overview */}
              <div className="md:col-span-2">
                <label className="text-sm font-medium text-gray-700">Overview</label>
                <textarea
                  name="overview"
                  rows="3"
                  className="w-full mt-1 px-4 py-3 border rounded-lg bg-white/50 
                             focus:ring-2 focus:ring-indigo-400 resize-none"
                  placeholder="Brief project overview..."
                ></textarea>
              </div>

              {/* Problem Statement */}
              <div className="md:col-span-2">
                <label className="text-sm font-medium text-gray-700">Problem Statement</label>
                <textarea
                  name="problem_statement"
                  rows="3"
                  className="w-full mt-1 px-4 py-3 border rounded-lg bg-white/50"
                  placeholder="What problem does this solve?"
                ></textarea>
              </div>

              {/* Solution */}
              <div className="md:col-span-2">
                <label className="text-sm font-medium text-gray-700">Solution</label>
                <textarea
                  name="solution"
                  rows="3"
                  className="w-full mt-1 px-4 py-3 border rounded-lg bg-white/50"
                  placeholder="Explain your solution..."
                ></textarea>
              </div>

              {/* Key Features */}
              <div className="md:col-span-2">
                <label className="text-sm font-medium text-gray-700">Key Features</label>

                {features.map((f, i) => (
                  <input
                    key={i}
                    value={f}
                    onChange={(e) => handleFeatureChange(i, e.target.value)}
                    placeholder={`Feature ${i + 1}`}
                    className="w-full mt-2 px-4 py-3 border rounded-lg bg-white/50 
                               focus:ring-2 focus:ring-purple-400"
                  />
                ))}

                <button
                  type="button"
                  onClick={addFeature}
                  className="mt-3 px-4 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700"
                >
                  + Add Feature
                </button>
              </div>

              {/* Technologies */}
              <div className="md:col-span-2">
                <label className="text-sm font-medium text-gray-700">Technologies Used</label>

                {tech.map((t, i) => (
                  <input
                    key={i}
                    value={t}
                    onChange={(e) => handleTechChange(i, e.target.value)}
                    placeholder={`Tech ${i + 1}`}
                    className="w-full mt-2 px-4 py-3 border rounded-lg bg-white/50 
                               focus:ring-2 focus:ring-pink-400"
                  />
                ))}

                <button
                  type="button"
                  onClick={addTech}
                  className="mt-3 px-4 py-2 bg-purple-600 text-white rounded-lg shadow hover:bg-purple-700"
                >
                  + Add Technology
                </button>
              </div>

              {/* Image URL */}
              <div className="md:col-span-2">
                <label className="text-sm font-medium text-gray-700">Image URL</label>
                <input
                  name="image_url"
                  className="w-full mt-1 px-4 py-3 border rounded-lg bg-white/50"
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              {/* Save Button */}
              <div className="md:col-span-2 mt-4">
                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 
                             text-white text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl"
                >
                  Save Project
                </button>
              </div>

            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CreateProjectModal;

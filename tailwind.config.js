// tailwind.config.js
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],  // Update with paths to your files
  theme: {
    extend: {
      colors: {
        brandPrimary: "#2596be",  // Replace with the hex color from your reference image
        brandSecondary: "#ff8c52", // Accent color
        brandBackground: "#F1F5F9", // Background color
        brandText: "#333333",      // Text color
        brandDarkBlue: "#003366",  // Dark blue color for buttons or headers
      },
    },
  },
  plugins: [],
};

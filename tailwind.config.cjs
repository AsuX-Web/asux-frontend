/** @type {import('tailwindcss').Config} */
module.exports = {
  // 👇 NOTICE THE ADDITION OF "./src" HERE
  content: [
    "./src/app/**/*.{js,jsx,ts,tsx}",
    "./src/components/**/*.{js,jsx,ts,tsx}",
    
    // If you have a pages folder inside src, add this too:
    // "./src/pages/**/*.{js,jsx,ts,tsx}", 
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#0B1120", 
          surface: "#1E293B", 
          border: "#334155", 
          primary: "#3B82F6", 
          accent: "#0EA5E9", 
          teal: "#2DD4BF", 
          text: "#F8FAFC", 
          muted: "#94A3B8", 
        },
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        heading: ["Plus Jakarta Sans", "sans-serif"],
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(circle at center, rgba(59, 130, 246, 0.15) 0%, rgba(11, 17, 32, 0) 70%)",
        "card-gradient":
          "linear-gradient(180deg, rgba(30, 41, 59, 0.7) 0%, rgba(30, 41, 59, 1) 100%)",
      },
      boxShadow: {
        "glow-blue": "0 0 20px rgba(59, 130, 246, 0.15)",
        "glow-card":
          "0 0 0 1px rgba(255, 255, 255, 0.05), 0 4px 20px rgba(0, 0, 0, 0.3)",
      },
    },
  },
  plugins: [],
};

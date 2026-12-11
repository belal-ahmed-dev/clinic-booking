/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        clinic: {
          50: "#eaf4f2",
          100: "#d3e8e4",
          500: "#12796c",
          600: "#0d6e63",
          700: "#0a544c",
          900: "#083a34"
        },
        sand: {
          50: "#fbf9f5",
          100: "#f5f1e9",
          200: "#e8e1d5"
        }
      },
      fontFamily: {
        sans: ["Tajawal", "Segoe UI", "system-ui", "sans-serif"]
      },
      boxShadow: {
        card: "0 18px 40px -28px rgba(8, 58, 52, 0.55)"
      }
    }
  },
  plugins: []
};

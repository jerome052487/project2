import { useState } from "react";

export default function ThemeToggle() {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="fixed bottom-5 right-5 p-3 rounded-full bg-indigo-500 text-white shadow-lg hover:bg-indigo-600"
    >
      {darkMode ? "🌙" : "☀️"}
    </button>
  );
}

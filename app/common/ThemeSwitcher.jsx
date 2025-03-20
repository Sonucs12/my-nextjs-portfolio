"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaDesktop, FaSun, FaMoon } from "react-icons/fa";

const ThemeSwitcher = () => {
  const [theme, setTheme] = useState(() => {
    // Default to "dark" if no saved preference
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") || "dark";
    }
    return "dark"; // Ensure SSR default
  });

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true); // Ensure component is mounted before accessing browser APIs

    const savedTheme = localStorage.getItem("theme") || "dark"; // Default to dark
    setTheme(savedTheme);
  }, []);

  useEffect(() => {
    if (!mounted) return; // Prevent running on SSR

    const html = document.documentElement;
    const appliedTheme =
      theme === "system"
        ? window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"
        : theme;

    html.classList.toggle("dark", appliedTheme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme, mounted]);

  const toggleTheme = () => {
    setTheme((prevTheme) =>
      prevTheme === "system"
        ? "light"
        : prevTheme === "light"
        ? "dark"
        : "system"
    );
  };

  const Icon =
    theme === "system" ? FaDesktop : theme === "light" ? FaSun : FaMoon;

  return (
    <motion.button
      onClick={toggleTheme}
      whileTap={{ scale: 0.9 }}
      transition={{ type: "spring", stiffness: 300, damping: 15 }}
      className="flex items-center justify-center p-1.5 rounded-full text-gray-950 dark:text-white 
                 bg-gray-300 dark:bg-gray-800 border-2 border-gray-400 dark:border-gray-500 
                 transition-all duration-400 cursor-pointer"
    >
      {mounted ? (
        <motion.div
          key={theme}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ type: "spring", stiffness: 200, damping: 10 }}
        >
          <Icon className="w-4 h-4" />
        </motion.div>
      ) : (
        <div className="w-4 h-4" /> // Placeholder to prevent content shift
      )}
    </motion.button>
  );
};

export default ThemeSwitcher;

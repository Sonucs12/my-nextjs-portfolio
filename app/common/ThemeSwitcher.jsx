"use client"; // Ensures this runs only on the client in Next.js

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaDesktop, FaSun, FaMoon } from "react-icons/fa";

const ThemeSwitcher = () => {
  const [theme, setTheme] = useState("system");
  const [mounted, setMounted] = useState(false); // Ensure client-side rendering

  useEffect(() => {
    setMounted(true); // Avoid SSR issues

    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  useEffect(() => {
    if (!mounted) return; // Prevent execution on the server

    const html = document.documentElement;

    if (theme === "dark") {
      html.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else if (theme === "light") {
      html.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      localStorage.removeItem("theme");
      if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
        html.classList.add("dark");
      } else {
        html.classList.remove("dark");
      }
    }
  }, [theme, mounted]);

  const toggleTheme = () => {
    setTheme((prevTheme) =>
      prevTheme === "system" ? "light" : prevTheme === "light" ? "dark" : "system"
    );
  };

  const Icon = theme === "system" ? FaDesktop : theme === "light" ? FaSun : FaMoon;

  return (
    <motion.button
      onClick={toggleTheme}
      whileTap={{ scale: 0.9 }}
      transition={{ type: "spring", stiffness: 300, damping: 15 }}
      className="flex items-center justify-center p-1.5 rounded-full text-gray-950 dark:text-white 
                 bg-gray-300 dark:bg-gray-800 dark:border-gray-500 border-2 transition-all duration-400 cursor-pointer"
    >
      {mounted && ( // Ensures no hydration mismatch in Next.js
        <motion.div
          key={theme} 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ type: "spring", stiffness: 200, damping: 10 }}
        >
          <Icon className="w-4 h-4" />
        </motion.div>
      )}
    </motion.button>
  );
};

export default ThemeSwitcher;

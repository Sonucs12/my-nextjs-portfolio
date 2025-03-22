"use client";

import { useState, useEffect, useLayoutEffect } from "react";
import { motion } from "framer-motion";
import { FaDesktop, FaSun, FaMoon } from "react-icons/fa";

const ThemeSwitcher = () => {
  const [theme, setTheme] = useState("dark");
  const [mounted, setMounted] = useState(false);

  useLayoutEffect(() => {
    if (typeof window === "undefined") return;

    const savedTheme = localStorage.getItem("theme") || "dark";
    setTheme(savedTheme);
    applyTheme(savedTheme);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    applyTheme(theme);
  }, [theme, mounted]);

  const applyTheme = (selectedTheme) => {
    const html = document.documentElement;
    let appliedTheme = selectedTheme;

    if (selectedTheme === "system") {
      appliedTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    }

    html.classList.toggle("dark", appliedTheme === "dark");
    localStorage.setItem("theme", selectedTheme);
  };

  const toggleTheme = () => {
    setTheme((prevTheme) =>
      prevTheme === "dark" ? "light" : prevTheme === "light" ? "system" : "dark"
    );
  };

  const Icon =
    theme === "dark" ? FaMoon : theme === "light" ? FaSun : FaDesktop;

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
        <div className="w-4 h-4" />
      )}
    </motion.button>
  );
};

export default ThemeSwitcher;

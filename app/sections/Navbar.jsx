"use client";

import { useState, useEffect } from "react";
import { Link as ScrollLink } from "react-scroll";
import { FaBars, FaTimes } from "react-icons/fa";
import ThemeSwitcher from "../common/ThemeSwitcher";

import Image from "next/image";

const Header = ({ menuItems, logoDetails }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const scrollThreshold = 50;

  useEffect(() => {
    if (typeof window === "undefined") return;

    let timeout;
    const handleScroll = () => {
      if (timeout) return;
      timeout = setTimeout(() => {
        if (window.scrollY > lastScrollY && window.scrollY > scrollThreshold) {
          setIsVisible(false);
        } else {
          setIsVisible(true);
        }
        setLastScrollY(window.scrollY);
        timeout = null;
      }, 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <header
      className={`rounded-4xl border-1 border-black font-medium 
      dark:border-gray-100/50 dark:text-white text-gray-900 fixed top-5 
      left-1/2 transform -translate-x-1/2 transition-opacity duration-300 w-[85%] 
      flex justify-center items-center flex-col overflow-hidden md:p-2 bg-white/10 
      dark:bg-black/50 backdrop-blur-lg shadow-2xl shadow-blue-500/50 z-80 
      ${isVisible ? "opacity-100" : "opacity-0"}`}
    >
      <div className="md:px-6 px-3 py-3 flex items-center flex-row justify-between w-full">
        <ScrollLink
          to={logoDetails.to}
          smooth={true}
          duration={500}
          className="inline-flex items-center space-x-2 cursor-pointer"
        >
          <Image
            src={logoDetails.logoIcon}
            alt="Logo"
            width={32}
            height={32}
            className="rounded-full"
            priority
          />
          <h1 className="text-1xl text-blue-400">{logoDetails.logoName}</h1>
        </ScrollLink>

        <nav className="hidden md:flex space-x-6">
          {menuItems.map((item, index) => (
            <ScrollLink
              key={index}
              to={item.to}
              smooth={true}
              offset={-80}
              duration={500}
              className="hover:text-blue-400 transition duration-300 cursor-pointer"
            >
              {item.label}
            </ScrollLink>
          ))}
        </nav>

        <div className="flex justify-end items-center w-full md:w-auto">
          <ThemeSwitcher />
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden ml-2 text-xl"
        >
          {isOpen ? (
            <FaTimes className="w-5 h-5" />
          ) : (
            <FaBars className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <nav
        className={`md:hidden text-center transition-all duration-500 ${
          isOpen
            ? "max-h-screen opacity-100 py-4"
            : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        {menuItems.map((item, index) => (
          <ScrollLink
            key={index}
            to={item.to}
            smooth={true}
            offset={-80}
            duration={500}
            onClick={() => setIsOpen(false)}
            className="block py-2 hover:text-blue-400 transition duration-300 cursor-pointer"
          >
            {item.label}
          </ScrollLink>
        ))}
      </nav>
    </header>
  );
};

export default Header;

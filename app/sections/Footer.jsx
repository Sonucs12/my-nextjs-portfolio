"use client";

import Link from "next/link";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#111] text-gray-400 text-center py-6 text-xs">
      {/* Social Links */}
      <div className="flex justify-center space-x-6 mb-3">
        <Link href="https://github.com/Sonucs12" target="_blank">
          <FaGithub className="text-2xl hover:text-white transition duration-300" />
        </Link>
        <Link
          href="https://www.linkedin.com/in/sonu-kumar-15b6b3239/"
          target="_blank"
        >
          <FaLinkedin className="text-2xl hover:text-blue-400 transition duration-300" />
        </Link>
      </div>

      {/* Footer Text */}
      <p>
        Designed & developed by <span className="text-blue-500">♥</span> Sonu
      </p>
      <p>© Sonu's Portfolio 2025</p>
      <p>Built with Next.js, Tailwind CSS & Framer Motion</p>
    </footer>
  );
};

export default Footer;

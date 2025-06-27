"use client";

import { motion } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import {
  FaWhatsapp,
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";
import { AiOutlineMail } from "react-icons/ai";

const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    Icon: FaLinkedin,
    href: "https://www.linkedin.com/in/sonu-kumar-15b6b3239/",
    bgColor: "#0077B5",
    label: "Connect on LinkedIn",
  },
  {
    name: "GitHub",
    Icon: FaGithub,
    href: "https://github.com/Sonucs12",
    bgColor: "#333",
    label: "Follow on GitHub",
  },
  {
    name: "WhatsApp",
    Icon: FaWhatsapp,
    href: "https://wa.me/7520382724",
    bgColor: "#25D366",
    label: "Message on WhatsApp",
  },
  {
    name: "Email",
    Icon: AiOutlineMail,
    href: "mailto:your-email@gmail.com",
    bgColor: "#EA4335",
    label: "Send an Email",
  },
  {
    name: "Instagram",
    Icon: FaInstagram,
    href: "https://www.instagram.com/sonu_cs12?igsh=MWtpY3Z5YXA5OG9yeg==",
    bgColor: "#E1306C",
    label: "Follow on Instagram",
  },
  {
    name: "YouTube",
    Icon: FaYoutube,
    href: "https://www.youtube.com/@Codingsuno-g4l",
    bgColor: "#FF0000",
    label: "Subscribe on YouTube",
  },
];

const ContactInfo = () => {
  const [selectedSocial, setSelectedSocial] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: "easeOut",
      },
    }),
  };

  const headingVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section 
      ref={sectionRef}
      className="py-12 px-4 md:px-8 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          variants={headingVariants}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800 dark:text-white">
            Let's Connect
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            I'm always open to new opportunities, collaborations, and conversations. 
            Feel free to reach out through any of these platforms.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SOCIAL_LINKS.map((social, i) => (
            <motion.div
              key={social.name}
              custom={i}
              initial="hidden"
              animate={isVisible ? "visible" : "hidden"}
              variants={cardVariants}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
              onMouseEnter={() => setSelectedSocial(social.name)}
              onMouseLeave={() => setSelectedSocial(null)}
            >
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center p-6 h-full"
                aria-label={social.label}
              >
                <div 
                  className="w-12 h-12 flex items-center justify-center rounded-full mr-4 transition-all duration-300"
                  style={{ 
                    backgroundColor: selectedSocial === social.name 
                      ? social.bgColor 
                      : "rgba(0,0,0,0.05)",
                    color: selectedSocial === social.name 
                      ? "white" 
                      : social.bgColor
                  }}
                >
                  <social.Icon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800 dark:text-white">
                    {social.name}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    {social.label}
                  </p>
                </div>
              </a>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1, transition: { delay: 0.8 } } : { opacity: 0 }}
          className="mt-12 text-center p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md mx-auto max-w-2xl"
        >
          <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-white">
            Direct Contact
          </h3>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Prefer to discuss your project directly? Feel free to reach out:
          </p>
          <a 
            href="mailto:your-email@gmail.com" 
            className="inline-block px-6 py-3 text-white font-medium rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 transition-all duration-300"
          >
            Get In Touch
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactInfo;
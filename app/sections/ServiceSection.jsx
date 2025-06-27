"use client";

import { useState, useEffect, useRef, useCallback, memo } from "react";
import Link from "next/link";
import { db } from "../../lib/firebaseConfig";
import { collection, getDocs } from "firebase/firestore";
import { motion } from "framer-motion";
import { FaCode, FaPaintBrush, FaSearch } from "react-icons/fa";
import { Star, ArrowRight, Quote } from "lucide-react";
import HeadingAnimation from "../animations/HeadingAnimation";

const SERVICES = [
  {
    title: "Web Development",
    desc: "Custom websites using React, Tailwind, and more.",
    icon: <FaCode className="h-8 w-8 text-blue-600" />,
    color: "from-blue-500 to-blue-600",
  },
  {
    title: "UI/UX Design",
    desc: "Modern, responsive, and accessible UI designs.",
    icon: <FaPaintBrush className="h-8 w-8 text-purple-600" />,
    color: "from-purple-500 to-purple-600",
  },
  {
    title: "SEO Optimization",
    desc: "Improve your site's ranking with SEO best practices.",
    icon: <FaSearch className="h-8 w-8 text-green-600" />,
    color: "from-green-500 to-green-600",
  },
];

const ServiceCard = memo(({ service, index }) => (
  <motion.div
    key={index}
    whileInView={{ opacity: 1, y: 0 }}
    initial={{ opacity: 0, y: 20 }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    viewport={{ once: true, amount: 0.1 }}
    className="group relative overflow-hidden rounded-xl shadow-lg bg-white dark:bg-gray-800 hover:shadow-xl transition-all duration-300"
  >
    <div className={`h-2 w-full bg-gradient-to-r ${service.color}`} />
    <div className="p-6 md:p-8">
      <div className="flex items-center mb-4">
        <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${service.color} flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform duration-300`}>
          {service.icon}
        </div>
        <h3 className="text-xl font-bold ml-4 text-gray-800 dark:text-white">{service.title}</h3>
      </div>
      <p className="text-gray-600 dark:text-gray-300 mb-4 md:text-md text-sm">
        {service.desc}
      </p>
      <div className="flex justify-end">
        <Link href={`/services/${service.title.toLowerCase().replace(/\s+/g, '-')}`} className="inline-flex items-center text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 group-hover:translate-x-1 transition-transform duration-300">
          Learn more <ArrowRight className="ml-1 h-4 w-4" />
        </Link>
      </div>
    </div>
  </motion.div>
));

const FeedbackCard = memo(({ feedback }) => (
  <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 relative">
    <Quote className="absolute text-gray-200 dark:text-gray-700 h-12 w-12 -top-4 -left-4 opacity-50" />
    <div className="flex items-center mb-4">
      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold shadow-md">
        {feedback.name ? feedback.name.charAt(0).toUpperCase() : "U"}
      </div>
      <div className="ml-4">
        <h4 className="text-lg font-semibold text-gray-800 dark:text-white">{feedback.name}</h4>
        <div className="flex text-yellow-500 gap-0.5">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={14}
              className={
                i < feedback.rating
                  ? "fill-yellow-500 text-yellow-500"
                  : "text-gray-300 dark:text-gray-600"
              }
            />
          ))}
        </div>
      </div>
    </div>
    <p className="text-gray-600 dark:text-gray-300 italic text-sm mt-2 pl-4 border-l-2 border-gray-200 dark:border-gray-700">
      "{feedback.message}"
    </p>
  </div>
));

const ServiceSection = () => {
  const [feedbackList, setFeedbackList] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const feedbackRef = useRef(null);

  const fetchFeedback = useCallback(async () => {
    const querySnapshot = await getDocs(collection(db, "feedback"));
    setFeedbackList(querySnapshot.docs.map((doc) => doc.data()));
  }, []);

  useEffect(() => {
    fetchFeedback();
  }, [fetchFeedback]);

  useEffect(() => {
    if (feedbackList.length <= 1 || isHovering) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % feedbackList.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [feedbackList.length, isHovering]);

  const handleDotClick = useCallback((index) => {
    setCurrentIndex(index);
  }, []);

  return (
    <div
      id="service"
      className="bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white py-16 px-4 md:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <HeadingAnimation className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-2">Our Services</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="md:text-lg text-sm text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            We build amazing front-end projects using modern technologies to help your business grow and succeed.
          </p>
        </HeadingAnimation>

        <motion.div
          whileInView={{ opacity: 1 }}
          initial={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {SERVICES.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </motion.div>

        <motion.div
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mt-24"
        >
          <HeadingAnimation>
            <div className="text-center mb-12">
              <h3 className="text-2xl md:text-3xl font-bold mb-2">Client Testimonials</h3>
              <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Don't just take our word for it. See what our clients have to say about our services.
              </p>
            </div>
          </HeadingAnimation>

          {feedbackList.length > 0 ? (
            <div 
              className="relative overflow-hidden"
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
            >
              <div className="max-w-3xl mx-auto">
                <motion.div
                  ref={feedbackRef}
                  animate={{ x: `-${currentIndex * 100}%` }}
                  transition={{ ease: "easeInOut", duration: 0.5 }}
                  className="flex"
                >
                  {feedbackList.map((fb, index) => (
                    <motion.div
                      key={index}
                      className="min-w-full px-4"
                    >
                      <FeedbackCard feedback={fb} />
                    </motion.div>
                  ))}
                </motion.div>
              </div>

              {feedbackList.length > 1 && (
                <div className="flex justify-center mt-8 space-x-3">
                  {feedbackList.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => handleDotClick(index)}
                      className={`h-3 w-3 rounded-full transition-all duration-300 ${
                        currentIndex === index
                          ? "bg-blue-600 scale-125"
                          : "bg-gray-300 dark:bg-gray-600 hover:bg-blue-400 dark:hover:bg-blue-700"
                      }`}
                      aria-label={`View feedback ${index + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>
          ) : (
            <motion.div className="p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg text-center max-w-md mx-auto">
              <Quote className="h-12 w-12 mx-auto text-gray-200 dark:text-gray-700 mb-4" />
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                No feedback yet. Be the first to share your experience with our services!
              </p>
            </motion.div>
          )}
        </motion.div>

        <div className="text-center mt-16">
          <Link href="/feedback">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Share Your Feedback
            </motion.button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ServiceSection;
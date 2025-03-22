import { motion } from "framer-motion";

const HeadingAnimation = ({ children, className }) => {
  return (
    <motion.div
      whileInView={{ opacity: 1, y: 0 }}
      initial={{ opacity: 0, y: -30 }}
      transition={{ type: "spring", stiffness: 30, damping: 5, duration: 1 }}
      viewport={{ once: true }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default HeadingAnimation;

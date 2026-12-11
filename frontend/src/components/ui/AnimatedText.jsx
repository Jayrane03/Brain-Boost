import { motion } from "framer-motion";

export const BlurText = ({ text = "", className = "", delay = 0.06 }) => {
  const words = text.split(" ");
  return (
    <span className={className} style={{ display: "inline-flex", flexWrap: "wrap", gap: "0.32em" }}>
      {words.map((word, idx) => (
        <motion.span
          key={idx}
          initial={{ filter: "blur(10px)", opacity: 0, y: 14 }}
          animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: idx * delay, ease: "easeOut" }}
          style={{ display: "inline-block" }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
};

export const ShinyText = ({ children, className = "" }) => (
  <span className={`bb-shiny-text ${className}`}>{children}</span>
);

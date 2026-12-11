import { useRef, useState } from "react";
import { motion } from "framer-motion";

const TiltedCard = ({
  children,
  className = "",
  maxTilt = 12,
  scale = 1.02,
  style = {},
}) => {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false });

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - py) * maxTilt * 2,
      rotateY: (px - 0.5) * maxTilt * 2,
      glareX: px * 100,
      glareY: py * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false });
  };

  return (
    <div style={{ perspective: "1100px" }} className={className}>
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{
          rotateX: tilt.rotateX,
          rotateY: tilt.rotateY,
          scale: tilt.active ? scale : 1,
        }}
        transition={{ type: "spring", stiffness: 260, damping: 20, mass: 0.6 }}
        style={{
          transformStyle: "preserve-3d",
          position: "relative",
          borderRadius: "16px",
          ...style,
        }}
      >
        {children}
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "inherit",
            pointerEvents: "none",
            opacity: tilt.active ? 1 : 0,
            transition: "opacity 0.25s ease",
            background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(126, 236, 109, 0.2), transparent 58%)`,
          }}
        />
      </motion.div>
    </div>
  );
};

export default TiltedCard;

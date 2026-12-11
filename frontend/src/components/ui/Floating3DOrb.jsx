import { motion } from "framer-motion";

const FACES = [
  { label: "</>", transform: "rotateY(0deg) translateZ(34px)" },
  { label: "{ }", transform: "rotateY(90deg) translateZ(34px)" },
  { label: "AI", transform: "rotateY(180deg) translateZ(34px)" },
  { label: "DB", transform: "rotateY(-90deg) translateZ(34px)" },
  { label: "JS", transform: "rotateX(90deg) translateZ(34px)" },
  { label: "3D", transform: "rotateX(-90deg) translateZ(34px)" },
];

const Floating3DOrb = ({ size = 68 }) => (
  <div className="bb-3d-stage" style={{ width: size, height: size, perspective: "700px" }}>
    <motion.div
      animate={{ rotateX: [18, 378], rotateY: [25, 385] }}
      transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
        transformStyle: "preserve-3d",
      }}
    >
      {FACES.map((face, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "10px",
            border: "1px solid rgba(126, 236, 109, 0.65)",
            background: "rgba(18, 28, 20, 0.72)",
            backdropFilter: "blur(6px)",
            color: "#7eec6d",
            fontWeight: 700,
            fontSize: "15px",
            boxShadow: "inset 0 0 14px rgba(126, 236, 109, 0.22)",
            transform: face.transform,
          }}
        >
          {face.label}
        </div>
      ))}
    </motion.div>
  </div>
);

export default Floating3DOrb;

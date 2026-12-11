import { motion } from "framer-motion";
import { FiCpu, FiUsers, FiCode } from "react-icons/fi";
import SpotlightCard from "../ui/SpotlightCard";
import { ShinyText } from "../ui/AnimatedText";

const FEATURES = [
  {
    icon: <FiCpu />,
    title: "XP-Tracked Learning",
    description:
      "Structured syllabi, lesson completion milestones, daily streaks, and personal dashboards.",
  },
  {
    icon: <FiUsers />,
    title: "Dynamic Code Rooms",
    description:
      "Spin up public or passcode-locked rooms with real-time CodeMirror sync and MongoDB chat.",
  },
  {
    icon: <FiCode />,
    title: "Shared Notes & Labs",
    description:
      "Run JavaScript & HTML/CSS live in-browser and publish collaborative notes to the Notes Hub.",
  },
];

const FeatureSection = () => (
  <section id="features" style={{ padding: "48px 0" }}>
    <div className="bb-container">
      <h2 style={{ textAlign: "center", fontSize: "1.9rem", fontWeight: 700, marginBottom: 32 }}>
        Platform <ShinyText>Features</ShinyText>
      </h2>
      <div className="bb-grid-3">
        {FEATURES.map((feat, i) => (
          <motion.div
            key={feat.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
          >
            <SpotlightCard style={{ padding: "28px 22px", textAlign: "center", height: "100%" }}>
              <div
                style={{
                  width: 56,
                  height: 56,
                  margin: "0 auto 16px",
                  borderRadius: 14,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 24,
                  color: "var(--primary)",
                  background: "rgba(126, 236, 109, 0.12)",
                  border: "1px solid var(--border)",
                }}
              >
                {feat.icon}
              </div>
              <h3 style={{ margin: "0 0 8px", fontSize: "1.15rem" }}>{feat.title}</h3>
              <p style={{ margin: 0, fontSize: "0.86rem", color: "var(--muted-fg)", lineHeight: 1.65 }}>
                {feat.description}
              </p>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default FeatureSection;

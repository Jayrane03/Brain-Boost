import { motion } from "framer-motion";
import AboutImg from "/Images/stud.jpg";
import FeatureSection from "./feature";
import TiltedCard from "../ui/TiltedCard";
import { ShinyText } from "../ui/AnimatedText";

const About = () => (
  <>
    <section id="about" style={{ padding: "56px 0" }}>
      <div className="bb-container">
        <h2 style={{ textAlign: "center", fontSize: "1.9rem", fontWeight: 700, marginBottom: 34 }}>
          About <ShinyText>BrainBoost</ShinyText>
        </h2>
        <div className="bb-grid-2" style={{ alignItems: "center", gap: 40 }}>
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <h3 style={{ color: "var(--primary)", fontSize: "1.55rem", marginBottom: 14 }}>
              Coaching Built for Modern Builders
            </h3>
            <p style={{ color: "var(--muted-fg)", lineHeight: 1.75 }}>
              BrainBoost brings structured courses, peer study rooms, and shared study notes together
              into one cohesive platform so learners turn theory into real code.
            </p>
            <p style={{ color: "var(--muted-fg)", lineHeight: 1.75 }}>
              <span style={{ color: "var(--primary)", fontWeight: 600 }}>
                With live collaborative editors, instant JS/HTML execution, and progress-tracked lessons,
              </span>{" "}
              students and instructors learn faster side by side.
            </p>
          </motion.div>
          <motion.div
            style={{ display: "flex", justifyContent: "center" }}
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <TiltedCard maxTilt={10}>
              <img
                src={AboutImg}
                alt="Students studying"
                style={{ width: "min(360px, 85vw)", borderRadius: 16, border: "1px solid var(--border)" }}
              />
            </TiltedCard>
          </motion.div>
        </div>
      </div>
    </section>
    <FeatureSection />
  </>
);

export default About;

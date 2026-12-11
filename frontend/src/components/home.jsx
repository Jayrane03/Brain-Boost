import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Typed from "typed.js";
import CustomNav from "./Header/nav";
import Course from "../components/Course/course";
import Footer from "./Footer/footer";
import About from "./Course/about";
import AuroraCanvas from "./ui/AuroraCanvas";
import TiltedCard from "./ui/TiltedCard";
import Floating3DOrb from "./ui/Floating3DOrb";
import { BlurText, ShinyText } from "./ui/AnimatedText";
import { Badge, Button } from "./ui/shadcn/primitives";
import box1Img from "/Images/box_1.png";
import box2Img from "/Images/box_2.png";
import stdImg from "/Images/std.png";
import { apiFetch } from "../utils/api";

const Home = () => {
  const navigate = useNavigate();
  const [userData, setUserData] = useState({ firstName: "", lastName: "", email: "" });

  useEffect(() => {
    if (!localStorage.getItem("authToken")) return navigate("/");

    apiFetch("/profile")
      .then((user) =>
        setUserData({
          firstName: user.firstName || "Learner",
          lastName: user.lastName || "",
          email: user.email || "",
        })
      )
      .catch((err) => {
        if (err.status === 401) {
          localStorage.removeItem("authToken");
          navigate("/");
        }
      });

    const typingEffect = new Typed(".multitext", {
      strings: [
        "Your AI-Era Learning Companion",
        "Code Together in Real-Time Rooms",
        "Master Full-Stack, AI & DSA",
      ],
      typeSpeed: 75,
      backSpeed: 45,
      backDelay: 1500,
      loop: true,
    });
    return () => typingEffect.destroy();
  }, [navigate]);

  return (
    <div className="bb-page">
      <CustomNav />
      <section className="bb-hero-shell">
        <AuroraCanvas density={42} />
        <div className="bb-container">
          <div className="bb-hero-grid">
            <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.55 }}>
              <Badge variant="green">✨ Interactive Education + Live Code Rooms</Badge>
              <div style={{ marginTop: 12, fontSize: "1.15rem", fontWeight: 700 }}>
                Brain<ShinyText>BOOST</ShinyText>
              </div>
              <h1 className="bb-hero-title">
                <BlurText text="Learn Smarter." />{" "}
                <span className="multitext" style={{ color: "var(--primary)" }} />
              </h1>
              <p style={{ color: "var(--muted-fg)", lineHeight: 1.75, marginBottom: 22 }}>
                Welcome back,{" "}
                <strong style={{ color: "var(--primary)" }}>
                  {(userData.firstName || "LEARNER").toUpperCase()}!
                </strong>{" "}
                Explore structured courses, earn XP, share study notes, and{" "}
                <span style={{ color: "var(--primary)", fontWeight: 600 }}>
                  collaborate inside live Code Rooms with real-time chat.
                </span>
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <Button onClick={() => document.getElementById("courses")?.scrollIntoView({ behavior: "smooth" })}>
                  Explore Courses
                </Button>
                <Link to="/room">
                  <Button variant="outline">Launch Code Room →</Button>
                </Link>
              </div>
            </motion.div>

            <motion.div className="bb-hero-visual" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.65 }}>
              <div style={{ position: "absolute", top: "4%", left: "6%", zIndex: 4 }}>
                <Floating3DOrb size={60} />
              </div>
              <div className="bb-float-pill" style={{ top: "10%", right: "2%" }}>
                <img src={box1Img} alt="Courses" />
                <span>Interactive Courses</span>
              </div>
              <div className="bb-float-pill" style={{ bottom: "12%", left: "2%" }}>
                <img src={box2Img} alt="Code Rooms" />
                <span>Live Code Rooms</span>
              </div>
              <TiltedCard maxTilt={11}>
                <img src={stdImg} alt="Student" className="bb-hero-img" />
              </TiltedCard>
            </motion.div>
          </div>
        </div>
      </section>

      <About />
      <div id="courses"><Course /></div>
      <Footer />
    </div>
  );
};

export default Home;

import { useEffect, useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import ContactForm from "./contact";
import BASE_URL from "../../services";
import { FALLBACK_COURSES } from "../../data/fallbackCourses";
import TiltedCard from "../ui/TiltedCard";
import { ShinyText } from "../ui/AnimatedText";
import { Badge, Button, Card, Input, Select, Spinner } from "../ui/shadcn/primitives";

const CATEGORIES = ["All", "Web Development", "Design", "Backend & Systems", "AI & ML", "Blockchain"];

const Course = () => {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLevel, setSelectedLevel] = useState("All");

  useEffect(() => {
    if (!localStorage.getItem("authToken")) return navigate("/");
    fetch(`${BASE_URL}/api/courses`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("Failed"))))
      .then((data) => setCourses(Array.isArray(data) && data.length > 0 ? data : FALLBACK_COURSES))
      .catch(() => setCourses(FALLBACK_COURSES))
      .finally(() => setLoading(false));
  }, [navigate]);

  const filteredCourses = useMemo(() => {
    return courses.filter((c) => {
      const matchCat = selectedCategory === "All" || c.category === selectedCategory;
      const matchLevel = selectedLevel === "All" || c.level === selectedLevel;
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q || c.title?.toLowerCase().includes(q) || c.description?.toLowerCase().includes(q) || c.category?.toLowerCase().includes(q);
      return matchCat && matchLevel && matchSearch;
    });
  }, [courses, selectedCategory, selectedLevel, search]);

  return (
    <>
      <section id="course" style={{ padding: "56px 0" }}>
        <div className="bb-container">
          <h2 style={{ textAlign: "center", fontSize: "1.9rem", fontWeight: 700, marginBottom: 28 }}>
            Courses <ShinyText>We Provide</ShinyText>
          </h2>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
            <div style={{ position: "relative", flex: "1 1 260px", maxWidth: 360 }}>
              <FiSearch style={{ position: "absolute", left: 12, top: 11, color: "var(--muted-fg)" }} />
              <Input style={{ paddingLeft: 36 }} placeholder="Search courses..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <Select style={{ width: 170 }} value={selectedLevel} onChange={(e) => setSelectedLevel(e.target.value)}>
              <option value="All">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </Select>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", marginBottom: 28 }}>
            {CATEGORIES.map((cat) => (
              <Button
                key={cat}
                size="sm"
                variant={selectedCategory === cat ? "primary" : "secondary"}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </Button>
            ))}
          </div>

          {loading ? (
            <Spinner />
          ) : filteredCourses.length === 0 ? (
            <div style={{ textAlign: "center", padding: "36px 0", color: "var(--muted-fg)" }}>
              No courses match your search filters.
            </div>
          ) : (
            <div className="bb-grid-3">
              {filteredCourses.map((course) => {
                const cid = course.courseId || course.id;
                return (
                  <TiltedCard key={cid} maxTilt={7} scale={1.015}>
                    <Card glow style={{ overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
                      <div>
                        <div style={{ height: 190, overflow: "hidden", background: "#0b0e12" }}>
                          <img src={course.image} alt={course.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                        </div>
                        <div style={{ padding: 18 }}>
                          <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap", marginBottom: 10 }}>
                            <Badge variant="green">{course.category || "Course"}</Badge>
                            <Badge variant="purple">{course.level || "Beginner"}</Badge>
                          </div>
                          <h3 style={{ margin: "0 0 8px", fontSize: "1.12rem", fontWeight: 700 }}>{course.title}</h3>
                          <p style={{ margin: 0, fontSize: "0.84rem", color: "var(--muted-fg)", lineHeight: 1.55 }}>
                            {course.description}
                          </p>
                        </div>
                      </div>
                      <div style={{ padding: "0 18px 18px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.76rem", color: "var(--muted-fg)", marginBottom: 12 }}>
                          <span>⏱ {course.duration || "6 Weeks"}</span>
                          <span>⭐ {course.rating || 4.8}</span>
                        </div>
                        <Link to={`/course/${cid}`} style={{ display: "block" }}>
                          <Button style={{ width: "100%" }}>
                            Enroll Now · ₹{course.price?.toLocaleString()}
                          </Button>
                        </Link>
                      </div>
                    </Card>
                  </TiltedCard>
                );
              })}
            </div>
          )}
        </div>
      </section>
      <ContactForm />
    </>
  );
};

export default Course;

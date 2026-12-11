import { Badge, Card, Progress } from "../ui/shadcn/primitives";

const CourseHero = ({ course, isEnrolled, enrollment }) => (
  <Card glow style={{ padding: 24, marginBottom: 24 }}>
    <div className="bb-grid-2" style={{ alignItems: "center", gap: 28 }}>
      <img
        src={course.image}
        alt={course.title}
        style={{ width: "100%", height: 240, objectFit: "cover", borderRadius: 12, border: "1px solid var(--border)" }}
      />
      <div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 12 }}>
          <Badge variant="green">{course.category}</Badge>
          <Badge variant="purple">{course.level}</Badge>
          <Badge variant="cyan">⏱ {course.duration}</Badge>
          <Badge variant="amber">⭐ {course.rating}</Badge>
        </div>
        <h1 style={{ margin: "0 0 6px", fontSize: "1.8rem", color: "var(--primary)" }}>{course.title}</h1>
        <p style={{ margin: "0 0 12px", fontSize: "0.82rem", color: "var(--muted-fg)" }}>
          Instructor: {course.instructor} · {course.studentsCount || 100}+ Learners
        </p>
        <p style={{ margin: "0 0 16px", fontSize: "0.92rem", color: "var(--card-fg)", lineHeight: 1.65 }}>
          {course.description}
        </p>
        {isEnrolled && (
          <div style={{ background: "var(--bg-elevated)", padding: 12, borderRadius: 10, border: "1px solid var(--border-subtle)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.82rem", marginBottom: 6 }}>
              <span>Course Progress</span>
              <strong style={{ color: "var(--primary)" }}>{enrollment?.progress || 0}%</strong>
            </div>
            <Progress value={enrollment?.progress || 0} />
          </div>
        )}
      </div>
    </div>
  </Card>
);

export default CourseHero;

import { Badge, Button, Card } from "../ui/shadcn/primitives";
import { AccordionItem } from "../ui/shadcn/overlays";

const CourseSyllabus = ({ syllabus, completedLessons = [], onToggleLesson, onLaunchCodeRoom, launchingRoom }) => (
  <Card glow style={{ padding: 24 }}>
    <h2 style={{ margin: "0 0 18px", fontSize: "1.35rem" }}>Course Syllabus &amp; Practice Labs</h2>
    {syllabus && syllabus.length > 0 ? (
      <div>
        {syllabus.map((lesson, idx) => {
          const completed = completedLessons.includes(lesson.lessonId);
          return (
            <AccordionItem
              key={lesson.lessonId}
              defaultOpen={idx === 0}
              title={lesson.title}
              meta={lesson.duration}
              badge={<Badge variant={completed ? "green" : "muted"}>{completed ? "✓ Done" : `Lesson ${idx + 1}`}</Badge>}
            >
              <p style={{ margin: "12px 0", fontSize: "0.88rem", color: "var(--muted-fg)" }}>{lesson.content}</p>
              {lesson.codeStarter && (
                <pre style={{ margin: "0 0 14px", padding: 12, background: "#090b0e", borderRadius: 8, border: "1px solid var(--border-subtle)", fontSize: "0.78rem", color: "var(--primary)", overflowX: "auto" }}>
                  {lesson.codeStarter}
                </pre>
              )}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
                <label style={{ display: "inline-flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: "0.85rem" }}>
                  <input type="checkbox" checked={Boolean(completed)} onChange={() => onToggleLesson(lesson.lessonId)} />
                  Mark lesson complete (+15 XP)
                </label>
                <Button size="sm" loading={launchingRoom} onClick={() => onLaunchCodeRoom(lesson)}>
                  Practice in Code Room →
                </Button>
              </div>
            </AccordionItem>
          );
        })}
      </div>
    ) : (
      <p style={{ color: "var(--muted-fg)" }}>Syllabus details coming soon.</p>
    )}
  </Card>
);

export default CourseSyllabus;

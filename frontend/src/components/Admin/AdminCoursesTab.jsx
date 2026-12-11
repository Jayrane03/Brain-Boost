import { useState } from "react";
import { Badge, Button, Card, Input, Select, Textarea } from "../ui/shadcn/primitives";

const AdminCoursesTab = ({ courses, onAddCourse, onDeleteCourse }) => {
  const [form, setForm] = useState({
    title: "", category: "Web Development", level: "Beginner", duration: "6 Weeks",
    instructor: "BrainBoost Faculty", price: "", description: "",
  });
  const [adding, setAdding] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAdding(true);
    const ok = await onAddCourse({ ...form, price: Number(form.price) });
    if (ok) {
      setForm({ title: "", category: "Web Development", level: "Beginner", duration: "6 Weeks", instructor: "BrainBoost Faculty", price: "", description: "" });
    }
    setAdding(false);
  };

  return (
    <div className="bb-room-top-grid" style={{ gridTemplateColumns: "1fr 2fr" }}>
      <Card style={{ padding: 20 }}>
        <h3 style={{ margin: "0 0 14px", color: "var(--primary)", fontSize: "1.05rem" }}>+ Add New Course</h3>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <Input placeholder="Course Title" value={form.title} onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))} required />
          <Select value={form.category} onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}>
            <option value="Web Development">Web Development</option>
            <option value="Design">Design</option>
            <option value="Backend & Systems">Backend &amp; Systems</option>
            <option value="AI & ML">AI &amp; ML</option>
            <option value="Blockchain">Blockchain</option>
          </Select>
          <Select value={form.level} onChange={(e) => setForm((p) => ({ ...p, level: e.target.value }))}>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </Select>
          <Input placeholder="Duration (e.g. 6 Weeks)" value={form.duration} onChange={(e) => setForm((p) => ({ ...p, duration: e.target.value }))} />
          <Input placeholder="Instructor Name" value={form.instructor} onChange={(e) => setForm((p) => ({ ...p, instructor: e.target.value }))} />
          <Input type="number" placeholder="Price (₹)" value={form.price} onChange={(e) => setForm((p) => ({ ...p, price: e.target.value }))} required />
          <Textarea rows={3} placeholder="Course Description" value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} required />
          <Button type="submit" loading={adding}>Create Course</Button>
        </form>
      </Card>

      <Card style={{ padding: 20 }}>
        <h3 style={{ margin: "0 0 14px", fontSize: "1.05rem" }}>Published Courses ({courses.length})</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {courses.map((c) => (
            <div key={c.courseId} style={{ padding: 12, borderRadius: 10, background: "var(--bg-elevated)", border: "1px solid var(--border-subtle)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
              <div>
                <div style={{ fontWeight: 700 }}>{c.title}</div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center", marginTop: 6 }}>
                  <Badge variant="green">{c.category}</Badge>
                  <Badge variant="purple">{c.level}</Badge>
                  <span style={{ fontSize: "0.75rem", color: "var(--muted-fg)" }}>₹{c.price} · {c.studentsCount || 0} students</span>
                </div>
              </div>
              <Button size="xs" variant="destructive" onClick={() => onDeleteCourse(c.courseId)}>Delete</Button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default AdminCoursesTab;

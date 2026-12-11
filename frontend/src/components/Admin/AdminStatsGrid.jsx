import { Card } from "../ui/shadcn/primitives";

const AdminStatsGrid = ({ overview }) => (
  <div className="bb-grid-6" style={{ marginBottom: 24 }}>
    {[
      ["Total Users", overview.usersCount || 0, "var(--primary)"],
      ["Courses", overview.coursesCount || 0, "#38bdf8"],
      ["Enrollments", overview.totalEnrollments || 0, "#c084fc"],
      ["Active Rooms", overview.roomsCount || 0, "#2dd4bf"],
      ["Shared Notes", overview.notesCount || 0, "#fbbf24"],
      ["Revenue (₹)", (overview.totalRevenue || 0).toLocaleString(), "#4ade80"],
    ].map(([label, val, color]) => (
      <Card key={label} glow style={{ padding: 14 }}>
        <div style={{ fontSize: "0.72rem", color: "var(--muted-fg)" }}>{label}</div>
        <div style={{ fontSize: "1.35rem", fontWeight: 800, color, marginTop: 4 }}>{val}</div>
      </Card>
    ))}
  </div>
);

export default AdminStatsGrid;

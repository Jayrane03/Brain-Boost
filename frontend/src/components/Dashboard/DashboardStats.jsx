import SpotlightCard from "../ui/SpotlightCard";

const DashboardStats = ({ user, courses, avgProgress, myRooms }) => (
  <div className="bb-grid-4" style={{ marginBottom: 28 }}>
    <SpotlightCard style={{ padding: 18 }}>
      <div style={{ fontSize: "0.78rem", color: "var(--muted-fg)" }}>Learning XP</div>
      <div style={{ fontSize: "1.65rem", fontWeight: 800, color: "var(--primary)", margin: "4px 0" }}>⚡ {user?.xp || 0}</div>
      <div style={{ fontSize: "0.75rem", color: "var(--muted-fg)" }}>Earn XP via lessons &amp; courses</div>
    </SpotlightCard>
    <SpotlightCard style={{ padding: 18 }}>
      <div style={{ fontSize: "0.78rem", color: "var(--muted-fg)" }}>Daily Streak</div>
      <div style={{ fontSize: "1.65rem", fontWeight: 800, color: "#fbbf24", margin: "4px 0" }}>🔥 {user?.streak || 1} Days</div>
      <div style={{ fontSize: "0.75rem", color: "var(--muted-fg)" }}>Keep logging in daily</div>
    </SpotlightCard>
    <SpotlightCard style={{ padding: 18 }}>
      <div style={{ fontSize: "0.78rem", color: "var(--muted-fg)" }}>Enrolled Courses</div>
      <div style={{ fontSize: "1.65rem", fontWeight: 800, margin: "4px 0" }}>{courses.length}</div>
      <div style={{ fontSize: "0.75rem", color: "var(--muted-fg)" }}>Average progress: {avgProgress}%</div>
    </SpotlightCard>
    <SpotlightCard style={{ padding: 18 }}>
      <div style={{ fontSize: "0.78rem", color: "var(--muted-fg)" }}>My Code Rooms</div>
      <div style={{ fontSize: "1.65rem", fontWeight: 800, color: "#38bdf8", margin: "4px 0" }}>{myRooms.length}</div>
      <div style={{ fontSize: "0.75rem", color: "var(--muted-fg)" }}>Rooms joined or hosted</div>
    </SpotlightCard>
  </div>
);

export default DashboardStats;

import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import CustomNav from "../components/Header/nav";
import DashboardStats from "../components/Dashboard/DashboardStats";
import { apiFetch } from "../utils/api";
import { Badge, Button, Card, CardContent, CardHeader, CardTitle, Progress, Spinner } from "../components/ui/shadcn/primitives";

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [myRooms, setMyRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!localStorage.getItem("authToken")) return navigate("/");
    Promise.all([apiFetch("/profile"), apiFetch("/api/rooms?mine=true")])
      .then(([profileData, roomsData]) => {
        setUser(profileData);
        setMyRooms(Array.isArray(roomsData) ? roomsData : []);
      })
      .catch((err) => {
        if (err.status === 401) {
          localStorage.removeItem("authToken");
          navigate("/");
        }
      })
      .finally(() => setLoading(false));
  }, [navigate]);

  if (loading) return <div className="bb-page"><CustomNav /><Spinner /></div>;

  const courses = user?.courses || [];
  const avgProgress =
    courses.length > 0
      ? Math.round(courses.reduce((sum, c) => sum + (c.progress || 0), 0) / courses.length)
      : 0;

  return (
    <div className="bb-page">
      <CustomNav />
      <main className="bb-main">
        <div className="bb-container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 14, marginBottom: 24 }}>
            <div>
              <h1 style={{ margin: 0, fontSize: "1.8rem" }}>
                Welcome back, <span style={{ color: "var(--primary)" }}>{user?.firstName || "Learner"}</span>
              </h1>
              <p style={{ margin: "4px 0 0", fontSize: "0.86rem", color: "var(--muted-fg)" }}>
                Track enrolled courses, XP milestones, shared notes, and Code Rooms.
              </p>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Link to="/notes"><Button size="sm" variant="outline">📝 Notes Hub</Button></Link>
              <Link to="/home#course"><Button size="sm" variant="secondary">Courses</Button></Link>
              <Link to="/room"><Button size="sm">+ Code Room</Button></Link>
            </div>
          </div>

          <DashboardStats user={user} courses={courses} avgProgress={avgProgress} myRooms={myRooms} />

          <div className="bb-grid-2">
            <Card glow>
              <CardHeader>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <CardTitle>📚 My Courses</CardTitle>
                  <Link to="/home#course"><Button size="xs" variant="ghost">Explore →</Button></Link>
                </div>
              </CardHeader>
              <CardContent>
                {courses.length === 0 ? (
                  <div style={{ textAlign: "center", padding: "24px 0", color: "var(--muted-fg)" }}>
                    <p>You haven&apos;t enrolled in any courses yet.</p>
                    <Link to="/home#course"><Button size="sm">Browse Courses</Button></Link>
                  </div>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    {courses.map((c, idx) => (
                      <div key={c.courseId || idx} style={{ padding: 14, borderRadius: 10, background: "var(--bg-elevated)", border: "1px solid var(--border-subtle)" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                          <div>
                            <div style={{ fontWeight: 700 }}>{c.courseName}</div>
                            <Badge variant="green">{c.category || "Course"}</Badge>
                          </div>
                          <strong style={{ color: "var(--primary)" }}>{c.progress || 0}%</strong>
                        </div>
                        <Progress value={c.progress || 0} />
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
                          <span style={{ fontSize: "0.75rem", color: "var(--muted-fg)" }}>
                            {c.completedLessons?.length || 0} lessons done
                          </span>
                          {c.courseId && <Link to={`/course/${c.courseId}`}><Button size="xs">Continue</Button></Link>}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card glow>
              <CardHeader>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <CardTitle>💻 Recent Code Rooms</CardTitle>
                  <Link to="/room"><Button size="xs" variant="ghost">Lobby →</Button></Link>
                </div>
              </CardHeader>
              <CardContent>
                {myRooms.length === 0 ? (
                  <div style={{ textAlign: "center", padding: "24px 0", color: "var(--muted-fg)" }}>
                    <p>No code rooms yet. Create one to code &amp; chat!</p>
                    <Link to="/room"><Button size="sm">Open Lobby</Button></Link>
                  </div>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    {myRooms.slice(0, 6).map((room) => (
                      <div key={room.roomId} style={{ padding: 14, borderRadius: 10, background: "var(--bg-elevated)", border: "1px solid var(--border-subtle)" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap", marginBottom: 6 }}>
                          <strong>{room.name}</strong>
                          <div style={{ display: "flex", gap: 6 }}>
                            <Badge variant="cyan">{room.language}</Badge>
                            <Badge variant={room.isPublic ? "green" : "amber"}>{room.isPublic ? "Public" : "Private"}</Badge>
                          </div>
                        </div>
                        <div style={{ fontSize: "0.75rem", color: "var(--muted-fg)", marginBottom: 10 }}>
                          ID: {room.roomId} · {room.participantCount} members · {room.messageCount} messages
                        </div>
                        <Button
                          size="xs"
                          onClick={() =>
                            navigate(`/editor_page/${room.roomId}`, {
                              state: { username: `${user.firstName} ${user.lastName}`.trim(), email: user.email, roomId: room.roomId },
                            })
                          }
                        >
                          Rejoin Room →
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;

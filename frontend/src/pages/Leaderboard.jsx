import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import BASE_URL from "../services";
import CustomNav from "../components/Header/nav";
import SpotlightCard from "../components/ui/SpotlightCard";
import { ShinyText } from "../components/ui/AnimatedText";
import { apiFetch } from "../utils/api";
import { Avatar, Badge, Card, Progress, Spinner } from "../components/ui/shadcn/primitives";

const Leaderboard = () => {
  const navigate = useNavigate();
  const [leaders, setLeaders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [myEmail, setMyEmail] = useState("");

  useEffect(() => {
    if (!localStorage.getItem("authToken")) return navigate("/");
    try {
      const info = JSON.parse(localStorage.getItem("userInfo") || "{}");
      setMyEmail(info.email || "");
    } catch {
      // ignore
    }

    apiFetch("/api/leaderboard")
      .then((data) => setLeaders(Array.isArray(data) ? data : []))
      .catch((err) => {
        if (err.status === 401) navigate("/");
      })
      .finally(() => setLoading(false));
  }, [navigate]);

  const topThree = leaders.slice(0, 3);

  return (
    <div className="bb-page">
      <CustomNav />
      <main className="bb-main">
        <div className="bb-container">
          <div style={{ marginBottom: 24 }}>
            <h1 style={{ margin: 0, fontSize: "1.9rem" }}>
              🏆 BrainBoost <ShinyText>XP Leaderboard</ShinyText>
            </h1>
            <p style={{ margin: "6px 0 0", fontSize: "0.88rem", color: "var(--muted-fg)" }}>
              Earn XP by enrolling in courses, completing syllabus lessons, passing quizzes, and keeping daily streaks!
            </p>
          </div>

          {loading ? (
            <Spinner />
          ) : (
            <>
              {topThree.length > 0 && (
                <div className="bb-grid-3" style={{ marginBottom: 26 }}>
                  {topThree.map((l) => {
                    const medal = l.rank === 1 ? "🥇" : l.rank === 2 ? "🥈" : "🥉";
                    return (
                      <SpotlightCard key={l.userId} style={{ padding: 20 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                          <span style={{ fontSize: "1.7rem" }}>{medal}</span>
                          <Avatar size={46} name={l.name} src={l.profilePhoto ? `${BASE_URL}/${l.profilePhoto}` : undefined} />
                          <div>
                            <div style={{ fontWeight: 700 }}>{l.name}</div>
                            <Badge variant={l.role === "instructor" ? "purple" : "green"}>{l.role}</Badge>
                          </div>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.9rem", marginBottom: 8 }}>
                          <strong style={{ color: "var(--primary)" }}>⚡ {l.xp} XP</strong>
                          <span style={{ color: "#fbbf24" }}>🔥 {l.streak}d streak</span>
                        </div>
                        <Progress value={l.avgProgress} />
                      </SpotlightCard>
                    );
                  })}
                </div>
              )}

              <Card glow style={{ padding: 18 }}>
                <div className="sc-table-wrap">
                  <table className="sc-table">
                    <thead>
                      <tr>
                        <th>Rank</th>
                        <th>Learner</th>
                        <th>Skills</th>
                        <th>Courses</th>
                        <th>Streak</th>
                        <th>XP</th>
                      </tr>
                    </thead>
                    <tbody>
                      {leaders.map((l) => {
                        const isMe = l.email === myEmail;
                        return (
                          <tr key={l.userId} style={isMe ? { background: "rgba(126, 236, 109, 0.08)" } : undefined}>
                            <td><strong>#{l.rank}</strong></td>
                            <td>
                              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                <Avatar size={30} name={l.name} src={l.profilePhoto ? `${BASE_URL}/${l.profilePhoto}` : undefined} />
                                <div>
                                  <strong>{l.name}</strong> {isMe && <Badge variant="green">You</Badge>}
                                  <div style={{ fontSize: "0.72rem", color: "var(--muted-fg)" }}>{l.role}</div>
                                </div>
                              </div>
                            </td>
                            <td>
                              <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                                {l.skills.map((s, i) => <Badge key={i} variant="muted">{s}</Badge>)}
                              </div>
                            </td>
                            <td>{l.coursesCount} ({l.avgProgress}%)</td>
                            <td>🔥 {l.streak}d</td>
                            <td><strong style={{ color: "var(--primary)" }}>⚡ {l.xp}</strong></td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </Card>
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default Leaderboard;

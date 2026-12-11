import { FiX } from "react-icons/fi";
import { Avatar, Badge, Button, Progress } from "../ui/shadcn/primitives";
import { Sheet } from "../ui/shadcn/overlays";

function ProfileDrawer({ isOpen, onClose, userData, avatarSrc, onNavigate, onLogout }) {
  return (
    <Sheet open={isOpen} onClose={onClose}>
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 14, borderBottom: "1px solid var(--border-subtle)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Avatar size={46} name={`${userData.firstName} ${userData.lastName}`} src={avatarSrc} />
            <div>
              <div style={{ fontWeight: 700 }}>{userData.firstName} {userData.lastName}</div>
              <div style={{ display: "flex", gap: 6, marginTop: 4, flexWrap: "wrap" }}>
                <Badge variant="green">⚡ {userData.xp || 0} XP</Badge>
                <Badge variant="amber">🔥 {userData.streak || 1}d</Badge>
                {userData.role === "admin" && <Badge variant="red">Admin</Badge>}
              </div>
            </div>
          </div>
          <Button variant="ghost" size="xs" onClick={onClose}><FiX size={18} /></Button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 18 }}>
          <div>
            <div className="sc-label" style={{ marginBottom: 2 }}>EMAIL</div>
            <div style={{ fontSize: "0.86rem" }}>{userData.email}</div>
          </div>
          {userData.phone && (
            <div>
              <div className="sc-label" style={{ marginBottom: 2 }}>PHONE</div>
              <div style={{ fontSize: "0.86rem" }}>{userData.phone}</div>
            </div>
          )}
          {userData.bio && (
            <div>
              <div className="sc-label" style={{ marginBottom: 2 }}>BIO</div>
              <div style={{ fontSize: "0.85rem", color: "var(--muted-fg)" }}>{userData.bio}</div>
            </div>
          )}
          <div>
            <div className="sc-label">SKILLS</div>
            {userData.skills.length > 0 ? (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {userData.skills.map((s, idx) => <Badge key={idx} variant="green">{s.toUpperCase()}</Badge>)}
              </div>
            ) : (
              <div style={{ fontSize: "0.78rem", color: "var(--muted-fg)" }}>No skills added yet.</div>
            )}
          </div>
          <div>
            <div className="sc-label">ENROLLED COURSES ({userData.courses.length})</div>
            {userData.courses.length > 0 ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {userData.courses.map((c, idx) => (
                  <div key={idx} style={{ padding: 10, borderRadius: 10, background: "var(--bg-elevated)", border: "1px solid var(--border-subtle)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.82rem", marginBottom: 6 }}>
                      <strong>{c.courseName}</strong>
                      <span style={{ color: "var(--primary)", fontWeight: 700 }}>{c.progress || 0}%</span>
                    </div>
                    <Progress value={c.progress || 0} />
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ fontSize: "0.78rem", color: "var(--muted-fg)" }}>Not enrolled in any courses yet.</div>
            )}
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, paddingTop: 16, marginTop: 18, borderTop: "1px solid var(--border-subtle)" }}>
        <Button size="sm" variant="outline" onClick={() => onNavigate("/dashboard")}>Dashboard</Button>
        {userData.role === "admin" && (
          <Button size="sm" variant="amber" onClick={() => onNavigate("/admin")}>Admin</Button>
        )}
        <Button size="sm" variant="primary" onClick={() => onNavigate("/profile")}>Edit Profile</Button>
        <Button size="sm" variant="destructive" onClick={onLogout}>Log Out</Button>
      </div>
    </Sheet>
  );
}

export default ProfileDrawer;

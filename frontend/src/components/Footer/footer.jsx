import { Link } from "react-router-dom";

const Footer = () => (
  <footer style={{ background: "var(--bg-elevated)", borderTop: "1px solid var(--border-subtle)", padding: "36px 20px 22px", marginTop: "auto" }}>
    <div className="bb-container">
      <div className="bb-grid-3" style={{ marginBottom: 24 }}>
        <div>
          <h4 style={{ margin: "0 0 8px", color: "var(--primary)", fontWeight: 700 }}>BrainBoost</h4>
          <p style={{ margin: 0, fontSize: "0.85rem", color: "var(--muted-fg)" }}>
            Interactive courses, collaborative 3D code rooms, and peer study notes in one platform.
          </p>
        </div>
        <div>
          <h4 style={{ margin: "0 0 8px", color: "var(--card-fg)", fontWeight: 700 }}>Explore</h4>
          <div style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: "0.85rem", color: "var(--primary)" }}>
            <Link to="/home">Home</Link>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/room">Code Rooms</Link>
            <Link to="/notes">Notes Hub</Link>
          </div>
        </div>
        <div>
          <h4 style={{ margin: "0 0 8px", color: "var(--card-fg)", fontWeight: 700 }}>Platform</h4>
          <p style={{ margin: 0, fontSize: "0.85rem", color: "var(--muted-fg)" }}>
            Built with React, Framer Motion, CodeMirror 6, Socket.IO &amp; MongoDB.
          </p>
        </div>
      </div>
      <div style={{ borderTop: "1px solid var(--border-subtle)", paddingTop: 14, textAlign: "center", fontSize: "0.78rem", color: "var(--muted-fg)" }}>
        &copy; 2026 BrainBoost Education Platform. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;

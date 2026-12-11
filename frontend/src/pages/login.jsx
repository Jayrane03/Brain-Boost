import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import loginImg from "/Images/login.png";
import { apiFetch } from "../utils/api";
import { Alert, Button, Card, Input, Label } from "../components/ui/shadcn/primitives";
import AuroraCanvas from "../components/ui/AuroraCanvas";
import Floating3DOrb from "../components/ui/Floating3DOrb";

const LoginForm = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("authToken")) navigate("/home");
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const data = await apiFetch("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email: formData.email.trim(), password: formData.password }),
      });

      if (data.token) {
        localStorage.setItem("authToken", data.token);
        if (data.user) localStorage.setItem("userInfo", JSON.stringify(data.user));
        setSuccess(`Welcome back, ${data.user?.firstName || "Learner"}! Redirecting...`);
        setTimeout(() => navigate("/home"), 700);
      } else {
        setError("Invalid email or password.");
      }
    } catch (err) {
      setError(err.message || "Unable to login.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bb-auth-shell">
      <AuroraCanvas density={34} />
      <Card glow className="bb-auth-box">
        <div className="bb-auth-art">
          <Floating3DOrb size={56} />
          <img src={loginImg} alt="BrainBoost Login" />
        </div>
        <div style={{ background: "var(--bg-elevated)", padding: 24, borderRadius: 14, border: "1px solid var(--border-subtle)" }}>
          <h2 style={{ margin: "0 0 6px", color: "var(--primary)" }}>Login to BrainBoost</h2>
          <p style={{ margin: "0 0 18px", fontSize: "0.82rem", color: "var(--muted-fg)" }}>
            Continue your courses, notes &amp; collaborative code rooms.
          </p>
          {error && <Alert status="error" onClose={() => setError("")}>{error}</Alert>}
          {success && <Alert status="success">{success}</Alert>}
          <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="you@example.com" value={formData.email} onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))} required />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" placeholder="••••••••" autoComplete="current-password" value={formData.password} onChange={(e) => setFormData((p) => ({ ...p, password: e.target.value }))} required />
            </div>
            <Button type="submit" loading={loading} style={{ width: "100%", marginTop: 4 }}>
              Sign In
            </Button>
          </form>
          <div style={{ marginTop: 14, textAlign: "center", fontSize: "0.84rem" }}>
            <Link to="/register" style={{ color: "var(--primary)", textDecoration: "underline" }}>
              Create a New Account
            </Link>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default LoginForm;

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import signUpImg from "/Images/reg.png";
import { apiFetch } from "../utils/api";
import { Alert, Button, Card, Input, Label } from "../components/ui/shadcn/primitives";
import AuroraCanvas from "../components/ui/AuroraCanvas";
import Floating3DOrb from "../components/ui/Floating3DOrb";

const RegisterForm = () => {
  const [formData, setFormData] = useState({ firstName: "", lastName: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const registerUser = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const data = await apiFetch("/api/auth/register", {
        method: "POST",
        body: JSON.stringify({
          firstName: formData.firstName.trim(),
          lastName: formData.lastName.trim(),
          email: formData.email.trim(),
          password: formData.password,
        }),
      });
      if (data.token) {
        localStorage.setItem("authToken", data.token);
        if (data.user) localStorage.setItem("userInfo", JSON.stringify(data.user));
        setSuccess("Registration successful! Setting up your profile...");
        setTimeout(() => navigate("/profile"), 800);
      }
    } catch (err) {
      setError(err.message || "Registration failed.");
      setLoading(false);
    }
  };

  return (
    <div className="bb-auth-shell">
      <AuroraCanvas density={34} />
      <Card glow className="bb-auth-box">
        <div className="bb-auth-art">
          <Floating3DOrb size={56} />
          <img src={signUpImg} alt="BrainBoost Register" />
        </div>
        <div style={{ background: "var(--bg-elevated)", padding: 24, borderRadius: 14, border: "1px solid var(--border-subtle)" }}>
          <h2 style={{ margin: "0 0 6px", color: "var(--primary)" }}>Join BrainBoost</h2>
          <p style={{ margin: "0 0 16px", fontSize: "0.82rem", color: "var(--muted-fg)" }}>
            Start learning with interactive courses and live rooms.
          </p>
          {error && <Alert status="error" onClose={() => setError("")}>{error}</Alert>}
          {success && <Alert status="success">{success}</Alert>}
          <form onSubmit={registerUser} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div className="bb-grid-2" style={{ gap: 10 }}>
              <div>
                <Label htmlFor="firstName">First Name</Label>
                <Input id="firstName" placeholder="First name" value={formData.firstName} onChange={(e) => setFormData((p) => ({ ...p, firstName: e.target.value }))} required />
              </div>
              <div>
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" placeholder="Last name" value={formData.lastName} onChange={(e) => setFormData((p) => ({ ...p, lastName: e.target.value }))} required />
              </div>
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="you@example.com" value={formData.email} onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))} required />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" placeholder="Min 6 characters" minLength={6} value={formData.password} onChange={(e) => setFormData((p) => ({ ...p, password: e.target.value }))} required />
            </div>
            <Button type="submit" loading={loading} style={{ width: "100%", marginTop: 4 }}>
              Create Account
            </Button>
          </form>
          <div style={{ marginTop: 14, textAlign: "center", fontSize: "0.84rem" }}>
            <Link to="/" style={{ color: "var(--primary)", textDecoration: "underline" }}>
              Already have an account? Login
            </Link>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default RegisterForm;

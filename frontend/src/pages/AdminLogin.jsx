import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiFetch } from "../utils/api";
import { Alert, Badge, Button, Card, Input, Label } from "../components/ui/shadcn/primitives";
import AuroraCanvas from "../components/ui/AuroraCanvas";

const AdminLogin = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    const userInfo = localStorage.getItem("userInfo");
    if (token && userInfo) {
      try {
        if (JSON.parse(userInfo).role === "admin") navigate("/admin");
      } catch {
        // ignore
      }
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const data = await apiFetch("/api/admin/login", {
        method: "POST",
        body: JSON.stringify({ email: formData.email.trim(), password: formData.password }),
      });

      if (data.token && data.user?.role === "admin") {
        localStorage.setItem("authToken", data.token);
        localStorage.setItem("userInfo", JSON.stringify(data.user));
        setSuccess("Admin verified. Entering Control Panel...");
        setTimeout(() => navigate("/admin"), 700);
      } else {
        setError("Unauthorized: Admin access required.");
      }
    } catch (err) {
      setError(err.message || "Admin authentication failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bb-admin-login">
      <AuroraCanvas density={26} />
      <Card
        style={{
          position: "relative",
          zIndex: 2,
          width: "min(430px, 100%)",
          padding: 28,
          borderColor: "rgba(245, 158, 11, 0.45)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.65)",
        }}
      >
        <Badge variant="amber">🛡️ Restricted Admin Portal</Badge>
        <h2 style={{ margin: "14px 0 6px", fontSize: "1.45rem" }}>BrainBoost Admin Login</h2>
        <p style={{ margin: "0 0 20px", fontSize: "0.82rem", color: "var(--muted-fg)" }}>
          Authorized administrators only. Student accounts cannot sign in here.
        </p>

        {error && <Alert status="error" onClose={() => setError("")}>{error}</Alert>}
        {success && <Alert status="success">{success}</Alert>}

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div>
            <Label htmlFor="admin-email">Admin Email</Label>
            <Input id="admin-email" type="email" placeholder="Enter admin email" value={formData.email} onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))} required />
          </div>
          <div>
            <Label htmlFor="admin-password">Admin Password</Label>
            <Input id="admin-password" type="password" placeholder="Enter admin password" autoComplete="current-password" value={formData.password} onChange={(e) => setFormData((p) => ({ ...p, password: e.target.value }))} required />
          </div>
          <Button type="submit" variant="amber" loading={loading} style={{ width: "100%", marginTop: 4 }}>
            Sign In to Admin Panel
          </Button>
        </form>

        <div style={{ marginTop: 18, textAlign: "center", fontSize: "0.8rem" }}>
          <Link to="/" style={{ color: "var(--primary)", textDecoration: "underline" }}>
            ← Back to Student Login
          </Link>
        </div>
      </Card>
    </div>
  );
};

export default AdminLogin;

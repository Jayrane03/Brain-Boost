import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ContactImg from "/Images/contact.png";
import { apiFetch } from "../../utils/api";
import { Alert, Button, Card, Input, Textarea } from "../ui/shadcn/primitives";

const ContactForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("authToken")) return navigate("/");
    const stored = localStorage.getItem("userInfo");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setFormData((p) => ({
          ...p,
          name: `${parsed.firstName || ""} ${parsed.lastName || ""}`.trim(),
          email: parsed.email || "",
        }));
      } catch {
        // ignore
      }
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSending(true);
    try {
      const res = await apiFetch("/contact-form", { method: "POST", body: JSON.stringify(formData) });
      setSuccess(res.message || "Message sent successfully!");
      setFormData((p) => ({ ...p, subject: "", message: "" }));
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" style={{ padding: "56px 0", borderTop: "1px solid var(--border-subtle)", background: "var(--bg-elevated)" }}>
      <div className="bb-container">
        <h2 style={{ textAlign: "center", fontSize: "1.9rem", fontWeight: 700, marginBottom: 32 }}>
          Contact Us
        </h2>
        <div className="bb-grid-2" style={{ alignItems: "center", gap: 36 }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <img src={ContactImg} alt="Contact Form" style={{ width: "min(350px, 85vw)", borderRadius: 16, border: "1px solid var(--border)" }} />
          </div>
          <Card glow style={{ padding: 24 }}>
            {error && <Alert status="error" onClose={() => setError("")}>{error}</Alert>}
            {success && <Alert status="success" onClose={() => setSuccess("")}>{success}</Alert>}
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <Input placeholder="Your Name" value={formData.name} onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))} required />
              <Input type="email" placeholder="Your Email" value={formData.email} onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))} required />
              <Input placeholder="Subject" value={formData.subject} onChange={(e) => setFormData((p) => ({ ...p, subject: e.target.value }))} />
              <Textarea rows={4} placeholder="Your Message" value={formData.message} onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))} required />
              <Button type="submit" loading={sending}>Send Message</Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;

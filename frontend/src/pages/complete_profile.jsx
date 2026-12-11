import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import BASE_URL from "../services";
import CustomNav from "../components/Header/nav";
import { apiFetch, validateFileSize, parseSkills } from "../utils/api";
import { Alert, Avatar, Badge, Button, Card, Input, Label, Textarea } from "../components/ui/shadcn/primitives";

function Profile() {
  const navigate = useNavigate();
  const [userData, setUserData] = useState({
    firstName: "", lastName: "", email: "", phone: "", bio: "", skills: [], gender: "", profilePhoto: "",
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [newSkill, setNewSkill] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("authToken")) return navigate("/");
    apiFetch("/profile")
      .then((data) =>
        setUserData({
          firstName: data.firstName || "",
          lastName: data.lastName || "",
          email: data.email || "",
          phone: data.phone || "",
          bio: data.bio || "",
          skills: parseSkills(data.skills),
          gender: data.gender || "",
          profilePhoto: data.profilePhoto || "",
        })
      )
      .catch((err) => {
        if (err.status === 401) {
          localStorage.removeItem("authToken");
          navigate("/");
        } else {
          setError(err.message || "Could not load profile.");
        }
      });
  }, [navigate]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const sizeErr = validateFileSize(file, 10);
    if (sizeErr) {
      setError(sizeErr);
      e.target.value = "";
      return setSelectedFile(null);
    }
    setError("");
    setSelectedFile(file);
  };

  const addSkill = () => {
    const trimmed = newSkill.trim();
    if (trimmed && !userData.skills.includes(trimmed)) {
      setUserData((prev) => ({ ...prev, skills: [...prev.skills, trimmed] }));
      setNewSkill("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    const formData = new FormData();
    formData.append("firstName", userData.firstName.trim());
    formData.append("lastName", userData.lastName.trim());
    formData.append("email", userData.email.trim());
    formData.append("phone", userData.phone.trim());
    formData.append("bio", userData.bio.trim());
    formData.append("skills", JSON.stringify(userData.skills));
    formData.append("gender", userData.gender);
    if (selectedFile) formData.append("profilePhoto", selectedFile);

    try {
      const result = await apiFetch("/profile", { method: "POST", body: formData });
      if (result.data) localStorage.setItem("userInfo", JSON.stringify(result.data));
      setSuccess("Profile saved successfully! Redirecting...");
      setTimeout(() => navigate("/home"), 800);
    } catch (err) {
      setError(err.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  const previewUrl = selectedFile
    ? URL.createObjectURL(selectedFile)
    : userData.profilePhoto
    ? `${BASE_URL}/${userData.profilePhoto}`
    : undefined;

  return (
    <div className="bb-page">
      <CustomNav />
      <main className="bb-main">
        <div className="bb-container" style={{ maxWidth: 680 }}>
          <Card glow style={{ padding: 28 }}>
            <h2 style={{ margin: "0 0 18px", textAlign: "center", color: "var(--primary)" }}>My Learning Profile</h2>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 18 }}>
              <Avatar size={82} name={`${userData.firstName} ${userData.lastName}`} src={previewUrl} />
            </div>

            {error && <Alert status="error" onClose={() => setError("")}>{error}</Alert>}
            {success && <Alert status="success" onClose={() => setSuccess("")}>{success}</Alert>}

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div className="bb-grid-2" style={{ gap: 12 }}>
                <div>
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" value={userData.firstName} onChange={(e) => setUserData((p) => ({ ...p, firstName: e.target.value }))} required />
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" value={userData.lastName} onChange={(e) => setUserData((p) => ({ ...p, lastName: e.target.value }))} required />
                </div>
              </div>
              <div className="bb-grid-2" style={{ gap: 12 }}>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" value={userData.email} disabled />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" type="tel" value={userData.phone} onChange={(e) => setUserData((p) => ({ ...p, phone: e.target.value }))} />
                </div>
              </div>
              <div>
                <Label htmlFor="bio">Learning Goal / Bio</Label>
                <Textarea id="bio" rows={2} value={userData.bio} onChange={(e) => setUserData((p) => ({ ...p, bio: e.target.value }))} />
              </div>
              <div>
                <Label htmlFor="skills">Skills &amp; Interests</Label>
                <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
                  <Input
                    id="skills"
                    placeholder="e.g. React, Python"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addSkill(); } }}
                  />
                  <Button type="button" onClick={addSkill}>Add</Button>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {userData.skills.map((skill, idx) => (
                    <Badge key={idx} variant="green">
                      {skill.toUpperCase()}
                      <button
                        type="button"
                        onClick={() => setUserData((p) => ({ ...p, skills: p.skills.filter((s) => s !== skill) }))}
                        style={{ background: "none", border: "none", color: "#f87171", cursor: "pointer", fontWeight: 700 }}
                      >
                        ×
                      </button>
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <Label>Gender</Label>
                <div style={{ display: "flex", gap: 16, flexWrap: "wrap", fontSize: "0.86rem" }}>
                  {["Male", "Female", "Other"].map((g) => (
                    <label key={g} style={{ display: "inline-flex", alignItems: "center", gap: 6, cursor: "pointer" }}>
                      <input type="radio" name="gender" value={g} checked={userData.gender === g} onChange={() => setUserData((p) => ({ ...p, gender: g }))} />
                      {g}
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <Label htmlFor="profilePhoto">Profile Photo (max 10MB, optional)</Label>
                <Input id="profilePhoto" type="file" accept="image/*" onChange={handleFileChange} />
              </div>
              <Button type="submit" loading={saving} style={{ width: "100%", marginTop: 4 }}>
                Save Profile
              </Button>
            </form>
          </Card>
        </div>
      </main>
    </div>
  );
}

export default Profile;

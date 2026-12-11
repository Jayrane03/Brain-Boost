import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { FiSearch } from "react-icons/fi";
import CustomNav from "../components/Header/nav";
import NoteUploadModal from "../components/Notes/NoteUploadModal";
import NoteReadModal from "../components/Notes/NoteReadModal";
import SpotlightCard from "../components/ui/SpotlightCard";
import { apiFetch } from "../utils/api";
import { Badge, Button, Input, Select, Spinner } from "../components/ui/shadcn/primitives";
import { TabsList, TabsTrigger } from "../components/ui/shadcn/overlays";

const SUBJECTS = ["All", "General", "JavaScript", "React", "Python", "Java", "DSA", "AI/ML", "UI/UX", "Blockchain"];

const NotesHub = () => {
  const navigate = useNavigate();
  const [uploadOpen, setUploadOpen] = useState(false);
  const [selectedNote, setSelectedNote] = useState(null);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState(0);
  const [subject, setSubject] = useState("All");
  const [search, setSearch] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userRole, setUserRole] = useState("student");

  const fetchNotes = useCallback(async () => {
    if (!localStorage.getItem("authToken")) return;
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (subject !== "All") params.set("subject", subject);
      if (search.trim()) params.set("search", search.trim());
      if (tab === 1) params.set("bookmarked", "true");
      if (tab === 2) params.set("mine", "true");
      const data = await apiFetch(`/api/notes?${params.toString()}`);
      setNotes(Array.isArray(data) ? data : []);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }, [subject, search, tab]);

  useEffect(() => {
    if (!localStorage.getItem("authToken")) return navigate("/");
    apiFetch("/profile")
      .then((u) => {
        setUserEmail(u.email || "");
        setUserRole(u.role || "student");
      })
      .catch(() => navigate("/"));
  }, [navigate]);

  useEffect(() => { fetchNotes(); }, [fetchNotes]);

  const toggleAction = async (id, action) => {
    try {
      const data = await apiFetch(`/api/notes/${id}/${action}`, { method: "POST" });
      const key = action === "like" ? "likes" : "bookmarks";
      setNotes((prev) => prev.map((n) => (n._id === id ? { ...n, [key]: data[key] } : n)));
    } catch (err) {
      toast.error(err.message);
    }
  };

  const deleteNote = async (id) => {
    try {
      await apiFetch(`/api/notes/${id}`, { method: "DELETE" });
      setNotes((prev) => prev.filter((n) => n._id !== id));
      toast.success("Note removed");
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="bb-page">
      <CustomNav />
      <main className="bb-main">
        <div className="bb-container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 14, marginBottom: 22 }}>
            <div>
              <h1 style={{ margin: 0, fontSize: "1.8rem" }}>
                Shared <span style={{ color: "var(--primary)" }}>Study Notes</span> &amp; Resources
              </h1>
              <p style={{ margin: "4px 0 0", fontSize: "0.86rem", color: "var(--muted-fg)" }}>
                Share class notes, cheat sheets, PDFs, and collaborative room summaries.
              </p>
            </div>
            <Button onClick={() => setUploadOpen(true)}>+ Share Note / PDF</Button>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 22 }}>
            <TabsList>
              <TabsTrigger active={tab === 0} onClick={() => setTab(0)}>All Notes</TabsTrigger>
              <TabsTrigger active={tab === 1} onClick={() => setTab(1)}>🔖 Bookmarked</TabsTrigger>
              <TabsTrigger active={tab === 2} onClick={() => setTab(2)}>My Uploads</TabsTrigger>
            </TabsList>

            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <div style={{ position: "relative", width: 210 }}>
                <FiSearch style={{ position: "absolute", left: 10, top: 11, color: "var(--muted-fg)" }} />
                <Input style={{ paddingLeft: 32 }} placeholder="Search notes..." value={search} onChange={(e) => setSearch(e.target.value)} />
              </div>
              <Select style={{ width: 150 }} value={subject} onChange={(e) => setSubject(e.target.value)}>
                {SUBJECTS.map((s) => <option key={s} value={s}>{s === "All" ? "All Subjects" : s}</option>)}
              </Select>
            </div>
          </div>

          {loading ? (
            <Spinner />
          ) : notes.length === 0 ? (
            <div style={{ textAlign: "center", padding: "48px 0", color: "var(--muted-fg)" }}>No study notes found. Share the first one!</div>
          ) : (
            <div className="bb-grid-3">
              {notes.map((n) => {
                const liked = n.likes?.includes(userEmail);
                const saved = n.bookmarks?.includes(userEmail);
                const canDelete = n.author?.email === userEmail || userRole === "admin";
                return (
                  <SpotlightCard key={n._id} style={{ padding: 18 }}>
                    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
                      <div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                          <Badge variant="green">{n.subject}</Badge>
                          <span style={{ fontSize: "0.72rem", color: "var(--muted-fg)" }}>{new Date(n.createdAt).toLocaleDateString()}</span>
                        </div>
                        <h3 style={{ margin: "0 0 4px", fontSize: "1.05rem" }}>{n.title}</h3>
                        <div style={{ fontSize: "0.75rem", color: "var(--muted-fg)", marginBottom: 8 }}>By {n.author?.username}</div>
                        <p style={{ margin: "0 0 14px", fontSize: "0.84rem", color: "var(--muted-fg)" }}>
                          {(n.description || n.content || "").slice(0, 120)}
                        </p>
                      </div>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                        <Button size="xs" variant="secondary" onClick={() => setSelectedNote(n)}>Read</Button>
                        {n.fileUrl && <a href={n.fileUrl} target="_blank" rel="noreferrer"><Button size="xs" variant="outline">📎 File</Button></a>}
                        <Button size="xs" variant={liked ? "primary" : "outline"} onClick={() => toggleAction(n._id, "like")}>
                          ♥ {n.likes?.length || 0}
                        </Button>
                        <Button size="xs" variant={saved ? "amber" : "outline"} onClick={() => toggleAction(n._id, "bookmark")}>
                          {saved ? "★" : "☆"}
                        </Button>
                        {canDelete && <Button size="xs" variant="destructive" onClick={() => deleteNote(n._id)}>Delete</Button>}
                      </div>
                    </div>
                  </SpotlightCard>
                );
              })}
            </div>
          )}
        </div>
      </main>
      <NoteUploadModal isOpen={uploadOpen} onClose={() => setUploadOpen(false)} onCreated={(note) => setNotes((p) => [note, ...p])} />
      <NoteReadModal selectedNote={selectedNote} onClose={() => setSelectedNote(null)} />
    </div>
  );
};

export default NotesHub;

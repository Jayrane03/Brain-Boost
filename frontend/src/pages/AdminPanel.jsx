import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import CustomNav from "../components/Header/nav";
import AdminStatsGrid from "../components/Admin/AdminStatsGrid";
import AdminUsersTab from "../components/Admin/AdminUsersTab";
import AdminRoomsTab from "../components/Admin/AdminRoomsTab";
import AdminCoursesTab from "../components/Admin/AdminCoursesTab";
import AdminMessagesTab from "../components/Admin/AdminMessagesTab";
import { apiFetch } from "../utils/api";
import { Button, Spinner } from "../components/ui/shadcn/primitives";
import { TabsList, TabsTrigger } from "../components/ui/shadcn/overlays";

const AdminPanel = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);
  const [tab, setTab] = useState(0);
  const [currentEmail, setCurrentEmail] = useState("");
  const [overview, setOverview] = useState({});
  const [users, setUsers] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [courses, setCourses] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [notes, setNotes] = useState([]);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const profile = await apiFetch("/profile");
      if (profile.role !== "admin") {
        toast.error("Admin access required");
        return navigate("/adminLogin");
      }
      setCurrentEmail(profile.email || "");
      const [ov, us, rm, cr, ct, nt] = await Promise.all([
        apiFetch("/api/admin/overview"),
        apiFetch("/api/admin/users"),
        apiFetch("/api/admin/rooms"),
        apiFetch("/api/courses"),
        apiFetch("/api/admin/contacts"),
        apiFetch("/api/notes"),
      ]);
      setOverview(ov);
      setUsers(us);
      setRooms(rm);
      setCourses(cr);
      setContacts(ct);
      setNotes(nt);
    } catch (err) {
      toast.error(err.message);
      if (err.status === 401 || err.status === 403) navigate("/adminLogin");
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => { loadAll(); }, [loadAll]);

  const handleSeedDemo = async () => {
    setSeeding(true);
    try {
      const res = await apiFetch("/api/admin/seed", { method: "POST" });
      toast.success(`Seeded! Users +${res.summary.usersAdded}, Rooms +${res.summary.roomsAdded}`);
      loadAll();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSeeding(false);
    }
  };

  const handleUpdateUser = async (id, payload) => {
    try {
      const res = await apiFetch(`/api/admin/users/${id}`, { method: "PUT", body: JSON.stringify(payload) });
      setUsers((prev) => prev.map((u) => (u._id === id ? res.user : u)));
      toast.success("User updated");
    } catch (err) { toast.error(err.message); }
  };

  const handleDeleteUser = async (id) => {
    try {
      await apiFetch(`/api/admin/users/${id}`, { method: "DELETE" });
      setUsers((prev) => prev.filter((u) => u._id !== id));
      toast.success("User removed");
    } catch (err) { toast.error(err.message); }
  };

  const handleDeleteRoom = async (roomId) => {
    try {
      await apiFetch(`/api/admin/rooms/${roomId}`, { method: "DELETE" });
      setRooms((prev) => prev.filter((r) => r.roomId !== roomId));
      toast.success("Room closed");
    } catch (err) { toast.error(err.message); }
  };

  const handleAddCourse = async (payload) => {
    try {
      const res = await apiFetch("/api/admin/courses", { method: "POST", body: JSON.stringify(payload) });
      setCourses((prev) => [...prev, res.course]);
      toast.success("Course created!");
      return true;
    } catch (err) { toast.error(err.message); return false; }
  };

  const handleDeleteCourse = async (courseId) => {
    try {
      await apiFetch(`/api/admin/courses/${courseId}`, { method: "DELETE" });
      setCourses((prev) => prev.filter((c) => c.courseId !== courseId));
      toast.success("Course deleted");
    } catch (err) { toast.error(err.message); }
  };

  const handleMarkReviewed = async (id) => {
    try {
      const res = await apiFetch(`/api/admin/contacts/${id}`, { method: "PUT", body: JSON.stringify({ status: "reviewed" }) });
      setContacts((prev) => prev.map((c) => (c._id === id ? res.message : c)));
    } catch (err) { toast.error(err.message); }
  };

  const handleDeleteNote = async (id) => {
    try {
      await apiFetch(`/api/notes/${id}`, { method: "DELETE" });
      setNotes((prev) => prev.filter((n) => n._id !== id));
      toast.success("Note removed");
    } catch (err) { toast.error(err.message); }
  };

  if (loading) return <div className="bb-page"><CustomNav /><Spinner /></div>;

  return (
    <div className="bb-page">
      <CustomNav />
      <main className="bb-main">
        <div className="bb-container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 14, marginBottom: 22 }}>
            <h1 style={{ margin: 0, fontSize: "1.8rem" }}>
              🛡️ BrainBoost <span style={{ color: "var(--primary)" }}>Admin Control Panel</span>
            </h1>
            <Button size="sm" loading={seeding} onClick={handleSeedDemo}>🌱 Seed Demo Data</Button>
          </div>

          <AdminStatsGrid overview={overview} />

          <div style={{ marginBottom: 18 }}>
            <TabsList>
              <TabsTrigger active={tab === 0} onClick={() => setTab(0)}>Users ({users.length})</TabsTrigger>
              <TabsTrigger active={tab === 1} onClick={() => setTab(1)}>Active Rooms ({rooms.length})</TabsTrigger>
              <TabsTrigger active={tab === 2} onClick={() => setTab(2)}>Courses ({courses.length})</TabsTrigger>
              <TabsTrigger active={tab === 3} onClick={() => setTab(3)}>Notes &amp; Inquiries</TabsTrigger>
            </TabsList>
          </div>

          {tab === 0 && <AdminUsersTab users={users} currentEmail={currentEmail} onUpdateUser={handleUpdateUser} onDeleteUser={handleDeleteUser} />}
          {tab === 1 && <AdminRoomsTab rooms={rooms} onJoinRoom={(id) => navigate(`/editor_page/${id}`)} onDeleteRoom={handleDeleteRoom} />}
          {tab === 2 && <AdminCoursesTab courses={courses} onAddCourse={handleAddCourse} onDeleteCourse={handleDeleteCourse} />}
          {tab === 3 && <AdminMessagesTab contacts={contacts} notes={notes} onMarkReviewed={handleMarkReviewed} onDeleteNote={handleDeleteNote} />}
        </div>
      </main>
    </div>
  );
};

export default AdminPanel;

import { useEffect, useState, useCallback } from "react";
import toast from "react-hot-toast";
import { v4 as uuidv4 } from "uuid";
import { useNavigate } from "react-router-dom";
import CustomNav from "../Header/nav";
import { apiFetch } from "../../utils/api";
import CreateRoomCard from "./CreateRoomCard";
import JoinRoomCard from "./JoinRoomCard";
import RoomDirectory from "./RoomDirectory";

const CodeRoom = () => {
  const navigate = useNavigate();
  const [userData, setUserData] = useState({ userId: "", firstName: "", lastName: "", email: "" });
  const [createForm, setCreateForm] = useState({
    name: "", roomId: "", description: "", topic: "JavaScript", language: "javascript", isPublic: true, passcode: "",
  });
  const [creating, setCreating] = useState(false);
  const [joinRoomId, setJoinRoomId] = useState("");
  const [joinPasscode, setJoinPasscode] = useState("");
  const [joining, setJoining] = useState(false);
  const [rooms, setRooms] = useState([]);
  const [loadingRooms, setLoadingRooms] = useState(true);
  const [directoryTab, setDirectoryTab] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterTopic, setFilterTopic] = useState("All");
  const [filterLanguage, setFilterLanguage] = useState("All");

  const username = `${userData.firstName} ${userData.lastName}`.trim() || "Student";

  const fetchRooms = useCallback(
    async (mineOnly = false) => {
      if (!localStorage.getItem("authToken")) return;
      setLoadingRooms(true);
      try {
        const params = new URLSearchParams();
        if (mineOnly) params.set("mine", "true");
        if (filterTopic !== "All") params.set("topic", filterTopic);
        if (filterLanguage !== "All") params.set("language", filterLanguage);
        if (searchQuery.trim()) params.set("search", searchQuery.trim());
        const data = await apiFetch(`/api/rooms?${params.toString()}`);
        setRooms(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Failed to fetch rooms:", err.message);
      } finally {
        setLoadingRooms(false);
      }
    },
    [filterTopic, filterLanguage, searchQuery]
  );

  useEffect(() => {
    if (!localStorage.getItem("authToken")) return navigate("/");
    apiFetch("/profile")
      .then((user) =>
        setUserData({
          userId: user._id || "",
          firstName: user.firstName || "User",
          lastName: user.lastName || "",
          email: user.email || "",
        })
      )
      .catch((err) => {
        if (err.status === 401) {
          localStorage.removeItem("authToken");
          navigate("/");
        }
      });
  }, [navigate]);

  useEffect(() => { fetchRooms(directoryTab === 1); }, [directoryTab, fetchRooms]);

  const handleCreateRoom = async (e) => {
    e.preventDefault();
    if (!createForm.name.trim()) return toast.error("Room name is required");
    setCreating(true);
    try {
      const data = await apiFetch("/api/rooms", { method: "POST", body: JSON.stringify(createForm) });
      toast.success(`Entering ${data.room.name}`);
      navigate(`/editor_page/${data.room.roomId}`, {
        state: { username, email: userData.email, userId: userData.userId, roomId: data.room.roomId },
      });
    } catch (err) {
      toast.error(err.message);
    } finally {
      setCreating(false);
    }
  };

  const enterRoom = async (targetRoomId, providedPasscode = "") => {
    const cleanId = targetRoomId.trim();
    if (!cleanId) return toast.error("Please enter a Room ID");
    setJoining(true);
    try {
      try {
        const roomData = await apiFetch(`/api/rooms/${encodeURIComponent(cleanId)}`);
        if (roomData.hasPasscode && roomData.host?.email !== userData.email) {
          const codeToVerify = providedPasscode || window.prompt("This private room requires a passcode:") || "";
          await apiFetch(`/api/rooms/${encodeURIComponent(cleanId)}/verify`, {
            method: "POST",
            body: JSON.stringify({ passcode: codeToVerify }),
          });
        }
      } catch (err) {
        if (err.status === 403) throw err;
      }
      navigate(`/editor_page/${cleanId}`, {
        state: { username, email: userData.email, userId: userData.userId, roomId: cleanId },
      });
    } catch (err) {
      toast.error(err.message);
    } finally {
      setJoining(false);
    }
  };

  const handleDeleteRoom = async (roomIdToDelete) => {
    try {
      await apiFetch(`/api/rooms/${roomIdToDelete}`, { method: "DELETE" });
      toast.success("Room deleted");
      fetchRooms(directoryTab === 1);
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="bb-page">
      <CustomNav />
      <main className="bb-main">
        <div className="bb-container">
          <div style={{ marginBottom: 24 }}>
            <h1 style={{ margin: 0, fontSize: "1.95rem" }}>
              Collaborative <span style={{ color: "var(--primary)" }}>Code Rooms</span>
            </h1>
            <p style={{ margin: "6px 0 0", fontSize: "0.9rem", color: "var(--muted-fg)" }}>
              Create dynamic topic-based coding rooms with real-time code sync, live JS/HTML runner,
              shared study notes, and MongoDB-persisted room chat.
            </p>
          </div>

          <div className="bb-room-top-grid">
            <CreateRoomCard
              createForm={createForm}
              setCreateForm={setCreateForm}
              onGenerateId={() => setCreateForm((p) => ({ ...p, roomId: `room-${uuidv4().slice(0, 8)}` }))}
              onSubmit={handleCreateRoom}
              creating={creating}
            />
            <JoinRoomCard
              joinRoomId={joinRoomId}
              setJoinRoomId={setJoinRoomId}
              joinPasscode={joinPasscode}
              setJoinPasscode={setJoinPasscode}
              username={username}
              joining={joining}
              onJoin={() => enterRoom(joinRoomId, joinPasscode)}
            />
          </div>

          <RoomDirectory
            rooms={rooms}
            loadingRooms={loadingRooms}
            directoryTab={directoryTab}
            setDirectoryTab={setDirectoryTab}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            filterTopic={filterTopic}
            setFilterTopic={setFilterTopic}
            filterLanguage={filterLanguage}
            setFilterLanguage={setFilterLanguage}
            userEmail={userData.email}
            onJoinRoom={enterRoom}
            onDeleteRoom={handleDeleteRoom}
          />
        </div>
      </main>
    </div>
  );
};

export default CodeRoom;

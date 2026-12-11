import { FiLock, FiSearch, FiUnlock } from "react-icons/fi";
import { TOPICS, LANGUAGES } from "./roomConstants";
import SpotlightCard from "../ui/SpotlightCard";
import { Badge, Button, Card, Input, Select, Spinner } from "../ui/shadcn/primitives";
import { TabsList, TabsTrigger } from "../ui/shadcn/overlays";

const RoomDirectory = ({
  rooms,
  loadingRooms,
  directoryTab,
  setDirectoryTab,
  searchQuery,
  setSearchQuery,
  filterTopic,
  setFilterTopic,
  filterLanguage,
  setFilterLanguage,
  userEmail,
  onJoinRoom,
  onDeleteRoom,
}) => (
  <Card glow style={{ padding: 24 }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 22 }}>
      <TabsList>
        <TabsTrigger active={directoryTab === 0} onClick={() => setDirectoryTab(0)}>🌐 Active Rooms</TabsTrigger>
        <TabsTrigger active={directoryTab === 1} onClick={() => setDirectoryTab(1)}>⭐ My Rooms</TabsTrigger>
      </TabsList>

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ position: "relative", width: 210 }}>
          <FiSearch style={{ position: "absolute", left: 10, top: 11, color: "var(--muted-fg)" }} />
          <Input style={{ paddingLeft: 32 }} placeholder="Search rooms..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
        </div>
        <Select style={{ width: 140 }} value={filterTopic} onChange={(e) => setFilterTopic(e.target.value)}>
          {TOPICS.map((t) => <option key={t} value={t}>{t === "All" ? "All Topics" : t}</option>)}
        </Select>
        <Select style={{ width: 150 }} value={filterLanguage} onChange={(e) => setFilterLanguage(e.target.value)}>
          <option value="All">All Languages</option>
          {LANGUAGES.map((l) => <option key={l.value} value={l.value}>{l.label}</option>)}
        </Select>
      </div>
    </div>

    {loadingRooms ? (
      <Spinner />
    ) : rooms.length === 0 ? (
      <div style={{ textAlign: "center", padding: "36px 0", color: "var(--muted-fg)" }}>
        <p style={{ margin: "0 0 4px" }}>No rooms found matching your filters.</p>
        <small>Create a dynamic room above to start coding &amp; chatting!</small>
      </div>
    ) : (
      <div className="bb-grid-3">
        {rooms.map((room) => {
          const isHost = room.host?.email && room.host.email === userEmail;
          return (
            <SpotlightCard key={room.roomId} style={{ padding: 18 }}>
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
                    <Badge variant="green">{room.topic || "General"}</Badge>
                    <div style={{ display: "flex", gap: 6 }}>
                      <Badge variant="cyan">{room.language}</Badge>
                      <Badge variant={room.isPublic ? "green" : "amber"}>
                        {room.isPublic ? <FiUnlock size={11} /> : <FiLock size={11} />}
                        {room.isPublic ? "Public" : "Private"}
                      </Badge>
                    </div>
                  </div>
                  <h3 style={{ margin: "0 0 6px", fontSize: "1.05rem", fontWeight: 700, color: "var(--card-fg)" }}>
                    {room.name}
                  </h3>
                  <p style={{ margin: 0, fontSize: "0.8rem", color: "var(--muted-fg)", lineHeight: 1.5 }}>
                    {room.description || "Collaborative coding & study room."}
                  </p>
                </div>

                <div style={{ marginTop: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", color: "var(--muted-fg)", marginBottom: 10 }}>
                    <span>Host: {room.host?.username || "Peer"}</span>
                    <span>👥 {room.participantCount || 0} · 💬 {room.messageCount || 0}</span>
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <Button size="sm" style={{ flex: 1 }} onClick={() => onJoinRoom(room.roomId)}>
                      Join Room
                    </Button>
                    {isHost && (
                      <Button size="sm" variant="destructive" onClick={() => onDeleteRoom(room.roomId)}>
                        Delete
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </SpotlightCard>
          );
        })}
      </div>
    )}
  </Card>
);

export default RoomDirectory;

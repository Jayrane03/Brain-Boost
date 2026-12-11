import { Avatar, Badge, Button } from "../ui/shadcn/primitives";

const RoomSidebar = ({ roomMeta, roomId, users, onCopyRoomId, onExit }) => (
  <aside className="bb-ide-sidebar">
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
        <Badge variant="green">{roomMeta.topic || "General"}</Badge>
        <Badge variant={roomMeta.isPublic ? "cyan" : "amber"}>
          {roomMeta.isPublic ? "Public" : "Private"}
        </Badge>
      </div>
      <h2 style={{ margin: "0 0 4px", fontSize: "1.05rem", fontWeight: 700 }}>{roomMeta.name}</h2>
      <div style={{ fontSize: "0.75rem", color: "var(--muted-fg)", marginBottom: 18 }}>ID: {roomId}</div>

      <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--primary)", letterSpacing: "0.06em", marginBottom: 10 }}>
        ONLINE MEMBERS ({users.length})
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 8, maxHeight: "46vh", overflowY: "auto" }}>
        {users
          .filter((u) => u && u.username)
          .map((user, index) => (
            <div
              key={user.socketId || index}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "8px 10px",
                borderRadius: 9,
                background: "var(--bg-elevated)",
                border: "1px solid var(--border-subtle)",
              }}
            >
              <Avatar size={28} name={user.username} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: "0.82rem", fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {user.username}
                </div>
                {user.isHost && <Badge variant="purple">Host</Badge>}
              </div>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--primary)" }} />
            </div>
          ))}
      </div>
    </div>

    <div style={{ display: "flex", flexDirection: "column", gap: 8, paddingTop: 16 }}>
      <Button size="sm" onClick={onCopyRoomId}>📋 Copy Room ID</Button>
      <Button size="sm" variant="destructive" onClick={onExit}>← Exit to Lobby</Button>
    </div>
  </aside>
);

export default RoomSidebar;

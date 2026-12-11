import { Badge, Button, Card } from "../ui/shadcn/primitives";

const AdminRoomsTab = ({ rooms, onJoinRoom, onDeleteRoom }) => (
  <Card style={{ padding: 16 }}>
    {rooms.length === 0 ? (
      <div style={{ textAlign: "center", padding: "24px 0", color: "var(--muted-fg)" }}>No active Code Rooms.</div>
    ) : (
      <div className="sc-table-wrap">
        <table className="sc-table">
          <thead>
            <tr>
              <th>Room</th>
              <th>Topic / Lang</th>
              <th>Host</th>
              <th>Activity</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {rooms.map((r) => (
              <tr key={r.roomId}>
                <td>
                  <div style={{ fontWeight: 700 }}>{r.name}</div>
                  <div style={{ fontSize: "0.74rem", color: "var(--muted-fg)" }}>{r.roomId}</div>
                </td>
                <td>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    <Badge variant="green">{r.topic}</Badge>
                    <Badge variant="cyan">{r.language}</Badge>
                    <Badge variant={r.isPublic ? "green" : "amber"}>{r.isPublic ? "Public" : "Private"}</Badge>
                  </div>
                </td>
                <td style={{ fontSize: "0.8rem" }}>{r.host?.username || "Peer"}</td>
                <td style={{ fontSize: "0.8rem" }}>👥 {r.participantCount} · 💬 {r.messageCount}</td>
                <td>
                  <div style={{ display: "flex", gap: 6 }}>
                    <Button size="xs" variant="secondary" onClick={() => onJoinRoom(r.roomId)}>Inspect</Button>
                    <Button size="xs" variant="destructive" onClick={() => onDeleteRoom(r.roomId)}>Close</Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
  </Card>
);

export default AdminRoomsTab;

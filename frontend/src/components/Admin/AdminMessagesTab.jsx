import { Badge, Button, Card } from "../ui/shadcn/primitives";

const AdminMessagesTab = ({ contacts, notes, onMarkReviewed, onDeleteNote }) => (
  <div className="bb-grid-2">
    <Card style={{ padding: 20 }}>
      <h3 style={{ margin: "0 0 14px", fontSize: "1.05rem" }}>📩 Contact Inquiries ({contacts.length})</h3>
      {contacts.length === 0 ? (
        <div style={{ color: "var(--muted-fg)", fontSize: "0.85rem" }}>No contact messages yet.</div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {contacts.map((m) => (
            <div key={m._id} style={{ padding: 12, borderRadius: 10, background: "var(--bg-elevated)", border: "1px solid var(--border-subtle)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <strong style={{ fontSize: "0.85rem" }}>{m.name} ({m.email})</strong>
                <Badge variant={m.status === "reviewed" ? "green" : "amber"}>{m.status}</Badge>
              </div>
              <div style={{ fontSize: "0.75rem", color: "var(--primary)", marginBottom: 4 }}>{m.subject || "General Inquiry"}</div>
              <p style={{ margin: "0 0 8px", fontSize: "0.84rem", color: "var(--muted-fg)" }}>{m.message}</p>
              {m.status !== "reviewed" && (
                <Button size="xs" onClick={() => onMarkReviewed(m._id)}>Mark Reviewed</Button>
              )}
            </div>
          ))}
        </div>
      )}
    </Card>

    <Card style={{ padding: 20 }}>
      <h3 style={{ margin: "0 0 14px", fontSize: "1.05rem" }}>📝 Shared Notes Moderation ({notes.length})</h3>
      {notes.length === 0 ? (
        <div style={{ color: "var(--muted-fg)", fontSize: "0.85rem" }}>No shared notes yet.</div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {notes.map((n) => (
            <div key={n._id} style={{ padding: 12, borderRadius: 10, background: "var(--bg-elevated)", border: "1px solid var(--border-subtle)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <strong style={{ fontSize: "0.85rem" }}>{n.title}</strong>
                <Badge variant="green">{n.subject}</Badge>
              </div>
              <div style={{ fontSize: "0.75rem", color: "var(--muted-fg)", marginBottom: 8 }}>
                By {n.author?.username} ({n.author?.email})
              </div>
              <Button size="xs" variant="destructive" onClick={() => onDeleteNote(n._id)}>Remove Note</Button>
            </div>
          ))}
        </div>
      )}
    </Card>
  </div>
);

export default AdminMessagesTab;

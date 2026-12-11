import { Badge, Button } from "../ui/shadcn/primitives";
import { Dialog } from "../ui/shadcn/overlays";

const NoteReadModal = ({ selectedNote, onClose }) => (
  <Dialog open={Boolean(selectedNote)} onClose={onClose} title={selectedNote?.title || "Study Note"} maxWidth={640}>
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
      <Badge variant="green">{selectedNote?.subject}</Badge>
      <span style={{ fontSize: "0.78rem", color: "var(--muted-fg)" }}>
        Shared by {selectedNote?.author?.username}
      </span>
    </div>
    <pre style={{ margin: "0 0 16px", whiteSpace: "pre-wrap", fontFamily: "inherit", fontSize: "0.88rem", background: "var(--bg-elevated)", padding: 14, borderRadius: 10, border: "1px solid var(--border-subtle)" }}>
      {selectedNote?.content || selectedNote?.description || "No text content."}
    </pre>
    {selectedNote?.fileUrl && (
      <a href={selectedNote.fileUrl} target="_blank" rel="noreferrer">
        <Button size="sm">Open Attachment ({selectedNote.fileName || "File"})</Button>
      </a>
    )}
  </Dialog>
);

export default NoteReadModal;

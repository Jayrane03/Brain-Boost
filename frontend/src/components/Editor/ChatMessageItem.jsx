import { Avatar, Badge, Button } from "../ui/shadcn/primitives";

const renderAttachment = (msg) => {
  if (!msg.fileUrl) return null;

  if (msg.fileType?.startsWith("image/")) {
    return (
      <a href={msg.fileUrl} target="_blank" rel="noreferrer">
        <img
          src={msg.fileUrl}
          alt={msg.fileName || "attachment"}
          style={{ maxWidth: 210, maxHeight: 170, borderRadius: 8, marginTop: 6, objectFit: "cover" }}
        />
      </a>
    );
  }

  if (msg.fileType === "application/pdf") {
    return (
      <a href={msg.fileUrl} target="_blank" rel="noreferrer" style={{ display: "inline-block", marginTop: 6 }}>
        <Button size="xs" variant="secondary">📄 View PDF ({msg.fileName || "Document"})</Button>
      </a>
    );
  }

  return (
    <a href={msg.fileUrl} download={msg.fileName || true} style={{ display: "inline-block", marginTop: 6 }}>
      <Button size="xs" variant="outline">⬇ Download {msg.fileName || "File"}</Button>
    </a>
  );
};

const ChatMessageItem = ({ msg, isOwn, onLoadCode }) => (
  <div
    style={{
      padding: 10,
      borderRadius: 10,
      background: isOwn ? "rgba(126, 236, 109, 0.1)" : "var(--bg-elevated)",
      border: `1px solid ${isOwn ? "rgba(126, 236, 109, 0.35)" : "var(--border-subtle)"}`,
    }}
  >
    <div style={{ display: "flex", alignItems: "flex-start", gap: 9 }}>
      <Avatar size={26} name={msg.username} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
          <strong style={{ fontSize: "0.76rem", color: "var(--primary)" }}>{msg.username}</strong>
          {msg.date && (
            <span style={{ fontSize: "0.66rem", color: "var(--muted-fg)" }}>
              {new Date(msg.date).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
            </span>
          )}
        </div>

        {msg.text && (
          <div style={{ fontSize: "0.84rem", marginTop: 3, wordBreak: "break-word" }}>{msg.text}</div>
        )}

        {msg.codeSnippet && (
          <div style={{ marginTop: 6 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#090b0e", padding: "4px 8px", borderRadius: "6px 6px 0 0" }}>
              <Badge variant="cyan">{msg.codeLanguage || "code"}</Badge>
              {onLoadCode && (
                <button
                  type="button"
                  onClick={() => onLoadCode(msg.codeSnippet, msg.codeLanguage)}
                  style={{ background: "none", border: "none", color: "var(--primary)", fontSize: "0.7rem", cursor: "pointer", fontWeight: 600 }}
                >
                  Load in Editor
                </button>
              )}
            </div>
            <pre style={{ margin: 0, padding: 8, background: "#07090c", borderRadius: "0 0 6px 6px", border: "1px solid var(--border-subtle)", fontSize: "0.72rem", overflowX: "auto", maxHeight: 145 }}>
              {msg.codeSnippet}
            </pre>
          </div>
        )}

        {renderAttachment(msg)}
      </div>
    </div>
  </div>
);

export default ChatMessageItem;

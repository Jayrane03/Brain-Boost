import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { FiPaperclip, FiTrash2 } from "react-icons/fi";
import { v4 as uuidv4 } from "uuid";
import { apiFetch, validateFileSize } from "../../utils/api";
import ChatMessageItem from "./ChatMessageItem";
import { Button, Input } from "../ui/shadcn/primitives";

const ChatRoom = ({ socket, roomId, username, email, isHost, onLoadCode }) => {
  const [messages, setMessages] = useState([]);
  const [messageText, setMessageText] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [typingUser, setTypingUser] = useState("");
  const [sending, setSending] = useState(false);

  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  useEffect(() => {
    if (!roomId) return;
    apiFetch(`/chat/${encodeURIComponent(roomId)}`)
      .then((data) => Array.isArray(data) && setMessages(data))
      .catch((err) => toast.error(err.message));
  }, [roomId]);

  useEffect(() => {
    if (!socket || !roomId) return;

    const onMessage = (newMessage) => setMessages((prev) => [...prev, newMessage]);
    const onClear = () => setMessages([]);
    const onTyping = ({ username: typer, isTyping }) => {
      if (typer && typer !== username) setTypingUser(isTyping ? typer : "");
    };

    socket.on("receiveMessage", onMessage);
    socket.on("clearMessages", onClear);
    socket.on("userTyping", onTyping);
    return () => {
      socket.off("receiveMessage", onMessage);
      socket.off("clearMessages", onClear);
      socket.off("userTyping", onTyping);
    };
  }, [socket, roomId, username]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typingUser]);

  const handleInputChange = (e) => {
    const val = e.target.value;
    setMessageText(val);
    if (socket && roomId) {
      socket.emit("typing", { roomId, username, isTyping: val.length > 0 });
      clearTimeout(typingTimeoutRef.current);
      typingTimeoutRef.current = setTimeout(() => socket.emit("typing", { roomId, username, isTyping: false }), 1500);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const sizeErr = validateFileSize(file, 15);
    if (sizeErr) {
      toast.error(sizeErr);
      e.target.value = "";
      return;
    }
    setSelectedFile(file);
  };

  const sendMessage = async () => {
    if ((!messageText.trim() && !selectedFile) || !socket) return;
    setSending(true);
    try {
      let fileUrl = null;
      let fileType = null;
      let fileName = null;

      if (selectedFile) {
        const formData = new FormData();
        formData.append("file", selectedFile);
        const uploaded = await apiFetch("/file_upload", { method: "POST", body: formData });
        fileUrl = uploaded.fileUrl;
        fileType = uploaded.fileType;
        fileName = uploaded.fileName || selectedFile.name;
      }

      socket.emit("sendMessage", {
        roomId,
        message: {
          id: uuidv4(),
          username,
          senderEmail: email,
          text: messageText.trim(),
          messageType: fileUrl ? "file" : "text",
          fileUrl,
          fileType,
          fileName,
          date: new Date().toISOString(),
        },
      });
      socket.emit("typing", { roomId, username, isTyping: false });
      setMessageText("");
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSending(false);
    }
  };

  const clearChat = async () => {
    try {
      await apiFetch(`/chat/${encodeURIComponent(roomId)}`, { method: "DELETE" });
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", padding: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 10, borderBottom: "1px solid var(--border-subtle)" }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: "0.95rem" }}>💬 Room Chat</div>
          <div style={{ fontSize: "0.72rem", color: "var(--muted-fg)" }}>MongoDB · {messages.length} messages</div>
        </div>
        {isHost && messages.length > 0 && (
          <Button size="xs" variant="destructive" onClick={clearChat} title="Clear Room Chat">
            <FiTrash2 />
          </Button>
        )}
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "12px 2px", display: "flex", flexDirection: "column", gap: 10 }}>
        {messages.length === 0 ? (
          <div style={{ margin: "auto", textAlign: "center", color: "var(--muted-fg)", fontSize: "0.84rem", padding: "0 16px" }}>
            No messages yet. Say hello or share a code snippet!
          </div>
        ) : (
          messages.map((msg, index) => (
            <ChatMessageItem
              key={msg._id || msg.id || index}
              msg={msg}
              isOwn={(email && msg.senderEmail === email) || msg.username === username}
              onLoadCode={onLoadCode}
            />
          ))
        )}
        {typingUser && <div style={{ fontSize: "0.75rem", color: "var(--primary)", fontStyle: "italic" }}>{typingUser} is typing...</div>}
        <div ref={messagesEndRef} />
      </div>

      {selectedFile && (
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "var(--bg-elevated)", padding: "6px 10px", borderRadius: 8, marginBottom: 8, fontSize: "0.76rem" }}>
          <span style={{ color: "var(--primary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            📎 {selectedFile.name}
          </span>
          <button
            type="button"
            onClick={() => { setSelectedFile(null); if (fileInputRef.current) fileInputRef.current.value = ""; }}
            style={{ background: "none", border: "none", color: "#f87171", cursor: "pointer", fontWeight: 700 }}
          >
            ✕
          </button>
        </div>
      )}

      <div style={{ display: "flex", gap: 8, paddingTop: 10, borderTop: "1px solid var(--border-subtle)", alignItems: "center" }}>
        <Input
          placeholder="Message peers..."
          value={messageText}
          onChange={handleInputChange}
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
        />
        <input
          type="file"
          accept="image/*,application/pdf,.txt,.js,.py,.html,.css,.json"
          style={{ display: "none" }}
          id="chat-file-upload"
          ref={fileInputRef}
          onChange={handleFileChange}
        />
        <label htmlFor="chat-file-upload" style={{ margin: 0, cursor: "pointer" }}>
          <span className={`sc-btn sc-btn-sm ${selectedFile ? "sc-btn-primary" : "sc-btn-outline"}`}>
            <FiPaperclip />
          </span>
        </label>
        <Button size="sm" loading={sending} onClick={sendMessage}>Send</Button>
      </div>
    </div>
  );
};

export default ChatRoom;

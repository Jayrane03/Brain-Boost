import { useEffect, useRef, useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import ChatRoom from "./chatRoom";
import RoomSidebar from "./RoomSidebar";
import CodeWorkspace from "./CodeWorkspace";
import { LANGUAGE_TEMPLATES } from "./roomConstants";
import { executeRoomCode } from "./codeRunner";
import { useRoomSocket } from "./useRoomSocket";
import { loadRoomAndProfile, saveRoomToMongo, publishNotesFromRoom, mergeRoomMeta } from "./roomHelpers";

const EditorPage = () => {
  const { roomId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const codeEmitTimerRef = useRef(null);
  const notesEmitTimerRef = useRef(null);

  const [userProfile, setUserProfile] = useState({
    userId: location.state?.userId || "",
    username: location.state?.username || "",
    email: location.state?.email || "",
  });
  const [roomMeta, setRoomMeta] = useState({
    name: `Room ${roomId}`, description: "", topic: "General", language: "javascript", isPublic: true, host: { username: "", email: "" },
  });
  const [users, setUsers] = useState([]);
  const [code, setCode] = useState(LANGUAGE_TEMPLATES.javascript);
  const [notes, setNotes] = useState("# Shared Study Notes\n");
  const [outputLines, setOutputLines] = useState([]);
  const [htmlPreview, setHtmlPreview] = useState("");
  const [saving, setSaving] = useState(false);
  const [publishingNotes, setPublishingNotes] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("authToken")) return navigate("/");
    loadRoomAndProfile(roomId, location.state)
      .then(({ resolvedUser, roomData }) => {
        setUserProfile(resolvedUser);
        if (roomData) {
          setRoomMeta((prev) => mergeRoomMeta(prev, roomData, roomId));
          if (typeof roomData.code === "string" && roomData.code.length > 0) setCode(roomData.code);
          if (typeof roomData.notes === "string") setNotes(roomData.notes);
        }
      })
      .catch((err) => {
        if (err.status === 401) {
          localStorage.removeItem("authToken");
          navigate("/");
        }
      });
  }, [roomId, location.state, navigate]);

  const { socket, socketRef } = useRoomSocket({
    roomId,
    userProfile,
    onRoomState: (state) => {
      setRoomMeta((prev) => mergeRoomMeta(prev, state, roomId));
      if (typeof state.code === "string" && state.code.length > 0) setCode(state.code);
      if (typeof state.notes === "string") setNotes(state.notes);
    },
    onUsers: (updatedUsers) => Array.isArray(updatedUsers) && setUsers(updatedUsers),
    onUserJoined: ({ username }) => toast.success(`${username} joined`),
    onUserLeft: ({ clients, username }) => {
      if (Array.isArray(clients)) setUsers(clients);
      if (username) toast(`${username} left`);
    },
    onCodeUpdate: ({ code: c, language: l }) => {
      if (typeof c === "string") setCode(c);
      if (l) setRoomMeta((p) => ({ ...p, language: l }));
    },
    onLanguageUpdate: ({ language: l, code: c }) => {
      if (l) setRoomMeta((p) => ({ ...p, language: l }));
      if (typeof c === "string") setCode(c);
    },
    onNotesUpdate: ({ notes: n }) => typeof n === "string" && setNotes(n),
    onRoomClosed: ({ message }) => {
      toast.error(message || "Room closed");
      navigate("/room");
    },
  });

  const handleCodeChange = (nextCode) => {
    setCode(nextCode);
    if (!socketRef.current) return;
    clearTimeout(codeEmitTimerRef.current);
    codeEmitTimerRef.current = setTimeout(() => {
      socketRef.current?.emit("codeChange", { roomId, code: nextCode, language: roomMeta.language });
    }, 120);
  };

  const handleNotesChange = (e) => {
    const nextNotes = e.target.value;
    setNotes(nextNotes);
    if (!socketRef.current) return;
    clearTimeout(notesEmitTimerRef.current);
    notesEmitTimerRef.current = setTimeout(() => {
      socketRef.current?.emit("notesChange", { roomId, notes: nextNotes });
    }, 150);
  };

  const saveRoomToDb = async () => {
    setSaving(true);
    try {
      await saveRoomToMongo(roomId, code, notes, roomMeta.language);
      toast.success("Saved to MongoDB");
    } catch (err) { toast.error(err.message); } finally { setSaving(false); }
  };

  const publishNotesToHub = async () => {
    if (!notes.trim()) return;
    setPublishingNotes(true);
    try {
      await publishNotesFromRoom(roomId, roomMeta, notes);
      toast.success("Published to Notes Hub!");
    } catch (err) { toast.error(err.message); } finally { setPublishingNotes(false); }
  };

  const shareSnippet = () => {
    if (!socketRef.current || !code.trim()) return;
    socketRef.current.emit("sendMessage", {
      roomId,
      message: {
        username: userProfile.username,
        senderEmail: userProfile.email,
        text: `Shared a ${roomMeta.language} snippet:`,
        messageType: "code",
        codeSnippet: code,
        codeLanguage: roomMeta.language,
        date: new Date().toISOString(),
      },
    });
    toast.success("Snippet shared to chat!");
  };

  const isHost = Boolean(roomMeta.host?.email) && roomMeta.host.email === userProfile.email;

  return (
    <div className="bb-ide-shell">
      <RoomSidebar
        roomMeta={roomMeta}
        roomId={roomId}
        users={users}
        onCopyRoomId={() => navigator.clipboard.writeText(roomId).then(() => toast.success("Room ID copied!"))}
        onExit={() => navigate("/room")}
      />
      <CodeWorkspace
        language={roomMeta.language}
        code={code}
        notes={notes}
        outputLines={outputLines}
        htmlPreview={htmlPreview}
        saving={saving}
        publishingNotes={publishingNotes}
        onLanguageChange={(e) => {
          const nextLang = e.target.value;
          setRoomMeta((prev) => ({ ...prev, language: nextLang }));
          socketRef.current?.emit("languageChange", { roomId, language: nextLang });
        }}
        onCodeChange={handleCodeChange}
        onNotesChange={handleNotesChange}
        onRunCode={() => {
          const res = executeRoomCode(roomMeta.language, code);
          setHtmlPreview(res.htmlPreview);
          setOutputLines(res.outputLines);
        }}
        onShareSnippet={shareSnippet}
        onSave={saveRoomToDb}
        onPublishNotes={publishNotesToHub}
        onClearOutput={() => { setOutputLines([]); setHtmlPreview(""); }}
      />
      <div className="bb-ide-chat">
        <ChatRoom
          socket={socket}
          roomId={roomId}
          username={userProfile.username || "Student"}
          email={userProfile.email}
          isHost={isHost}
          onLoadCode={(snippet, lang) => {
            setCode(snippet);
            if (lang) setRoomMeta((p) => ({ ...p, language: lang }));
            socketRef.current?.emit("codeChange", { roomId, code: snippet, language: lang || roomMeta.language });
          }}
        />
      </div>
    </div>
  );
};

export default EditorPage;

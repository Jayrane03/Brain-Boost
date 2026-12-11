import { useEffect, useRef, useState } from "react";
import { initSocket } from "../../socket";

export function useRoomSocket({
  roomId,
  userProfile,
  onRoomState,
  onUsers,
  onUserJoined,
  onUserLeft,
  onCodeUpdate,
  onLanguageUpdate,
  onNotesUpdate,
  onRoomClosed,
}) {
  const [socket, setSocket] = useState(null);
  const socketRef = useRef(null);
  const handlersRef = useRef({
    onRoomState,
    onUsers,
    onUserJoined,
    onUserLeft,
    onCodeUpdate,
    onLanguageUpdate,
    onNotesUpdate,
    onRoomClosed,
  });

  useEffect(() => {
    handlersRef.current = {
      onRoomState,
      onUsers,
      onUserJoined,
      onUserLeft,
      onCodeUpdate,
      onLanguageUpdate,
      onNotesUpdate,
      onRoomClosed,
    };
  });

  useEffect(() => {
    if (!userProfile.username || !roomId) return;

    const s = initSocket(userProfile.username);
    socketRef.current = s;
    setSocket(s);

    s.on("connect", () => {
      s.emit("joinRoom", {
        roomId,
        userId: userProfile.userId,
        username: userProfile.username,
        email: userProfile.email,
      });
    });

    s.on("roomState", (data) => handlersRef.current.onRoomState?.(data));
    s.on("updateUsers", (users) => handlersRef.current.onUsers?.(users));
    s.on("userJoined", (payload) => handlersRef.current.onUserJoined?.(payload));
    s.on("user-left", (payload) => handlersRef.current.onUserLeft?.(payload));
    s.on("codeUpdate", (payload) => handlersRef.current.onCodeUpdate?.(payload));
    s.on("languageUpdate", (payload) => handlersRef.current.onLanguageUpdate?.(payload));
    s.on("notesUpdate", (payload) => handlersRef.current.onNotesUpdate?.(payload));
    s.on("roomClosed", (payload) => handlersRef.current.onRoomClosed?.(payload));

    return () => {
      s.disconnect();
      socketRef.current = null;
      setSocket(null);
    };
  }, [roomId, userProfile.username, userProfile.email, userProfile.userId]);

  return { socket, socketRef };
}

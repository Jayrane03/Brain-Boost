import { apiFetch } from "../../utils/api";

export async function loadRoomAndProfile(roomId, initialState) {
  let resolvedUser = {
    userId: initialState?.userId || "",
    username: initialState?.username || "",
    email: initialState?.email || "",
  };

  if (!resolvedUser.username || !resolvedUser.email) {
    const prof = await apiFetch("/profile");
    resolvedUser = {
      userId: prof._id || "",
      username: `${prof.firstName || ""} ${prof.lastName || ""}`.trim() || "Student",
      email: prof.email || "",
    };
  }

  let roomData = null;
  try {
    roomData = await apiFetch(`/api/rooms/${encodeURIComponent(roomId)}`);
  } catch {
    // Room created dynamically via socket joinRoom
  }

  return { resolvedUser, roomData };
}

export async function saveRoomToMongo(roomId, code, notes, language) {
  return apiFetch(`/api/rooms/${encodeURIComponent(roomId)}`, {
    method: "PUT",
    body: JSON.stringify({ code, notes, language }),
  });
}

export function mergeRoomMeta(prev, data, fallbackId) {
  return {
    name: data.name || prev.name || `Room ${fallbackId}`,
    description: data.description ?? prev.description,
    topic: data.topic || prev.topic,
    language: data.language || prev.language,
    isPublic: data.isPublic !== undefined ? data.isPublic : prev.isPublic,
    host: data.host || prev.host,
  };
}

export async function publishNotesFromRoom(roomId, roomMeta, notes) {
  return apiFetch("/api/notes", {
    method: "POST",
    body: JSON.stringify({
      title: `${roomMeta.name} - Study Notes`,
      subject: roomMeta.topic || "General",
      description: `Shared from Code Room (${roomId})`,
      content: notes,
      tags: [roomMeta.topic, roomMeta.language].filter(Boolean),
      roomRef: roomId,
    }),
  });
}

const RoomModel = require("../models/Room");

const roomSocketMap = new Map();

const getRoomClients = (roomId, hostEmail = "") => {
  const seen = new Map();
  for (const [socketId, info] of roomSocketMap.entries()) {
    if (info.roomId === roomId) {
      const key = info.email || info.username || socketId;
      seen.set(key, {
        socketId,
        userId: info.userId || "",
        username: info.username || "Guest",
        email: info.email || "",
        isHost: Boolean(hostEmail && info.email === hostEmail),
      });
    }
  }
  return Array.from(seen.values());
};

module.exports = (io) => {
  io.on("connection", (socket) => {
    socket.on("joinRoom", async ({ roomId, userId, username, email, name, language, topic }) => {
      if (!roomId) return;
      const cleanUsername = (username || "Guest").trim();
      const cleanEmail = (email || "").trim().toLowerCase();

      try {
        let room = await RoomModel.findOne({ roomId });
        if (!room) {
          room = await RoomModel.create({
            roomId,
            name: name || `Room ${roomId.slice(0, 8)}`,
            topic: topic || "General",
            language: language || "javascript",
            host: { userId: userId || "", username: cleanUsername, email: cleanEmail },
            code: `// Welcome to ${name || "BrainBoost Code Room"}!\nconsole.log("Happy coding!");\n`,
            notes: "# Shared Study Notes\nCollaborate on ideas or questions here.\n",
            users: cleanEmail ? [cleanEmail] : [],
            participants: [{ userId: userId || "", username: cleanUsername, email: cleanEmail }],
            messages: [],
          });
        } else {
          if (cleanEmail && !room.users.includes(cleanEmail)) room.users.push(cleanEmail);
          const hasP = room.participants.some(
            (p) => (cleanEmail && p.email === cleanEmail) || p.username === cleanUsername
          );
          if (!hasP) {
            room.participants.push({ userId: userId || "", username: cleanUsername, email: cleanEmail });
          }
          room.lastActivity = new Date();
          await room.save();
        }

        socket.join(roomId);
        roomSocketMap.set(socket.id, {
          roomId,
          userId: userId || "",
          username: cleanUsername,
          email: cleanEmail,
        });

        const clients = getRoomClients(roomId, room.host?.email);
        socket.emit("roomState", {
          roomId: room.roomId,
          name: room.name,
          description: room.description,
          topic: room.topic,
          language: room.language,
          isPublic: room.isPublic,
          host: room.host,
          code: room.code || "",
          notes: room.notes || "",
        });
        io.to(roomId).emit("updateUsers", clients);
        socket.to(roomId).emit("userJoined", { username: cleanUsername, clients });
      } catch (err) {
        console.error("❌ Error in joinRoom:", err.message);
        socket.emit("roomError", { message: "Failed to join room" });
      }
    });

    socket.on("codeChange", async ({ roomId, code, language }) => {
      if (!roomId || typeof code !== "string") return;
      const sender = roomSocketMap.get(socket.id);
      socket.to(roomId).emit("codeUpdate", { code, language, updatedBy: sender?.username || "Peer" });
      try {
        const update = { code, lastActivity: new Date() };
        if (language) update.language = language;
        await RoomModel.updateOne({ roomId }, { $set: update });
      } catch (err) {
        console.error("❌ Error saving code:", err.message);
      }
    });

    socket.on("languageChange", async ({ roomId, language, code }) => {
      if (!roomId || !language) return;
      const update = { language, lastActivity: new Date() };
      if (typeof code === "string") update.code = code;
      try {
        await RoomModel.updateOne({ roomId }, { $set: update });
        io.to(roomId).emit("languageUpdate", { language, code });
      } catch (err) {
        console.error("❌ Error changing language:", err.message);
      }
    });

    socket.on("notesChange", async ({ roomId, notes }) => {
      if (!roomId || typeof notes !== "string") return;
      socket.to(roomId).emit("notesUpdate", { notes });
      try {
        await RoomModel.updateOne({ roomId }, { $set: { notes, lastActivity: new Date() } });
      } catch (err) {
        console.error("❌ Error saving notes:", err.message);
      }
    });

    socket.on("typing", ({ roomId, username, isTyping }) => {
      if (roomId) socket.to(roomId).emit("userTyping", { username, isTyping });
    });

    socket.on("sendMessage", async ({ roomId, message }) => {
      try {
        if (!roomId || !message) return;
        const newMsg = {
          sender: message.username || "Guest",
          senderEmail: message.senderEmail || "",
          message: message.text || "",
          messageType: message.messageType || (message.codeSnippet ? "code" : message.fileUrl ? "file" : "text"),
          codeSnippet: message.codeSnippet || "",
          codeLanguage: message.codeLanguage || "",
          fileUrl: message.fileUrl || null,
          fileType: message.fileType || null,
          fileName: message.fileName || null,
          timestamp: message.date ? new Date(message.date) : new Date(),
        };

        const updatedRoom = await RoomModel.findOneAndUpdate(
          { roomId },
          { $push: { messages: newMsg }, $set: { lastActivity: new Date() } },
          { new: true, upsert: true }
        );
        const savedMsg = updatedRoom.messages[updatedRoom.messages.length - 1];

        io.to(roomId).emit("receiveMessage", {
          _id: savedMsg?._id,
          username: newMsg.sender,
          senderEmail: newMsg.senderEmail,
          text: newMsg.message,
          messageType: newMsg.messageType,
          codeSnippet: newMsg.codeSnippet,
          codeLanguage: newMsg.codeLanguage,
          fileUrl: newMsg.fileUrl,
          fileType: newMsg.fileType,
          fileName: newMsg.fileName,
          date: newMsg.timestamp,
        });
      } catch (err) {
        console.error("❌ Error handling message:", err.message);
      }
    });

    socket.on("disconnect", async () => {
      const info = roomSocketMap.get(socket.id);
      if (!info) return;
      roomSocketMap.delete(socket.id);
      const { roomId, username } = info;
      try {
        const room = await RoomModel.findOne({ roomId }).select("host");
        const clients = getRoomClients(roomId, room?.host?.email);
        io.to(roomId).emit("user-left", { clients, username });
        io.to(roomId).emit("updateUsers", clients);
      } catch {
        const clients = getRoomClients(roomId);
        io.to(roomId).emit("user-left", { clients, username });
        io.to(roomId).emit("updateUsers", clients);
      }
    });
  });
};

const express = require("express");
const { v4: uuidv4 } = require("uuid");
const RoomModel = require("../models/Room");
const authenticateToken = require("../middleware/auth");
const { STARTER_CODE } = require("../utils/roomTemplates");

const formatRoomSummary = (room) => ({
  _id: room._id,
  roomId: room.roomId,
  name: room.name,
  description: room.description,
  topic: room.topic,
  language: room.language,
  isPublic: room.isPublic,
  hasPasscode: Boolean(room.passcode),
  host: room.host,
  participantCount: room.participants?.length || room.users?.length || 0,
  messageCount: room.messages?.length || 0,
  courseRef: room.courseRef,
  lastActivity: room.lastActivity || room.updatedAt,
  createdAt: room.createdAt,
});

module.exports = (io) => {
  const router = express.Router();

  router.get("/api/rooms", authenticateToken, async (req, res, next) => {
    try {
      const { topic, language, search, mine } = req.query;
      const userEmail = req.user.email;
      const filter = { isActive: true };

      if (mine === "true") {
        filter.$or = [{ "host.email": userEmail }, { users: userEmail }];
      } else {
        filter.$or = [{ isPublic: true }, { "host.email": userEmail }, { users: userEmail }];
      }
      if (topic && topic !== "All") filter.topic = topic;
      if (language && language !== "All") filter.language = language;
      if (search && search.trim()) {
        const regex = new RegExp(search.trim(), "i");
        filter.$and = [
          { $or: [{ name: regex }, { description: regex }, { roomId: regex }, { topic: regex }] },
        ];
      }

      const fullRooms = await RoomModel.find(filter)
        .select("roomId name description topic language isPublic passcode host users participants messages courseRef lastActivity createdAt updatedAt")
        .sort({ lastActivity: -1 })
        .limit(50);

      res.status(200).json(fullRooms.map(formatRoomSummary));
    } catch (error) {
      next(error);
    }
  });

  router.post("/api/rooms", authenticateToken, async (req, res, next) => {
    try {
      const { roomId, name, description, topic, language, isPublic, passcode, code, notes, courseRef } = req.body;
      const selectedLang = STARTER_CODE[language] ? language : "javascript";
      const cleanRoomId =
        roomId && roomId.trim() ? roomId.trim().replace(/\s+/g, "-") : `room-${uuidv4().slice(0, 8)}`;

      const existing = await RoomModel.findOne({ roomId: cleanRoomId });
      if (existing) {
        return res.status(409).json({ message: "A room with this Room ID already exists." });
      }

      const username = `${req.user.firstName || ""} ${req.user.lastName || ""}`.trim() || req.user.email;
      const newRoom = await RoomModel.create({
        roomId: cleanRoomId,
        name: (name && name.trim()) || "Collaborative Study Room",
        description: (description && description.trim()) || "",
        topic: (topic && topic.trim()) || "General",
        language: selectedLang,
        isPublic: isPublic !== false,
        passcode: isPublic === false && passcode ? String(passcode).trim() : "",
        host: { userId: String(req.user.userId || ""), username, email: req.user.email },
        code: typeof code === "string" && code.length > 0 ? code : STARTER_CODE[selectedLang],
        notes: typeof notes === "string" ? notes : `# ${name || "Study Notes"}\n- Collaborate in real time.\n`,
        users: [req.user.email],
        participants: [{ userId: String(req.user.userId || ""), username, email: req.user.email }],
        courseRef: courseRef ? Number(courseRef) : null,
        lastActivity: new Date(),
      });

      res.status(201).json({
        status: "OK",
        room: { ...formatRoomSummary(newRoom), code: newRoom.code, notes: newRoom.notes },
      });
    } catch (error) {
      next(error);
    }
  });

  router.get("/api/rooms/:roomId", authenticateToken, async (req, res, next) => {
    try {
      const room = await RoomModel.findOne({ roomId: req.params.roomId });
      if (!room) return res.status(404).json({ message: "Room not found" });

      res.status(200).json({
        ...formatRoomSummary(room),
        code: room.code || STARTER_CODE[room.language] || "",
        notes: room.notes || "",
        participants: room.participants || [],
      });
    } catch (error) {
      next(error);
    }
  });

  router.post("/api/rooms/:roomId/verify", authenticateToken, async (req, res, next) => {
    try {
      const room = await RoomModel.findOne({ roomId: req.params.roomId });
      if (!room) return res.status(404).json({ message: "Room not found" });

      if (!room.passcode || room.host?.email === req.user.email || room.passcode === String(req.body.passcode || "").trim()) {
        return res.status(200).json({ valid: true });
      }
      return res.status(403).json({ valid: false, message: "Invalid room passcode" });
    } catch (error) {
      next(error);
    }
  });

  router.put("/api/rooms/:roomId", authenticateToken, async (req, res, next) => {
    try {
      const { name, description, topic, language, code, notes, isPublic } = req.body;
      const updateFields = { lastActivity: new Date() };
      if (name !== undefined) updateFields.name = name.trim();
      if (description !== undefined) updateFields.description = description.trim();
      if (topic !== undefined) updateFields.topic = topic.trim();
      if (language !== undefined && STARTER_CODE[language]) updateFields.language = language;
      if (code !== undefined) updateFields.code = code;
      if (notes !== undefined) updateFields.notes = notes;
      if (isPublic !== undefined) updateFields.isPublic = Boolean(isPublic);

      const room = await RoomModel.findOneAndUpdate({ roomId: req.params.roomId }, { $set: updateFields }, { new: true });
      if (!room) return res.status(404).json({ message: "Room not found" });

      res.status(200).json({ status: "OK", room: formatRoomSummary(room) });
    } catch (error) {
      next(error);
    }
  });

  router.delete("/api/rooms/:roomId", authenticateToken, async (req, res, next) => {
    try {
      const room = await RoomModel.findOne({ roomId: req.params.roomId });
      if (!room) return res.status(404).json({ message: "Room not found" });
      if (room.host?.email && room.host.email !== req.user.email && req.user.role !== "admin") {
        return res.status(403).json({ message: "Only the room host or admin can delete this room" });
      }
      await RoomModel.deleteOne({ roomId: req.params.roomId });
      io.to(req.params.roomId).emit("roomClosed", { roomId: req.params.roomId, message: "Room was closed." });
      res.status(200).json({ status: "OK", message: "Room deleted successfully" });
    } catch (error) {
      next(error);
    }
  });

  router.get("/chat/:roomId", async (req, res, next) => {
    try {
      const room = await RoomModel.findOne({ roomId: req.params.roomId });
      if (!room) return res.status(200).json([]);
      const formatted = room.messages.map((msg) => ({
        _id: msg._id,
        username: msg.sender,
        senderEmail: msg.senderEmail || "",
        text: msg.message,
        messageType: msg.messageType || "text",
        codeSnippet: msg.codeSnippet || "",
        codeLanguage: msg.codeLanguage || "",
        fileUrl: msg.fileUrl || null,
        fileType: msg.fileType || null,
        fileName: msg.fileName || null,
        date: msg.timestamp,
      }));
      res.status(200).json(formatted);
    } catch (err) {
      next(err);
    }
  });

  router.delete("/chat/:roomId", async (req, res, next) => {
    try {
      const room = await RoomModel.findOneAndUpdate({ roomId: req.params.roomId }, { $set: { messages: [] } }, { new: true });
      if (!room) return res.status(404).json({ error: "Room not found" });
      io.to(req.params.roomId).emit("clearMessages");
      res.status(200).json({ message: "Chat cleared successfully" });
    } catch (err) {
      next(err);
    }
  });

  return router;
};

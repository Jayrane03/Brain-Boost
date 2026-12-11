const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
  sender: { type: String, required: true },
  senderEmail: { type: String, default: "" },
  message: { type: String, default: "" },
  messageType: {
    type: String,
    enum: ["text", "code", "file", "system"],
    default: "text",
  },
  codeSnippet: { type: String, default: "" },
  codeLanguage: { type: String, default: "" },
  fileUrl: { type: String, default: null },
  fileType: { type: String, default: null },
  fileName: { type: String, default: null },
  timestamp: { type: Date, default: Date.now },
});

const participantSchema = new mongoose.Schema(
  {
    userId: { type: String, default: "" },
    username: { type: String, required: true },
    email: { type: String, default: "" },
    joinedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const roomSchema = new mongoose.Schema(
  {
    roomId: { type: String, required: true, unique: true, index: true, trim: true },
    name: { type: String, required: true, trim: true, default: "Study Code Room" },
    description: { type: String, default: "" },
    topic: { type: String, default: "General" },
    language: {
      type: String,
      enum: ["javascript", "python", "html", "css", "java", "cpp", "typescript"],
      default: "javascript",
    },
    isPublic: { type: Boolean, default: true },
    passcode: { type: String, default: "" },
    host: {
      userId: { type: String, default: "" },
      username: { type: String, default: "Host" },
      email: { type: String, default: "" },
    },
    code: { type: String, default: "" },
    notes: { type: String, default: "" },
    users: { type: [String], default: [] },
    participants: { type: [participantSchema], default: [] },
    messages: { type: [messageSchema], default: [] },
    maxParticipants: { type: Number, default: 25 },
    courseRef: { type: Number, default: null },
    isActive: { type: Boolean, default: true },
    lastActivity: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Room", roomSchema);

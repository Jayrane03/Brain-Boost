const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    subject: { type: String, default: "General", trim: true },
    description: { type: String, default: "", trim: true },
    content: { type: String, default: "" },
    fileUrl: { type: String, default: null },
    fileType: { type: String, default: null },
    fileName: { type: String, default: null },
    tags: { type: [String], default: [] },
    courseRef: { type: Number, default: null },
    roomRef: { type: String, default: null },
    author: {
      userId: { type: String, default: "" },
      username: { type: String, required: true },
      email: { type: String, required: true, lowercase: true },
    },
    likes: { type: [String], default: [] },
    bookmarks: { type: [String], default: [] },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Note", noteSchema);

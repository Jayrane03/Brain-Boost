require("./utils/nodeCompat");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });
const express = require("express");
const cors = require("cors");
const fs = require("fs");
const http = require("http");
const { Server } = require("socket.io");

const authRoutes = require("./routes/auth-routes.js");
const profileRoutes = require("./routes/profile-routes.js");
const courseRoutes = require("./routes/course-routes.js");
const noteRoutes = require("./routes/note-routes.js");
const quizRoutes = require("./routes/quiz-routes.js");
const createRoomRoutes = require("./routes/room-routes.js");
const createAdminRoutes = require("./routes/admin-routes.js");
const setupRoomSocket = require("./socket/roomSocket.js");
const connectDB = require("./utils/db.js");
const { seedCourses } = require("./utils/seedCourses.js");
const { uploadsDir, fileUpload } = require("./utils/upload.js");
const errorHandler = require("./middleware/errorHandler.js");

const app = express();
const server = http.createServer(app);

const allowedOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "https://brain-boost-1.onrender.com",
  "https://brain-boost.onrender.com",
  process.env.CLIENT_URL,
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => callback(null, true),
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: false }));
app.use("/uploads", express.static(uploadsDir));

const io = new Server(server, {
  cors: {
    origin: allowedOrigins,
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  },
});

app.use(authRoutes);
app.use(profileRoutes);
app.use(courseRoutes);
app.use(noteRoutes);
app.use(quizRoutes);
app.use(createRoomRoutes(io));
app.use(createAdminRoutes(io));

app.post("/file_upload", fileUpload.single("file"), (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No file uploaded" });
  const fileUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
  res.status(200).json({
    fileUrl,
    fileType: req.file.mimetype,
    fileName: req.file.originalname,
  });
});

setupRoomSocket(io);

app.get("/api/health", (req, res) => res.json({ status: "OK", service: "BrainBoost API" }));
app.get("/", (req, res) => res.send("✅ BrainBoost API is working!"));

if (process.env.NODE_ENV === "production") {
  const distPath = path.join(__dirname, "..", "frontend", "dist");
  if (fs.existsSync(distPath)) {
    app.use(express.static(distPath));
    app.get("*", (req, res) => res.sendFile(path.resolve(distPath, "index.html")));
  }
}

// Always return JSON for unknown API routes & errors (never HTML <!DOCTYPE...>)
app.use("/api/*", (req, res) => {
  res.status(404).json({ status: "Error", message: "API endpoint not found" });
});
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
connectDB()
  .then(async () => {
    await seedCourses();
    server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((err) => console.error("❌ Failed to connect to MongoDB:", err.message));

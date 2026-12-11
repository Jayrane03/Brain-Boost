const multer = require("multer");
const path = require("path");
const fs = require("fs");

const uploadsDir = path.join(__dirname, "..", "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const safeName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, "_");
    cb(null, `${Date.now()}-${safeName}`);
  },
});

const photoUpload = multer({
  storage,
  limits: { fileSize: 1024 * 1024 * 10 }, // 10MB for profile photos
});

const fileUpload = multer({
  storage,
  limits: { fileSize: 1024 * 1024 * 15 }, // 15MB for room chat & study notes
});

module.exports = {
  uploadsDir,
  photoUpload,
  fileUpload,
};

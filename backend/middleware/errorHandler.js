const multer = require("multer");

const errorHandler = (err, req, res, next) => {
  console.error("❌ Error:", err.name, err.message);

  if (err instanceof multer.MulterError) {
    if (err.code === "LIMIT_FILE_SIZE") {
      return res.status(413).json({
        status: "Error",
        code: "FILE_TOO_LARGE",
        message: "File is too large. Maximum allowed file size is 10MB for photos and 15MB for attachments.",
      });
    }
    return res.status(400).json({
      status: "Error",
      code: err.code || "UPLOAD_ERROR",
      message: err.message || "File upload failed.",
    });
  }

  if (err.name === "ValidationError") {
    return res.status(400).json({
      status: "Error",
      code: "VALIDATION_ERROR",
      message: err.message,
    });
  }

  if (err.name === "CastError") {
    return res.status(400).json({
      status: "Error",
      code: "INVALID_ID",
      message: "Invalid resource identifier.",
    });
  }

  const statusCode = err.statusCode || 500;
  return res.status(statusCode).json({
    status: "Error",
    code: err.code || "INTERNAL_ERROR",
    message: err.message || "Internal Server Error",
  });
};

module.exports = errorHandler;

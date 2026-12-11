// Compatibility shim for Node.js v25+ where buffer.SlowBuffer was removed
// (needed by jsonwebtoken -> jwa -> buffer-equal-constant-time)
const buffer = require("buffer");
if (!buffer.SlowBuffer) {
  buffer.SlowBuffer = buffer.Buffer;
}

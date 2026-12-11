import { io } from "socket.io-client";
import BASE_URL from "./services";

export const initSocket = (username = "Guest") => {
  return io(BASE_URL, {
    transports: ["websocket", "polling"],
    reconnectionAttempts: 5,
    timeout: 10000,
    query: { username },
  });
};

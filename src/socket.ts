"use client";

import { io } from "socket.io-client";

export const socket = io("http://localhost:9010", {
  transports: ["websocket", "polling"],
});

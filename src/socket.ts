"use client";

import { io } from "socket.io-client";
import { env } from "@/src/config/env";

export const socket = io(env.BASE_URL_SOCKET, {
  transports: ["websocket", "polling"],
});

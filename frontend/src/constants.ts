/** WebSocket adresi. VITE_WS_URL env ile override edilir. */
export const WS_URL = import.meta.env.VITE_WS_URL ?? "ws://127.0.0.1:3333/ws";

/** Backend ile uyumlu event isimleri (client → server). */
export const WS_EVENTS = {
  JOIN: "join",
  MESSAGE: "message",
} as const;

/** Sunucudan gelen event isimleri (server → client). */
export const WS_SERVER_EVENTS = {
  USER_JOINED: "user_joined",
  USER_LEFT: "user_left",
  MESSAGE: "message",
} as const;

/** Listede tutulacak maksimum mesaj sayısı (performans). */
export const MAX_MESSAGES = 500;

/** Kullanıcı adı: minimum karakter. */
export const MIN_USERNAME_LENGTH = 2;

/** Kullanıcı adı: maksimum karakter. */
export const MAX_USERNAME_LENGTH = 30;

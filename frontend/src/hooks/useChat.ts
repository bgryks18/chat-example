import { useState, useCallback, useEffect, useRef } from "react";
import type { DisplayMessage, ServerEvent } from "../types/chat";
import { WS_URL, WS_EVENTS, WS_SERVER_EVENTS, MAX_MESSAGES } from "../constants";

export type ConnectionStatus =
  | "connecting"
  | "connected"
  | "disconnected"
  | "error";

const send = (ws: WebSocket, event: string, data: object): void => {
  if (ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify({ event, data }));
  }
};

export const useChat = (username: string) => {
  const [messages, setMessages] = useState<DisplayMessage[]>([]);
  const [connectionStatus, setConnectionStatus] =
    useState<ConnectionStatus>("disconnected");
  const [reconnectTrigger, setReconnectTrigger] = useState(0);
  const wsRef = useRef<WebSocket | null>(null);
  const nextIdRef = useRef(0);

  const connected = connectionStatus === "connected";

  const addMessage = useCallback((msg: DisplayMessage) => {
    setMessages((prev) => {
      const next = [...prev, { ...msg, id: `m-${nextIdRef.current++}` }];
      return next.length > MAX_MESSAGES ? next.slice(-MAX_MESSAGES) : next;
    });
  }, []);

  useEffect(() => {
    const trimmed = username.trim();
    if (!trimmed) return;

    /* eslint-disable-next-line react-hooks/set-state-in-effect -- connecting state sync with WS lifecycle */
    setConnectionStatus("connecting");
    const ws = new WebSocket(WS_URL);
    wsRef.current = ws;

    ws.onopen = () => {
      setConnectionStatus("connected");
      send(ws, WS_EVENTS.JOIN, { username: trimmed });
    };

    ws.onmessage = (e) => {
      try {
        const payload = JSON.parse(e.data) as ServerEvent;
        if (payload.event === WS_SERVER_EVENTS.USER_JOINED) {
          addMessage({
            id: "",
            type: "system",
            text: `${payload.username} sohbete katıldı.`,
          });
        } else if (payload.event === WS_SERVER_EVENTS.USER_LEFT) {
          addMessage({
            id: "",
            type: "system",
            text: `${payload.username} ayrıldı.`,
          });
        } else if (payload.event === WS_SERVER_EVENTS.MESSAGE) {
          addMessage({
            id: "",
            type: "message",
            user: payload.user,
            text: payload.text,
            timestamp: payload.timestamp,
          });
        }
      } catch {
        // ignore parse errors
      }
    };

    ws.onclose = () => {
      setConnectionStatus("disconnected");
      wsRef.current = null;
    };

    ws.onerror = () => {
      setConnectionStatus("error");
    };

    return () => {
      ws.close();
      wsRef.current = null;
    };
  }, [username, addMessage, reconnectTrigger]);

  const reconnect = useCallback(() => {
    setReconnectTrigger((t) => t + 1);
  }, []);

  const sendMessage = useCallback((text: string) => {
    const trimmed = text.trim();
    if (
      !trimmed ||
      !wsRef.current ||
      wsRef.current.readyState !== WebSocket.OPEN
    )
      return;
    send(wsRef.current, WS_EVENTS.MESSAGE, { text: trimmed });
  }, []);

  return { messages, connected, connectionStatus, reconnect, sendMessage };
};

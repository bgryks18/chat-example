import { useState, useRef, useEffect, FormEvent } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import type { DisplayMessage } from "../types/chat";
import type { ConnectionStatus } from "../hooks/useChat";

const MESSAGE_ITEM_ESTIMATE = 80;

type Props = {
  username: string;
  messages: DisplayMessage[];
  connected: boolean;
  connectionStatus: ConnectionStatus;
  onReconnect: () => void;
  onSendMessage: (text: string) => void;
  onLogout: () => void;
};

const formatTime = (iso: string): string => {
  try {
    const d = new Date(iso);
    return d.toLocaleTimeString("tr-TR", {
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "";
  }
};

const statusLabel: Record<ConnectionStatus, string> = {
  connecting: "Bağlanıyor…",
  connected: "Bağlı",
  disconnected: "Bağlantı yok",
  error: "Bağlantı hatası",
};

export const ChatScreen = ({
  username,
  messages,
  connected,
  connectionStatus,
  onReconnect,
  onSendMessage,
  onLogout,
}: Props) => {
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLDivElement>(null);

  /* eslint-disable-next-line react-hooks/incompatible-library -- TanStack Virtual returns unstable refs by design */
  const virtualizer = useVirtualizer({
    count: messages.length,
    getScrollElement: () => listRef.current,
    estimateSize: () => MESSAGE_ITEM_ESTIMATE,
    overscan: 8,
  });

  useEffect(() => {
    listRef.current?.scrollTo(0, listRef.current.scrollHeight);
  }, [messages]);

  const handleSubmit = (e: FormEvent): void => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    onSendMessage(trimmed);
    setInput("");
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <header className="flex items-center justify-between px-4 py-3 bg-surface-elevated border-b border-border">
        <h1 className="text-lg font-semibold text-text-primary">Sohbet</h1>
        <div className="flex items-center gap-2 flex-wrap">
          <span
            className={`w-2 h-2 rounded-full shrink-0 ${
              connectionStatus === "connected"
                ? "bg-success"
                : connectionStatus === "connecting"
                  ? "bg-warning animate-pulse"
                  : "bg-muted"
            }`}
            title={statusLabel[connectionStatus]}
            aria-hidden
          />
          <span className="text-sm text-text-secondary" title={statusLabel[connectionStatus]}>
            {statusLabel[connectionStatus]}
          </span>
          {(connectionStatus === "disconnected" || connectionStatus === "error") && (
            <button
              type="button"
              onClick={onReconnect}
              className="text-sm text-primary hover:text-primary-hover font-medium transition-colors"
              aria-label="Bağlantıyı yenile"
            >
              Yeniden bağlan
            </button>
          )}
          <span className="text-sm text-text-secondary" aria-label={`Kullanıcı: ${username}`}>
            {username}
          </span>
          <button
            type="button"
            onClick={onLogout}
            className="text-sm text-secondary hover:text-primary transition-colors"
            aria-label="Sohbetten çık"
          >
            Çıkış
          </button>
        </div>
      </header>

      <div
        ref={listRef}
        className="flex-1 overflow-y-auto min-h-0 p-4"
        role="log"
        aria-live="polite"
        aria-label="Mesaj listesi"
      >
        <div
          style={{
            height: `${virtualizer.getTotalSize()}px`,
            width: "100%",
            position: "relative",
          }}
        >
          {virtualizer.getVirtualItems().length > 0 && (
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                transform: `translateY(${virtualizer.getVirtualItems()[0].start}px)`,
              }}
            >
              {virtualizer.getVirtualItems().map((virtualRow) => {
                const msg = messages[virtualRow.index];
                return (
                  <div
                    key={msg.id}
                    ref={virtualizer.measureElement}
                    data-index={virtualRow.index}
                    className="pb-5"
                  >
                    {msg.type === "system" ? (
                      <p className="text-center text-sm text-muted py-2">
                        {msg.text}
                      </p>
                    ) : (
                      <div
                        className={`flex flex-col max-w-[85%] gap-1 ${msg.user === username ? "ml-auto items-end" : "mr-auto items-start"}`}
                      >
                        {msg.user !== username && (
                          <span className="text-xs text-text-secondary mb-0.5">
                            {msg.user}
                          </span>
                        )}
                        <div
                          className={`px-3 py-2.5 rounded-lg ${
                            msg.user === username
                              ? "bg-primary text-white"
                              : "bg-surface-elevated border border-border text-text-primary"
                          }`}
                        >
                          <p className="text-sm">{msg.text}</p>
                          <p
                            className={`text-xs mt-1 ${msg.user === username ? "text-primary-soft" : "text-muted"}`}
                          >
                            {formatTime(msg.timestamp)}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="p-4 bg-surface-elevated border-t border-border"
        aria-label="Mesaj gönder"
      >
        <div className="flex gap-2">
          <label htmlFor="chat-message" className="sr-only">
            Mesaj
          </label>
          <input
            id="chat-message"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Mesaj yaz..."
            className="flex-1 px-4 py-2 rounded-lg border border-border text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
            disabled={!connected}
            aria-label="Mesaj metni"
            aria-disabled={!connected}
          />
          <button
            type="submit"
            disabled={!connected || !input.trim()}
            className="px-4 py-2 rounded-lg bg-primary hover:bg-primary-hover text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            aria-label="Gönder"
          >
            Gönder
          </button>
        </div>
      </form>
    </div>
  );
};

export type ServerEvent =
  | { event: "user_joined"; username: string }
  | { event: "user_left"; username: string }
  | { event: "message"; user: string; text: string; timestamp: string };

export type ChatMessage = {
  id: string;
  type: "message";
  user: string;
  text: string;
  timestamp: string;
};

export type SystemMessage = {
  id: string;
  type: "system";
  text: string;
};

export type DisplayMessage = ChatMessage | SystemMessage;

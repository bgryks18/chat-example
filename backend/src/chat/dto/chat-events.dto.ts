export class JoinDto {
  username!: string;
}

export class MessageDto {
  text!: string;
}

export interface ChatMessagePayload {
  event: 'message';
  user: string;
  text: string;
  timestamp: string;
}

export interface UserJoinedPayload {
  event: 'user_joined';
  username: string;
}

export interface UserLeftPayload {
  event: 'user_left';
  username: string;
}

export interface ChatRequest {
  Message: string;
  SessionId?: string;
}

export interface ChatResponse {
  Reply: string;
  Intent: string;
  SessionId?: string;
  IsResolved: boolean;
  Timestamp: string;
}

export interface ChatMessage {
  id: string;
  message: string;
  isUser: boolean;
  timestamp: Date;
}

export interface ChatLog {
  Id: number;
  UserId: number;
  Message: string;
  Reply: string;
  Intent: string;
  Timestamp: string;
}
// src/types/api.types.ts
export interface ApiConfig {
  baseURL: string;
  idInstance: string;
  apiTokenInstance: string;
  testChatId: string;   
}

export interface SendMessageRequest {
  chatId: string;
  message: string;
}

export interface SendMessageResponse {
  idMessage: string;
}

export interface GetChatHistoryRequest {
  chatId: string;
  count?: number;
}

export interface Message {
  idMessage: string;
  timestamp: number;
  type: string;
  textMessage?: string;
}

export interface GetChatHistoryResponse {
  messages: Message[];
}

export interface GetStateInstanceResponse {
  stateInstance: 'authorized' | 'notAuthorized' | 'blocked' | 'sleepMode' | 'starting';
}
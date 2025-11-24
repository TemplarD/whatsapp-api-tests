// src/api/getChatHistory.ts
import { apiClient } from './client';
import { GetChatHistoryRequest, GetChatHistoryResponse } from '../types/api.types';
import { config } from '../config/config';

export async function getChatHistory(data: GetChatHistoryRequest): Promise<GetChatHistoryResponse> {
  const response = await apiClient.post<GetChatHistoryResponse>(
    `getChatHistory/${config.apiTokenInstance}`,
    data
  );
  return response.data;
}
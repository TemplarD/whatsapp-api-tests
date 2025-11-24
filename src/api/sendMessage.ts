// src/api/sendMessage.ts
import { apiClient } from './client';
import { SendMessageRequest, SendMessageResponse } from '../types/api.types';
import { config } from '../config/config';

export async function sendMessage(data: SendMessageRequest): Promise<SendMessageResponse> {
  const response = await apiClient.post<SendMessageResponse>(
    `SendMessage/${config.apiTokenInstance}`,
    data
  );
  return response.data;
}
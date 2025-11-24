import { ApiConfig } from '../types/api.types';
import * as dotenv from 'dotenv';

// Загружаем .env файл
dotenv.config();

export const config: ApiConfig = {
  baseURL: process.env.GREEN_API_BASE_URL || 'https://7103.api.green-api.com',
  idInstance: process.env.GREEN_API_ID_INSTANCE || '',
  apiTokenInstance: process.env.GREEN_API_TOKEN_INSTANCE || '',
  testChatId: process.env.TEST_CHAT_ID || '79001234567@c.us'
};

export function validateConfig(): void { 
  if (!config.idInstance || !config.apiTokenInstance) {
    throw new Error('GREEN_API_ID_INSTANCE and GREEN_API_TOKEN_INSTANCE must be set in .env file');
  }
}
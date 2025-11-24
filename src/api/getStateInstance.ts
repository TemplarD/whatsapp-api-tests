// src/api/getStateInstance.ts
import { apiClient } from './client';
import { GetStateInstanceResponse } from '../types/api.types';
import { config } from '../config/config';

export async function getStateInstance(): Promise<GetStateInstanceResponse> {
  try {
    const response = await apiClient.get<GetStateInstanceResponse>(
      `getStateInstance/${config.apiTokenInstance}`
    );
    return response.data;
  } catch (error: any) {
    // Преобразуем ошибку в простой объект
    const simpleError = {
      message: error.message,
      status: error.response?.status,
      statusText: error.response?.statusText
    };
    throw simpleError;
  }
}
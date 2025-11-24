import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { config } from '../config/config';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: `${config.baseURL}/waInstance${config.idInstance}`,
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 10000
    });
  }

  async get<T>(url: string): Promise<AxiosResponse<T>> {
    try {
      const finalUrl = url.replace('{{apiTokenInstance}}', config.apiTokenInstance);
      return await this.client.get<T>(finalUrl);
    } catch (error: any) {
      if (error.response?.status === 429) {
        throw new Error('Rate limit exceeded. Please wait and try again.');
      }
      throw error;
    }
  }

  async post<T>(url: string, data?: any): Promise<AxiosResponse<T>> {
    const finalUrl = url.replace('{{apiTokenInstance}}', config.apiTokenInstance);
    return this.client.post<T>(finalUrl, data);
  }
}

export const apiClient = new ApiClient();
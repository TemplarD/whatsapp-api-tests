// src/tests/sendMessage.test.ts
import { sendMessage } from '../api/sendMessage';
import { getStateInstance } from '../api/getStateInstance';
import { validateConfig } from '../config/config';

describe('sendMessage API', () => {
  const testChatId = process.env.TEST_CHAT_ID || '1234567890@c.us';
  const validMessageData = {
    chatId: testChatId,
    message: 'Test message from automated tests'
  };

  beforeAll(() => {
    validateConfig();
  });

  afterEach(async () => {
    // Пауза 2 секунды между тестами чтобы избежать rate limit
    await new Promise(resolve => setTimeout(resolve, 2000));
  });

  test('should send message successfully with status 200', async () => {
    const response = await sendMessage(validMessageData);
    
    expect(response).toHaveProperty('idMessage');
    expect(typeof response.idMessage).toBe('string');
    expect(response.idMessage).not.toBe('');
  });

  test('should return 400 for missing chatId', async () => {
    const invalidData = {
      message: 'Test message'
      // chatId отсутствует
    };

    try {
      await sendMessage(invalidData);
      fail('Expected API to throw error for missing chatId');
    } catch (error: any) {
      expect(error.response?.status).toBe(400);
    }
  });

  test('should return 400 for missing message', async () => {
    const invalidData = {
      chatId: testChatId
      // message отсутствует
    };

    try {
      await sendMessage(invalidData);
      fail('Expected API to throw error for missing message');
    } catch (error: any) {
      expect(error.response?.status).toBe(400);
    }
  });

  test('should return 400 for empty message', async () => {
    const invalidData = {
      chatId: testChatId,
      message: ''
    };

    try {
      await sendMessage(invalidData);
      fail('Expected API to throw error for empty message');
    } catch (error: any) {
      expect(error.response?.status).toBe(400);
    }
  });

  test('should return 400 for invalid chatId format', async () => {
    const invalidData = {
      chatId: 'invalid-chat-id',
      message: 'Test message'
    };

    try {
      await sendMessage(invalidData);
      fail('Expected API to throw error for invalid chatId');
    } catch (error: any) {
      expect(error.response?.status).toBe(400);
    }
  });
});
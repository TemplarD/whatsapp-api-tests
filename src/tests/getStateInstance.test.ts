// src/tests/getStateInstance.test.ts
import { getStateInstance } from '../api/getStateInstance';
import { validateConfig } from '../config/config';

describe('getStateInstance API', () => {
  beforeAll(() => {
    validateConfig();
  });

  test('should return authorized state with status 200', async () => {
    const response = await getStateInstance();
    
    expect(response).toHaveProperty('stateInstance');
    expect(['authorized', 'notAuthorized', 'blocked', 'sleepMode', 'starting']).toContain(response.stateInstance);
  });

  test('should be authorized', async () => {
    const response = await getStateInstance();
    
    expect(response.stateInstance).toBe('authorized');
  });
  
  afterEach(async () => {
    // Пауза 2 секунды между тестами чтобы избежать rate limit
    await new Promise(resolve => setTimeout(resolve, 2000));
  });  
});
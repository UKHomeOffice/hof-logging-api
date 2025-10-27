import request from 'supertest';
import { 
  describe, 
  expect, 
  test 
} from '@jest/globals';
import app from '../src/app.js';

describe('healthcheckHandler', () => {
  test('should handle GET /health and return 200', async () => {
    const res = await request(app)
      .get('/health');

    expect(res.statusCode).toBe(200);

    const capturedLogs = global.testTransport.logs;

    expect(capturedLogs.length).toBe(1);    
    expect(capturedLogs[0].service).toBe('hof-logging-api');
    expect(capturedLogs[0].level).toBe('info');
    expect(capturedLogs[0].message).toBe('Healthcheck successful');    
  });
});

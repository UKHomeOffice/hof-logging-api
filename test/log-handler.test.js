import request from 'supertest';
import { 
  afterEach, 
  describe, 
  expect, 
  test 
} from '@jest/globals';
import app from '../src/app.js';

// Set a fixed timestamp for consistent testing
const isoTimestamp = new Date(2025, 0, 1, 10, 30);

describe('logHandler', () => {

  afterEach(() => {
    global.testTransport.logs.length = 0;
  });

  test('should handle POST /log and return 200 when request is valid', async () => {
    const res = await request(app)
      .post('/log')
      .send({
        timestamp: isoTimestamp,
        service: 'test-service',
        level: 'info',
        message: 'This is a test log message'
      });

    expect(res.statusCode).toBe(200);

    const capturedLogs = global.testTransport.logs;

    expect(capturedLogs.length).toBe(1);
    expect(capturedLogs[0].timestamp).toBe('2025-01-01T10:30:00.000Z');
    expect(capturedLogs[0].service).toBe('test-service');
    expect(capturedLogs[0].level).toBe('info');
    expect(capturedLogs[0].message).toBe('This is a test log message');
  });

  test('should handle POST /log with optional metadata', async () => {
    const res = await request(app)
      .post('/log')
      .send({
        timestamp: isoTimestamp,
        service: 'test-service',
        level: 'info',
        message: 'This is a test log message with metadata',
        metadata: {
          traceID: '1111-2222-3333-4444',  
        }
      });

    expect(res.statusCode).toBe(200);

    const capturedLogs = global.testTransport.logs;

    expect(capturedLogs.length).toBe(1);
    expect(capturedLogs[0].timestamp).toBe('2025-01-01T10:30:00.000Z');
    expect(capturedLogs[0].service).toBe('test-service');
    expect(capturedLogs[0].level).toBe('info');
    expect(capturedLogs[0].message).toBe('This is a test log message with metadata');
    expect(capturedLogs[0].metadata).toEqual({
      traceID: '1111-2222-3333-4444'
    });
  });

  test.each([
    { timestamp: Date.now(), service: 'test-service', level: 'info' }, // missing message
    { timestamp: Date.now(), service: 'test-service', message: 'This is a test log message' }, // missing level
    { timestamp: Date.now(), level: 'info', message: 'This is a test log message' }, // missing service
    { service: 'test-service', level: 'info', message: 'This is a test log message' }, // missing timestamp
    {} // empty body
  ])('should return 400 when request body is missing required fields: %o', async (invalidBody) => {
    const res = await request(app)
      .post('/log')
      .send(invalidBody);

    expect(res.statusCode).toBe(400);
  });

  test('should return 400 when contains empty fields', async () => {

    const log =  { timestamp: isoTimestamp, service: '', level: '', message: '' };

    const res = await request(app)
      .post('/log')
      .send(log);

    expect(res.statusCode).toBe(400);
  });

  test.each([
    'info',
    'warn',
    'error',
    'debug'
  ])('should log at the %s level based on request body with ISO timestamp', async (logLevel) => {

    const res = await request(app)
      .post('/log')
      .send({
        timestamp: isoTimestamp,
        service: 'test-service',
        level: logLevel,
        message: 'This is a test log message for level ' + logLevel
      });

    expect(res.statusCode).toBe(200);

    const capturedLogs = global.testTransport.logs;

    expect(capturedLogs.length).toBe(1);
    expect(capturedLogs[0].timestamp).toBe('2025-01-01T10:30:00.000Z');
    expect(capturedLogs[0].service).toBe('test-service');
    expect(capturedLogs[0].level).toBe(logLevel);
    expect(capturedLogs[0].message).toBe('This is a test log message for level ' + logLevel);
  });
});

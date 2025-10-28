import winston from 'winston';
import TestTransport from './test-transport.js';

const transports = [];
const logLevel = process.env.LOG_LEVEL || 'info';

/**
 * When in test mode, use the TestTransport to capture logs for inspection.
 */
if (process.env.NODE_ENV === 'test') {
  global.testTransport = new TestTransport(); // expose for test access only
  transports.push(global.testTransport);
} else {
  transports.push(new winston.transports.Console());
}

/**
 * Convert supplied timestamp to ISO string in UTC with
 * millisecond precision.
 */
const formatSuppliedTimestamp = winston.format((info) => {
  if (info.timestamp) {    
    info.timestamp = new Date(info.timestamp).toISOString();        
  }
  return info;
});

const logger = winston.createLogger({
  level: logLevel,
  format: winston.format.combine(
    formatSuppliedTimestamp(),
    winston.format.json()
  ),
  transports
});

export default logger;

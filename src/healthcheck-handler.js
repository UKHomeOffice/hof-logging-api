import logger from './logger.js';

/**
 * Simple GET handler for /health endpoint
 * Responds with HTTP 200 status code.
 */
export default function healthcheckHandler(req, res) {
  logger.log({
    level:'info',
    service: 'hof-logging-api',
    message: 'Healthcheck successful',
    timestamp: new Date().toISOString()
  });
  res.status(200);
  res.end();
}

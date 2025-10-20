import logger from './logger.js';

/**
 * API endpoint to handle log requests.
 * The payload supplied in the request body must contain:
 * - timestamp: ISO formatted timestamp of when the log was created
 * - service: name of the service creating the log
 * - level: log level (info, warn, error, debug)
 * - message: log message
 * 
 * This payload will then be logged using winston.
 * @param {req} req 
 * @param {res} res 
 */
export default function logHandler(req, res) {

  const { body } = req;

  if (!requestIsValid(body)) {
    res.statusCode = 400;
    res.setHeader('Content-Type', 'application/json');
    res.write(JSON.stringify({ error: 'Invalid log request, expected fields: timestamp, service, level, message' }));
    res.end();
    return;
  }

  res.statusCode = 200;

  // Create initial log object from mandatory fields
  let log = {
    level: body.level,
    timestamp: body.timestamp,
    service: body.service,
    message: body.message
  };

  // Include optional metadata if supplied
  if (body.metadata) {
    log.metadata = body.metadata;
  }

  logger.log(log);

  res.end();
}

/**
 * Validate the incoming log request body.
 * All expected fields must be present for validation to pass.
 * @param {object} requestBody - the body of the log request
 * @returns {boolean} - true if valid, false otherwise.
 */
function requestIsValid(requestBody) {
  return requestBody &&
    requestBody.timestamp &&
    requestBody.service &&
    requestBody.level &&
    requestBody.message;
};

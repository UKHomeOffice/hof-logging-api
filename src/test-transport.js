import Transport from 'winston-transport';

/**
 * Simple Winston transport to capture logs in an array for test inspection.
 * When running in test, using a custom transform allows us to avoid writing logs
 * to console or files, and instead keep them in memory for assertions.
 */
class TestTransport extends Transport {
  constructor(opts) {
    super(opts);
    this.logs = [];
  }

  log(logEntry, callback) {
    this.logs.push(logEntry);
    callback();
  }
}

export default TestTransport;

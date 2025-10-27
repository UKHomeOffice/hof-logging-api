import express from 'express';
import logHandler from './log-handler.js';
import healthcheckHandler from './healthcheck-handler.js';

const app = express();

app.use(express.json());

app.use('/log', logHandler);
app.use('/health', healthcheckHandler);

export default app;

import express from 'express';
import logHandler from './log-handler.js';

const app = express();

app.use(express.json());

app.use('/log', logHandler);

export default app;

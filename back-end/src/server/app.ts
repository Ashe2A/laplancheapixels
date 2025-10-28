import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import apiRoutes from '../routes';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// health
app.get('/health', (_req, res) => res.json({ ok: true }));

// API base
app.use('/api', apiRoutes);

export default app;

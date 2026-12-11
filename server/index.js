import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { portfolioData } from '../shared/portfolioData.js';
import { validateContactPayload } from '../shared/contactHelper.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const messagesFile = path.join(__dirname, 'messages.json');

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(express.json({ limit: '32kb' }));

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    runtime: 'node',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/portfolio', (_req, res) => {
  res.json({
    ...portfolioData,
    meta: {
      source: 'node-express-api'
    }
  });
});

app.post('/api/contact', async (req, res) => {
  const { data, error } = validateContactPayload(req.body);
  if (error) {
    return res.status(400).json({ error });
  }

  const entry = {
    id: Date.now().toString(36),
    ...data,
    receivedAt: new Date().toISOString()
  };

  try {
    let existing = [];
    try {
      const raw = await fs.readFile(messagesFile, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed;
      }
    } catch {
      // No existing messages file yet
    }
    existing.push(entry);
    await fs.writeFile(messagesFile, JSON.stringify(existing, null, 2), 'utf8');
  } catch (err) {
    console.error('Failed to persist contact message:', err);
    return res.status(500).json({ error: 'Could not save your message.' });
  }

  return res.status(201).json({
    ok: true,
    message: 'Message received!'
  });
});

// Serve built React app in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(distDir));
  app.use((req, res, next) => {
    if (req.method !== 'GET' || req.path.startsWith('/api/')) {
      return next();
    }
    return res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Node/Express server listening on http://localhost:${PORT}`);
});

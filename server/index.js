import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { portfolioData } from '../shared/portfolioData.js';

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
  const { name, email, message } = req.body ?? {};
  const trimmedName = typeof name === 'string' ? name.trim() : '';
  const trimmedEmail = typeof email === 'string' ? email.trim() : '';
  const trimmedMessage = typeof message === 'string' ? message.trim() : '';

  if (trimmedName.length < 2 || trimmedName.length > 100) {
    return res.status(400).json({ error: 'Please enter a valid name (2-100 characters).' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail) || trimmedEmail.length > 160) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  if (trimmedMessage.length < 5 || trimmedMessage.length > 2000) {
    return res.status(400).json({ error: 'Please enter a message (5-2000 characters).' });
  }

  const entry = {
    id: Date.now().toString(36),
    name: trimmedName,
    email: trimmedEmail,
    message: trimmedMessage,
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
    return res.status(500).json({ error: 'Could not save your message. Please try again.' });
  }

  return res.status(201).json({
    ok: true,
    message: 'Message received! Thank you for reaching out.'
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


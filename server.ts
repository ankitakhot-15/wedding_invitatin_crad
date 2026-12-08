import dotenv from 'dotenv';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { DEFAULT_WEDDING_DATA } from './src/data/defaultWeddingData.ts';
import type { WeddingData } from './src/types/wedding.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

const DATA_DIR = path.resolve(__dirname, 'data');
const WEDDING_DATA_PATH = path.resolve(DATA_DIR, 'wedding.json');

function readWeddingData(): WeddingData {
  if (!fs.existsSync(WEDDING_DATA_PATH)) {
    return DEFAULT_WEDDING_DATA;
  }
  try {
    const raw = fs.readFileSync(WEDDING_DATA_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<WeddingData>;
    return {
      ...DEFAULT_WEDDING_DATA,
      ...parsed,
      brideFamily: { ...DEFAULT_WEDDING_DATA.brideFamily, ...(parsed.brideFamily || {}) },
      groomFamily: { ...DEFAULT_WEDDING_DATA.groomFamily, ...(parsed.groomFamily || {}) },
      music: { ...DEFAULT_WEDDING_DATA.music, ...(parsed.music || {}) },
      theme: { ...DEFAULT_WEDDING_DATA.theme, ...(parsed.theme || {}) },
      ceremonies: Array.isArray(parsed.ceremonies)
        ? parsed.ceremonies
        : DEFAULT_WEDDING_DATA.ceremonies,
      gallery: Array.isArray(parsed.gallery) ? parsed.gallery : DEFAULT_WEDDING_DATA.gallery,
    };
  } catch {
    return DEFAULT_WEDDING_DATA;
  }
}

async function startServer() {
  const app = express();

  // Public read route for wedding invitation content
  app.get('/api/wedding', (_req, res) => {
    res.json(readWeddingData());
  });

  if (!IS_PROD) {
    process.env.DISABLE_HMR = 'true';
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false, ws: false },
      appType: 'spa',
    });

    // Prevent Vite 8's @vite/client from opening a WebSocket on port 24678 when HMR is disabled
    app.get('/@vite/client', async (_req, res, next) => {
      try {
        const result = await vite.transformRequest('/@vite/client');
        if (!result) {
          next();
          return;
        }
        const patched = result.code.replace(
          /^\s*transport\.connect\(createHMRHandler\(handleMessage\)\);?\s*$/gm,
          '/* HMR WebSocket disabled */'
        );
        res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
        res.setHeader('Cache-Control', 'no-store');
        res.send(patched);
      } catch (err) {
        next(err);
      }
    });

    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Sacred Buddhist Wedding Invitation running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

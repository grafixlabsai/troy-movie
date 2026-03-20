import type { Plugin } from 'vite';
import fs from 'node:fs';
import path from 'node:path';

const SAVES_DIR = path.resolve(import.meta.dirname, 'saves');

function ensureSavesDir() {
  if (!fs.existsSync(SAVES_DIR)) {
    fs.mkdirSync(SAVES_DIR, { recursive: true });
  }
}

export default function savesPlugin(): Plugin {
  return {
    name: 'saves-api',
    configureServer(server) {
      server.middlewares.use('/api/saves', (req, res) => {
        ensureSavesDir();

        // GET /api/saves — list all saves (meta only)
        if (req.method === 'GET' && (!req.url || req.url === '/')) {
          const files = fs.readdirSync(SAVES_DIR).filter((f) => f.endsWith('.json'));
          const metas: unknown[] = [];

          for (const file of files) {
            try {
              const raw = fs.readFileSync(path.join(SAVES_DIR, file), 'utf-8');
              const parsed = JSON.parse(raw);
              if (parsed.meta) metas.push(parsed.meta);
            } catch {
              // skip corrupt files
            }
          }

          // Sort newest first
          metas.sort((a: any, b: any) =>
            (b.savedAt as string).localeCompare(a.savedAt as string)
          );

          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(metas));
          return;
        }

        // GET /api/saves/:id — load a specific save
        if (req.method === 'GET' && req.url && req.url.length > 1) {
          const id = decodeURIComponent(req.url.slice(1)); // strip leading /
          const filePath = path.join(SAVES_DIR, `${id}.json`);

          if (!fs.existsSync(filePath)) {
            res.statusCode = 404;
            res.end(JSON.stringify({ error: 'Save not found' }));
            return;
          }

          const raw = fs.readFileSync(filePath, 'utf-8');
          res.setHeader('Content-Type', 'application/json');
          res.end(raw);
          return;
        }

        // POST /api/saves — create a new save
        if (req.method === 'POST') {
          let body = '';
          req.on('data', (chunk: Buffer) => {
            body += chunk.toString();
          });
          req.on('end', () => {
            try {
              const data = JSON.parse(body);
              const id = data.meta?.id;
              if (!id) {
                res.statusCode = 400;
                res.end(JSON.stringify({ error: 'Missing meta.id' }));
                return;
              }

              const filename = `${id}.json`;
              fs.writeFileSync(
                path.join(SAVES_DIR, filename),
                JSON.stringify(data, null, 2),
                'utf-8'
              );

              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ id, filename }));
            } catch {
              res.statusCode = 400;
              res.end(JSON.stringify({ error: 'Invalid JSON body' }));
            }
          });
          return;
        }

        res.statusCode = 405;
        res.end(JSON.stringify({ error: 'Method not allowed' }));
      });
    },
  };
}

import { execFile } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { promisify } from 'node:util';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';
import { buildCatalog } from './scripts/catalog-builder.mjs';

const execFileAsync = promisify(execFile);

const ROOT_DIR = process.cwd();
const APPROVALS_FILE = path.resolve(ROOT_DIR, 'src/data/approvals.json');
const CATALOG_FILE = path.resolve(ROOT_DIR, 'public/catalog.json');
const DRAFTS_DIR = path.resolve(ROOT_DIR, 'src/data/drafts');

function readApprovalsFromDisk() {
  try {
    const raw = fs.readFileSync(APPROVALS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return {
      approvedIds: Array.isArray(parsed.approvedIds) ? parsed.approvedIds : [],
      rejectedIds: Array.isArray(parsed.rejectedIds) ? parsed.rejectedIds : [],
      overrides:
        parsed.overrides && typeof parsed.overrides === 'object'
          ? parsed.overrides
          : {},
      updatedAt: parsed.updatedAt ?? null,
    };
  } catch {
    return { approvedIds: [], rejectedIds: [], overrides: {}, updatedAt: null };
  }
}

function writeApprovalsToDisk(next) {
  const approvedIds = Array.from(
    new Set((next.approvedIds || []).filter((id) => typeof id === 'string'))
  );
  const rejectedIds = Array.from(
    new Set(
      (next.rejectedIds || []).filter(
        (id) => typeof id === 'string' && !approvedIds.includes(id)
      )
    )
  );
  const overrides =
    next.overrides && typeof next.overrides === 'object' ? next.overrides : {};

  const payload = {
    approvedIds,
    rejectedIds,
    overrides,
    updatedAt: new Date().toISOString(),
  };

  fs.writeFileSync(
    APPROVALS_FILE,
    `${JSON.stringify(payload, null, 2)}\n`,
    'utf8'
  );
  return payload;
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
    });
    req.on('end', () => {
      try {
        resolve(JSON.parse(body || '{}'));
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, statusCode, data) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(data));
}

function sanitizeDraftId(rawId) {
  return String(rawId || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '');
}

function isValidDraftPayload(fig) {
  return (
    Boolean(fig) &&
    typeof fig === 'object' &&
    typeof fig.name === 'string' &&
    fig.name.trim().length > 0 &&
    typeof fig.viewBox === 'string' &&
    Array.isArray(fig.fills) &&
    Array.isArray(fig.steps) &&
    fig.steps.length > 0 &&
    fig.steps.every((s) => s && Array.isArray(s.paths))
  );
}

function approvalPanelApiPlugin() {
  return {
    name: 'approval-panel-api',
    handleHotUpdate({ file }) {
      const resolved = path.resolve(file);
      if (resolved === APPROVALS_FILE || resolved === CATALOG_FILE) {
        return [];
      }
    },
    configureServer(server) {
      server.middlewares.use('/__panel/approvals', async (req, res, next) => {
        if (req.method === 'GET') {
          sendJson(res, 200, readApprovalsFromDisk());
          return;
        }

        if (req.method === 'POST') {
          try {
            const parsed = await readJsonBody(req);
            if (
              !Array.isArray(parsed.approvedIds) ||
              !Array.isArray(parsed.rejectedIds)
            ) {
              sendJson(res, 400, { error: 'Invalid approvals payload' });
              return;
            }

            const payload = writeApprovalsToDisk(parsed);
            const catalogStats = await buildCatalog({ rootDir: ROOT_DIR });
            sendJson(res, 200, {
              ...payload,
              catalogUpdated: true,
              catalogCount: catalogStats.count,
            });
          } catch {
            sendJson(res, 400, { error: 'Malformed JSON' });
          }
          return;
        }

        next();
      });

      server.middlewares.use('/__panel/drafts', async (req, res, next) => {
        if (req.method !== 'POST') {
          next();
          return;
        }

        try {
          const body = await readJsonBody(req);
          const rawFigure = body?.figure;
          const autoApprove = Boolean(body?.autoApprove);

          if (!isValidDraftPayload(rawFigure)) {
            sendJson(res, 400, {
              error:
                'Geçersiz çizim formatı. name, viewBox, fills ve en az 1 adımlı steps gerekli.',
            });
            return;
          }

          const safeId = sanitizeDraftId(rawFigure.id || rawFigure.name);
          if (!safeId || !/^[a-z0-9_-]+$/.test(safeId)) {
            sendJson(res, 400, {
              error: 'Çizim kimliği (id) yalnızca küçük harf, rakam, _ veya - içerebilir.',
            });
            return;
          }

          const ageGroup = ['5-7', '7-9', '9+', 'kahramanlar'].includes(
            rawFigure.ageGroup
          )
            ? rawFigure.ageGroup
            : '7-9';
          const level =
            ageGroup === '5-7'
              ? 1
              : ageGroup === '7-9'
                ? 2
                : ageGroup === '9+'
                  ? 3
                  : 4;

          const normalizedFigure = {
            id: safeId,
            name: rawFigure.name.trim(),
            order: Number.isFinite(Number(rawFigure.order))
              ? Number(rawFigure.order)
              : 250,
            category: rawFigure.category || 'hayvan',
            ageGroup,
            level,
            difficulty: Number(rawFigure.difficulty) || 2,
            strokeWidth:
              Number(rawFigure.strokeWidth) ||
              (ageGroup === 'kahramanlar'
                ? 3.2
                : ageGroup === '5-7'
                  ? 6
                  : 4.5),
            cardBg: rawFigure.cardBg || '#E0F2FE',
            accentColor: rawFigure.accentColor || '#0284C7',
            viewBox: rawFigure.viewBox || '0 0 300 300',
            fills: rawFigure.fills,
            steps: rawFigure.steps,
          };

          if (!fs.existsSync(DRAFTS_DIR)) {
            fs.mkdirSync(DRAFTS_DIR, { recursive: true });
          }

          const targetPath = path.join(DRAFTS_DIR, `${safeId}.js`);
          const fileContent = `const figure = ${JSON.stringify(normalizedFigure, null, 2)};\n\nexport default figure;\n`;
          fs.writeFileSync(targetPath, fileContent, 'utf8');

          let approvals = readApprovalsFromDisk();
          if (autoApprove) {
            approvals = writeApprovalsToDisk({
              ...approvals,
              approvedIds: [...approvals.approvedIds, safeId],
              rejectedIds: approvals.rejectedIds.filter((id) => id !== safeId),
            });
          }

          const catalogStats = await buildCatalog({ rootDir: ROOT_DIR });
          sendJson(res, 200, {
            ok: true,
            figure: normalizedFigure,
            approvals,
            catalogCount: catalogStats.count,
          });
        } catch (err) {
          sendJson(res, 500, {
            error: err?.message || 'Taslak kaydedilirken hata oluştu.',
          });
        }
      });

      server.middlewares.use('/__panel/publish', async (req, res, next) => {
        if (req.method !== 'POST') {
          next();
          return;
        }

        try {
          const catalogStats = await buildCatalog({ rootDir: ROOT_DIR });
          const targetPaths = [
            'src/data/approvals.json',
            'src/data/drafts',
            'public/catalog.json',
          ];

          await execFileAsync('git', ['add', ...targetPaths], { cwd: ROOT_DIR });
          const { stdout: statusOut } = await execFileAsync(
            'git',
            ['status', '--porcelain', ...targetPaths],
            { cwd: ROOT_DIR }
          );

          if (!statusOut.trim()) {
            sendJson(res, 200, {
              ok: true,
              published: false,
              message: 'Yayınlanacak yeni değişiklik yok; canlı katalog zaten güncel.',
              catalogCount: catalogStats.count,
            });
            return;
          }

          await execFileAsync(
            'git',
            ['commit', '-m', 'Panel: cizim katalogu guncellendi'],
            { cwd: ROOT_DIR }
          );
          await execFileAsync('git', ['push', 'origin', 'main'], {
            cwd: ROOT_DIR,
          });

          sendJson(res, 200, {
            ok: true,
            published: true,
            message:
              'Değişiklikler GitHub ve canlı uygulamaya (Vercel + Android katalog) gönderildi!',
            catalogCount: catalogStats.count,
          });
        } catch (err) {
          sendJson(res, 500, {
            ok: false,
            error:
              err?.stderr?.trim() ||
              err?.message ||
              'Canlıya yayınlama sırasında Git hatası oluştu.',
          });
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const isNative = mode === 'capacitor';

  return {
    plugins: [
      react(),
      tailwindcss(),
      approvalPanelApiPlugin(),
      ...(!isNative
        ? [
            VitePWA({
              registerType: 'autoUpdate',
              includeAssets: [
                'favicon.svg',
                'icons/apple-touch-icon.png',
                'icons/icon-192.png',
                'icons/icon-512.png',
              ],
              manifest: {
                id: '/',
                name: 'Mika: Çizim ve Gelişim',
                short_name: 'Mika',
                description: '5-7 yaş çocuklar için adım adım kağıda çizim rehberi',
                lang: 'tr',
                start_url: '/',
                scope: '/',
                display: 'standalone',
                orientation: 'portrait',
                categories: ['education', 'kids'],
                theme_color: '#FFF8EC',
                background_color: '#FFF8EC',
                icons: [
                  {
                    src: '/icons/icon-192.png',
                    sizes: '192x192',
                    type: 'image/png',
                    purpose: 'any',
                  },
                  {
                    src: '/icons/icon-512.png',
                    sizes: '512x512',
                    type: 'image/png',
                    purpose: 'any',
                  },
                  {
                    src: '/icons/icon-512.png',
                    sizes: '512x512',
                    type: 'image/png',
                    purpose: 'maskable',
                  },
                ],
              },
              workbox: {
                globPatterns: ['**/*.{js,css,html,ico,png,svg}'],
              },
            }),
          ]
        : []),
    ],
  };
});

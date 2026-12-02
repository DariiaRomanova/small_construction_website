// Local QA server for isolated fixtures. Never included in the application build.
// Run after npm test: node tests/browser-preview.mjs
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const fixtures = path.join(root, '.local-tools/sections-tests/output');
const production = path.join(root, 'dist');
const requests = [];
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
};
const port = Number(process.env['QA_PORT'] || 4322);
createServer(async (req, res) => {
  const url = new URL(req.url, `http://127.0.0.1:${port}`);
  if (url.pathname === '/__state') {
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(requests));
    return;
  }
  if (url.pathname === '/__receipt' && req.method === 'POST') {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString();
    const requestId = body.match(/name="request_id"\r\n\r\n([^\r]*)/)?.[1];
    requests.push({
      requestId: requestId || '',
      json: req.headers.accept === 'application/json',
    });
    if (body.includes('slow@example.com'))
      await new Promise((resolve) => setTimeout(resolve, 4000));
    if (body.includes('timeout@example.com'))
      await new Promise((resolve) => setTimeout(resolve, 16000));
    const failure = body.includes('error@example.com');
    res.statusCode = failure ? 503 : 200;
    res.setHeader(
      'Content-Type',
      req.headers.accept === 'application/json'
        ? 'application/json'
        : 'text/html; charset=utf-8',
    );
    res.end(
      req.headers.accept === 'application/json'
        ? JSON.stringify(
            failure || body.includes('ambiguous@example.com')
              ? {}
              : { accepted: true, submissionId: 'local-test-receipt' },
          )
        : '<!doctype html><html lang="en"><title>Local POST result</title><h1>Local POST received</h1></html>',
    );
    return;
  }
  let pathname;
  try {
    pathname = decodeURIComponent(url.pathname);
  } catch {
    res.writeHead(400).end();
    return;
  }
  const large = pathname.startsWith('/__large/');
  const nojs =
    pathname.startsWith('/__nojs/') || process.env['QA_NO_JS'] === '1';
  pathname = pathname.replace(/^\/__(?:large|nojs)/, '');
  const isProduction = large || process.env['QA_PRODUCTION'] === '1';
  if (!isProduction)
    pathname = pathname
      .replace(/^\/(es|ru|en)\/privacy\/$/, '/$1-privacy/')
      .replace(/^\/(es|ru|en)\/$/, '/$1-full/');
  const base = isProduction ? production : fixtures;
  const target = path.resolve(
    base,
    '.' + pathname + (pathname.endsWith('/') ? 'index.html' : ''),
  );
  if (!target.startsWith(base + path.sep)) {
    res.writeHead(403).end();
    return;
  }
  try {
    let bytes = await readFile(target);
    if (target.endsWith('.html')) {
      let html = bytes
        .toString()
        .replaceAll(
          'https://forms.example.invalid/request',
          `http://127.0.0.1:${port}/__receipt`,
        );
      if (nojs) html = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '');
      if (large) {
        const sizes = {
          'body-size': 34,
          'body-leading': 48,
          'caption-size': 30,
          'caption-leading': 44,
          'button-size': 32,
          'button-leading': 40,
          'link-size': 32,
          'link-leading': 48,
          'hero-size': 76,
          'hero-leading': 80,
          'label-size': 24,
          'label-leading': 36,
          'review-size': 34,
          'review-leading': 52,
          'review-stars-size': 40,
          'hero-description-size': 34,
          'hero-description-leading': 48,
          'section-size': 60,
          'section-leading': 72,
          'card-size': 40,
          'card-leading': 52,
        };
        html = html.replace(
          '</head>',
          `<style>:root{${Object.entries(sizes)
            .map(([key, value]) => `--font-${key}:${value}px!important`)
            .join(
              ';',
            )}}@media(min-width:768px){:root{--font-review-size:32px!important;--font-body-leading:52px!important;--font-hero-size:104px!important;--font-hero-leading:112px!important;--font-section-size:72px!important;--font-section-leading:84px!important;--font-card-size:44px!important;--font-card-leading:56px!important;--font-hero-description-size:40px!important;--font-hero-description-leading:56px!important}}@media(min-width:1200px){:root{--font-hero-size:128px!important;--font-hero-leading:136px!important;--font-section-size:84px!important;--font-section-leading:96px!important;--font-card-size:48px!important;--font-card-leading:60px!important;--font-hero-description-size:40px!important;--font-hero-description-leading:56px!important}}.steps h3{font-size:40px!important;line-height:52px!important}</style></head>`,
        );
      }
      bytes = Buffer.from(html);
    }
    res.setHeader(
      'Content-Type',
      types[path.extname(target)] || 'application/octet-stream',
    );
    res.end(bytes);
  } catch {
    // Both isolated builds use root-relative assets; production assets are a safe fallback.
    if (pathname.startsWith('/_astro/') || pathname.startsWith('/fonts/')) {
      try {
        const target = path.resolve(production, '.' + pathname);
        if (!target.startsWith(production + path.sep)) throw new Error();
        res.setHeader(
          'Content-Type',
          types[path.extname(target)] || 'application/octet-stream',
        );
        res.end(await readFile(target));
        return;
      } catch {
        /* return 404 below */
      }
    }
    res.writeHead(404).end('Not found');
  }
}).listen(port, '127.0.0.1', () =>
  process.stdout.write(`Local QA fixtures: http://127.0.0.1:${port}/es/\n`),
);

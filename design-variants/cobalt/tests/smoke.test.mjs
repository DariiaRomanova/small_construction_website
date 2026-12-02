import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { once } from 'node:events';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:net';
import { fileURLToPath } from 'node:url';
import { setTimeout as delay } from 'node:timers/promises';
import test from 'node:test';

const root = new URL('../', import.meta.url);

test(
  'production preview serves HTML and keeps source files private',
  { timeout: 30_000 },
  async (t) => {
    const portProbe = createServer();
    portProbe.listen(0, '127.0.0.1');
    await once(portProbe, 'listening');
    const { port } = portProbe.address();
    await new Promise((resolve, reject) => {
      portProbe.close((error) => (error ? reject(error) : resolve()));
    });

    const metadata = JSON.parse(
      await readFile(new URL('node_modules/astro/package.json', root), 'utf8'),
    );
    const cli = new URL(`node_modules/astro/${metadata.bin.astro}`, root);
    const server = spawn(
      process.execPath,
      [
        fileURLToPath(cli),
        'preview',
        '--host',
        '127.0.0.1',
        '--port',
        String(port),
      ],
      {
        cwd: fileURLToPath(root),
        stdio: ['ignore', 'pipe', 'pipe'],
        windowsHide: true,
        env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
      },
    );
    let output = '';
    let startError;
    server.stdout.on('data', (chunk) => {
      output += chunk;
    });
    server.stderr.on('data', (chunk) => {
      output += chunk;
    });
    server.on('error', (error) => {
      startError = error;
    });

    t.after(async () => {
      if (server.exitCode !== null || server.signalCode !== null || startError)
        return;
      const stopped = once(server, 'exit');
      const timeout = setTimeout(() => server.kill('SIGKILL'), 5_000);
      server.kill();
      try {
        await stopped;
      } finally {
        clearTimeout(timeout);
      }
    });

    const base = `http://127.0.0.1:${port}`;
    let response;
    const deadline = Date.now() + 20_000;
    while (Date.now() < deadline) {
      assert.ifError(startError);
      assert.equal(server.exitCode, null, output);
      try {
        response = await fetch(base, { signal: AbortSignal.timeout(1_000) });
        if (response.ok) break;
      } catch {
        // The server may still be binding its local socket.
      }
      await delay(100);
    }

    assert.ok(response?.ok, `Preview did not become ready.\n${output}`);
    assert.match(response.headers.get('content-type'), /text\/html/);
    const rootHtml = await response.text();
    assert.match(rootHtml, /http-equiv="refresh"[^>]+url=\/es\//i);
    const imageUrls = new Set();

    for (const [locale, title] of [
      ['es', 'Vallas y cerramientos en Valencia'],
      ['ru', 'Заборы и ограждения в Валенсии'],
      ['en', 'Fences and enclosures in Valencia'],
    ]) {
      const page = await fetch(`${base}/${locale}/`);
      assert.equal(page.status, 200);
      const html = await page.text();
      assert.match(html, /<!doctype html>/i);
      assert.ok(html.includes(`lang="${locale}"`));
      assert.ok(html.includes(title));
      assert.equal((html.match(/<main[\s>]/g) ?? []).length, 1);
      assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1);
      assert.match(html, /aria-labelledby="hero-title"/);
      assert.doesNotMatch(
        html,
        /WhatsApp (?:no disponible|недоступен|is unavailable)/i,
      );
      assert.match(html, /content="noindex, nofollow"/);
      assert.doesNotMatch(html, /<astro-island[\s>]/);
      for (const script of html.match(/<script[^>]*>[\s\S]*?<\/script>/g) ??
        []) {
        // Astro may inline small, locally bundled modules.
        assert.match(
          script,
          /^<script type="module"(?: src="\/_astro\/[^"]+")?>/,
        );
        const scriptUrl = script.match(/src="([^"]+)"/)?.[1];
        if (scriptUrl) {
          const asset = await fetch(new URL(scriptUrl, base));
          assert.equal(asset.status, 200);
          await asset.arrayBuffer();
        }
      }
      assert.match(html, /<header[^>]+id="cabecera"/);
      assert.match(html, /href="#main-content"/);
      const header = html.match(/<header[\s\S]*?<\/header>/)[0];
      for (const anchor of header.matchAll(
        /href="\/(?:es|ru|en)\/#([^"]+)"/g,
      )) {
        assert.ok(
          html.includes(`id="${anchor[1]}"`),
          `Missing target ${anchor[1]}`,
        );
      }
      assert.match(header, /<button[^>]*data-menu-toggle[^>]*\shidden(?:\s|>)/);
      assert.doesNotMatch(header, /header-contact/);
      assert.equal((header.match(/aria-current="page"/g) ?? []).length, 1);
      for (const target of ['es', 'ru', 'en']) {
        assert.ok(
          header.includes(
            `href="/${target}/" lang="${target}" hreflang="${target}"`,
          ),
        );
      }
      assert.match(html, /rel="stylesheet"/);

      const hero = html.match(
        /<section[^>]+id="inicio"[\s\S]*?<\/section>/,
      )?.[0];
      assert.ok(hero);
      const cta = hero.match(/<(?:a|button)\b[^>]*>/)?.[0];
      assert.ok(cta, 'Hero must expose a CTA');
      if (cta.startsWith('<a')) {
        assert.match(cta, /href="https:\/\/wa\.me\/[1-9]\d{6,14}"/);
        assert.match(cta, /aria-describedby="hero-contact-hint"/);
        assert.match(hero, /id="hero-contact-hint"/);
      } else {
        assert.match(cta, /\sdisabled(?:\s|>)/);
        assert.doesNotMatch(
          hero,
          /(?:id|aria-describedby)="hero-contact-hint"/,
        );
      }
      assert.doesNotMatch(header, /wa\.me|header-contact-hint/);

      for (const tag of html.match(/<(?:source|img)[^>]+>/g) ?? []) {
        const src = tag.match(/\ssrc="([^"]+)"/)?.[1];
        if (src) imageUrls.add(src);
        for (const entry of (tag.match(/\ssrcset="([^"]+)"/)?.[1] ?? '').split(
          ',',
        )) {
          const url = entry.trim().split(/\s+/)[0];
          if (url) imageUrls.add(url);
        }
      }
    }

    for (const url of imageUrls) {
      const imageUrl = new URL(url, base);
      const isSvg =
        imageUrl.pathname.endsWith('.svg') ||
        /^data:image\/svg\+xml[,;]/.test(url);
      const asset = await fetch(imageUrl, {
        signal: AbortSignal.timeout(2_000),
      });
      assert.equal(asset.status, 200, url);
      assert.match(
        asset.headers.get('content-type'),
        isSvg ? /^image\/svg\+xml/ : /^image\/(?:avif|webp|jpeg)/,
      );
      assert.ok((await asset.arrayBuffer()).byteLength > 0);
    }

    const unsupported = await fetch(`${base}/fr/`);
    assert.equal(unsupported.status, 404);
    await unsupported.arrayBuffer();

    for (const name of ['latin', 'latin-ext', 'cyrillic']) {
      const font = await fetch(`${base}/fonts/noto-sans-${name}.woff2`);
      assert.equal(font.status, 200);
      assert.equal(
        Buffer.from(await font.arrayBuffer()).toString('ascii', 0, 4),
        'wOF2',
      );
    }

    for (const path of [
      '/PROJECT_BRIEF.md',
      '/docs/design-references/apple/DESIGN.md',
      '/.env',
      '/package.json',
      '/tests/fixtures/pages/es-active/',
      '/tests/header-fixtures/pages/es/',
      '/es-active/',
      '/es-large/',
      '/es-nojs/',
      '/es-full/',
      '/tests/sections-fixtures/pages/es-full/',
      '/tests/browser-preview.mjs',
    ]) {
      const privateResponse = await fetch(`${base}${path}`, {
        signal: AbortSignal.timeout(2_000),
      });
      assert.equal(
        privateResponse.status,
        404,
        `${path} must not be publicly served`,
      );
      await privateResponse.arrayBuffer();
    }
  },
);

test('downloaded design reference files match their provenance hashes', async () => {
  const references = new URL('docs/design-references/', root);
  const sources = JSON.parse(
    await readFile(new URL('sources.json', references), 'utf8'),
  );
  assert.match(sources.commit, /^[a-f0-9]{40}$/);
  assert.deepEqual(sources.files.map((file) => file.name).sort(), [
    'airbnb',
    'apple',
    'spacex',
  ]);

  for (const file of sources.files) {
    const bytes = await readFile(new URL(file.file, references));
    assert.equal(bytes.length, file.bytes, file.file);
    assert.equal(
      createHash('sha256').update(bytes).digest('hex'),
      file.sha256,
      file.file,
    );
    assert.equal(
      file.sourceUrl,
      `https://raw.githubusercontent.com/VoltAgent/awesome-design-md/${sources.commit}/${file.repositoryPath}`,
    );
  }
});

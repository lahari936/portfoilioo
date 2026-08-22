/**
 * Smoke test for the API. Boots the built server in dry-run mode and asserts
 * the contact endpoint validates input and accepts a good payload.
 *
 *   npm run build && npm test
 */
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';

const PORT = 4123;
const BASE = `http://localhost:${PORT}`;

const server = spawn(process.execPath, ['dist/index.js'], {
  cwd: process.cwd(), // run from the server package root (npm test does this)
  env: {
    ...process.env,
    PORT: String(PORT),
    NODE_ENV: 'test',
    MAIL_DRY_RUN: 'true',
    CONTACT_TO: 'test@example.com',
    CORS_ORIGINS: 'http://localhost:5173',
  },
  stdio: 'inherit',
});

async function waitForServer(attempts = 40) {
  for (let i = 0; i < attempts; i++) {
    try {
      const res = await fetch(`${BASE}/api/health`);
      if (res.ok) return;
    } catch {
      /* not up yet */
    }
    await sleep(250);
  }
  throw new Error('server did not start');
}

const post = (body) =>
  fetch(`${BASE}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

try {
  await waitForServer();

  // health
  const health = await (await fetch(`${BASE}/api/health`)).json();
  assert.equal(health.ok, true, 'health endpoint should report ok');

  // projects feed
  const projects = await (await fetch(`${BASE}/api/projects`)).json();
  assert.equal(projects.ok, true);
  assert.ok(projects.projects.length >= 7, 'expected the full project list');

  const featured = await (await fetch(`${BASE}/api/projects?featured=true`)).json();
  assert.ok(
    featured.projects.length < projects.projects.length,
    'featured filter should narrow the list'
  );

  // validation: short name, bad email, short message
  const bad = await post({ name: 'A', email: 'nope', message: 'hi' });
  assert.equal(bad.status, 400, 'invalid payload must be rejected');

  // honeypot: bots fill the hidden website field
  const bot = await post({
    name: 'Spam Bot',
    email: 'bot@example.com',
    message: 'Buy cheap backlinks today, lots of them.',
    website: 'http://spam.example',
  });
  assert.equal(bot.status, 400, 'honeypot submissions must be rejected');

  // happy path (dry run - nothing actually leaves the machine)
  const good = await post({
    name: 'Test Visitor',
    email: 'visitor@example.com',
    message: 'Hello Lahari, I loved the TinyWorld-Nav write-up.',
  });
  assert.equal(good.status, 200, 'valid payload should be accepted');
  assert.equal((await good.json()).ok, true);

  console.log('\nAll API checks passed.');
} finally {
  server.kill();
}

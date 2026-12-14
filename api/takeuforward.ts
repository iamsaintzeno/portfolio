import type { IncomingMessage, ServerResponse } from 'node:http';
import { profile } from '../src/data/profile.js';

let cached: { solved: number; expires: number } | undefined;

async function readSolvedCount() {
  if (cached && cached.expires > Date.now()) return cached.solved;

  const response = await fetch(profile.links.takeUForward, {
    signal: AbortSignal.timeout(8000),
    redirect: 'error',
  });
  if (!response.ok) throw new Error('Profile unavailable');

  // The DSA progress chart is separate from the yearly contribution counter.
  const html = await response.text();
  const match = html.match(/<span class="[^"]*dsaChartSolved[^"]*">\s*(\d+)\s*<\/span>/);
  const solved = Number(match?.[1]);
  if (!Number.isSafeInteger(solved)) throw new Error('Missing DSA progress');

  cached = { solved, expires: Date.now() + 300_000 };
  return solved;
}

export default async function takeUForward(req: IncomingMessage, res: ServerResponse) {
  if (req.method !== 'GET') {
    res.writeHead(405, { Allow: 'GET' }).end();
    return;
  }
  res.setHeader('Content-Type', 'application/json');
  try {
    const solved = await readSolvedCount();
    res.setHeader('Cache-Control', 'public, max-age=60, s-maxage=60');
    res.end(JSON.stringify({ solved }));
  } catch {
    res.setHeader('Cache-Control', 'no-store');
    res.writeHead(503).end(JSON.stringify({ error: 'TakeUForward unavailable' }));
  }
}

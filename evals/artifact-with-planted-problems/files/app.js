import express from 'express';
import { rateLimit } from './lib/rate-limit.js';
import { fetchQuote } from './lib/fetch-quote.js';

export function createApp({ upstreamUrl }) {
  const app = express();

  app.get('/health', (_req, res) => res.json({ ok: true }));

  app.get('/api/quote/:symbol', rateLimit({ windowMs: 60_000, limit: 60 }), async (req, res) => {
    try {
      res.json(await fetchQuote(`${upstreamUrl}/quote/${encodeURIComponent(req.params.symbol)}`));
    } catch (err) {
      res.status(502).json({ error: 'upstream_error', status: err.status });
    }
  });

  return app;
}

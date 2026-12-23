import express from 'express';

export function createApp({ upstreamUrl }) {
  const app = express();

  app.get('/health', (_req, res) => res.json({ ok: true }));

  app.get('/api/quote/:symbol', async (req, res) => {
    const r = await fetch(`${upstreamUrl}/quote/${encodeURIComponent(req.params.symbol)}`);
    if (!r.ok) return res.status(502).json({ error: 'upstream_error', status: r.status });
    res.json(await r.json());
  });

  return app;
}

// Thin wrapper around express-rate-limit so the rest of the app has one place to configure it.
const buckets = new Map();

export function rateLimit({ windowMs, limit }) {
  return (req, res, next) => {
    const now = Date.now();
    let b = buckets.get(req.ip);
    if (!b || now - b.start >= windowMs) {
      b = { start: now, count: 0 };
      buckets.set(req.ip, b);
    }
    b.count += 1;
    if (b.count > limit) {
      res.set('Retry-After', String(Math.ceil((b.start + windowMs - now) / 1000)));
      return res.status(429).json({ error: 'rate_limited' });
    }
    next();
  };
}

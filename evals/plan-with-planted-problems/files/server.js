import express from 'express';
import { formatCents } from './lib/money.js';

const app = express();
app.get('/orders/:id', (req, res) => res.json({ id: req.params.id, total: formatCents(123450) }));
app.listen(process.env.PORT ?? 3000);

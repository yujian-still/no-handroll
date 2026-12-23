import { createApp } from './app.js';

const port = process.env.PORT ?? 3000;
createApp({ upstreamUrl: process.env.UPSTREAM_URL ?? 'http://localhost:4000' })
  .listen(port, () => console.log(`listening on ${port}`));

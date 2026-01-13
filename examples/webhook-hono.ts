/**
 * Example: Hono webhook handler (works with Deno, Bun, Cloudflare Workers)
 *
 * Run with Bun: bun examples/webhook-hono.ts
 * Run with Deno: deno run --allow-net examples/webhook-hono.ts
 */

import { Hono } from 'hono';
import { createWebhookHandler } from '../src/webhook/index.js';
import { honoAdapter } from '../src/webhook/hono.js';

const app = new Hono();

// Create the webhook handler
const handler = createWebhookHandler({
  onJobUpdate: async (job) => {
    console.log(`Job ${job.job_id} updated to status: ${job.status}`);

    if (job.status === 'approved') {
      console.log('Translation completed!');
      console.log(`  Source: ${job.body_src}`);
      console.log(`  Translation: ${job.body_tgt}`);
    }
  },

  onComment: async (comment) => {
    console.log(`New comment on job ${comment.job_id}: ${comment.body}`);
  },
});

// Mount the webhook endpoint
app.post('/gengo-webhook', honoAdapter(handler));

// Health check
app.get('/health', (c) => c.text('OK'));

// Export for different runtimes
export default app;

// For Bun
// Bun.serve({ fetch: app.fetch, port: 3000 });

// For Node.js with @hono/node-server
// import { serve } from '@hono/node-server';
// serve({ fetch: app.fetch, port: 3000 });

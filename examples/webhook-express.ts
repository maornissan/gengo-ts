/**
 * Example: Express webhook handler
 *
 * Run with: npx tsx examples/webhook-express.ts
 */

import express from 'express';
import { createWebhookHandler } from '../src/webhook/index.js';
import { expressAdapter } from '../src/webhook/express.js';

const app = express();

// Parse URL-encoded bodies (Gengo sends form data)
app.use(express.urlencoded({ extended: true }));

// Create the webhook handler
const handler = createWebhookHandler({
  onJobUpdate: async (job) => {
    console.log(`Job ${job.job_id} updated to status: ${job.status}`);

    if (job.status === 'approved') {
      console.log('Translation completed!');
      console.log(`  Source: ${job.body_src}`);
      console.log(`  Translation: ${job.body_tgt}`);

      // Here you would typically save the translation to your database
      // using job.custom_data to identify the original content
      if (job.custom_data) {
        console.log(`  Custom data: ${job.custom_data}`);
      }
    }
  },

  onComment: async (comment) => {
    console.log(`New comment on job ${comment.job_id}:`);
    console.log(`  ${comment.body}`);

    // Here you might want to notify someone about the translator's comment
  },

  onError: async (error) => {
    console.error('Webhook processing error:', error.message);
  },
});

// Mount the webhook endpoint
app.post('/gengo-webhook', expressAdapter(handler));

// Health check endpoint
app.get('/health', (_, res) => {
  res.send('OK');
});

const PORT = process.env['PORT'] ?? 3000;
app.listen(PORT, () => {
  console.log(`Webhook server listening on port ${PORT}`);
  console.log(`Webhook URL: http://localhost:${PORT}/gengo-webhook`);
});

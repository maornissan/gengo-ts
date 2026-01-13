import type { WebhookHandler } from './index.js';

/**
 * Hono-compatible context interface
 */
interface HonoContext {
  req: {
    method: string;
    parseBody(): Promise<Record<string, string>>;
  };
  text(body: string, status?: number): Response;
}

/**
 * Hono handler type
 */
type HonoHandler = (c: HonoContext) => Promise<Response>;

/**
 * Creates a Hono handler adapter for the webhook handler
 *
 * @example
 * ```typescript
 * import { Hono } from 'hono';
 * import { createWebhookHandler } from 'gengo-ts/webhook';
 * import { honoAdapter } from 'gengo-ts/webhook/hono';
 *
 * const app = new Hono();
 *
 * const handler = createWebhookHandler({
 *   onJobUpdate: (job) => {
 *     console.log('Job updated:', job.job_id, job.status);
 *   },
 * });
 *
 * app.post('/webhook', honoAdapter(handler));
 * ```
 */
export function honoAdapter(handler: WebhookHandler): HonoHandler {
  return async (c) => {
    if (c.req.method !== 'POST') {
      return c.text('Method not allowed', 405);
    }

    try {
      const body = await c.req.parseBody();
      const result = await handler.handleFormData(body as Record<string, string>);

      if (result.success) {
        return c.text('OK', 200);
      } else {
        return c.text(result.error?.message ?? 'Processing failed', 500);
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      return c.text(message, 500);
    }
  };
}

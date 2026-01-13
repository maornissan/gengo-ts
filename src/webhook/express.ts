import type { WebhookHandler } from './index.js';

/**
 * Express-compatible request interface
 */
interface ExpressRequest {
  method: string;
  body?: Record<string, string>;
  headers: Record<string, string | string[] | undefined>;
}

/**
 * Express-compatible response interface
 */
interface ExpressResponse {
  status(code: number): ExpressResponse;
  send(body: string): void;
}

/**
 * Express-compatible next function
 */
type NextFunction = (error?: Error) => void;

/**
 * Express middleware type
 */
type ExpressMiddleware = (
  req: ExpressRequest,
  res: ExpressResponse,
  next: NextFunction
) => void | Promise<void>;

/**
 * Creates an Express middleware adapter for the webhook handler
 *
 * @example
 * ```typescript
 * import express from 'express';
 * import { createWebhookHandler } from 'gengo-ts/webhook';
 * import { expressAdapter } from 'gengo-ts/webhook/express';
 *
 * const app = express();
 * app.use(express.urlencoded({ extended: true }));
 *
 * const handler = createWebhookHandler({
 *   onJobUpdate: (job) => {
 *     console.log('Job updated:', job.job_id, job.status);
 *   },
 * });
 *
 * app.post('/webhook', expressAdapter(handler));
 * ```
 */
export function expressAdapter(handler: WebhookHandler): ExpressMiddleware {
  return async (req, res, next) => {
    if (req.method !== 'POST') {
      res.status(405).send('Method not allowed');
      return;
    }

    try {
      const body = req.body ?? {};
      const result = await handler.handleFormData(body);

      if (result.success) {
        res.status(200).send('OK');
      } else {
        res.status(500).send(result.error?.message ?? 'Processing failed');
      }
    } catch (error) {
      next(error instanceof Error ? error : new Error(String(error)));
    }
  };
}

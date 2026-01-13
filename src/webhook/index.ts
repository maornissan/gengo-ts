import type {
  JobCallback,
  CommentCallback,
  WebhookHandlerCallbacks,
  WebhookPayload,
  WebhookResult,
} from './types.js';

export type {
  JobCallback,
  CommentCallback,
  WebhookHandlerCallbacks,
  WebhookPayload,
  WebhookResult,
};

/**
 * Webhook handler for processing Gengo callbacks
 */
export class WebhookHandler {
  constructor(private readonly callbacks: WebhookHandlerCallbacks) {}

  /**
   * Parses form data and returns the webhook payload
   */
  parsePayload(formData: URLSearchParams | FormData | Record<string, string>): WebhookPayload | null {
    let jobData: string | null = null;
    let commentData: string | null = null;

    if (formData instanceof URLSearchParams) {
      jobData = formData.get('job');
      commentData = formData.get('comment');
    } else if (formData instanceof FormData) {
      const jobValue = formData.get('job');
      const commentValue = formData.get('comment');
      jobData = typeof jobValue === 'string' ? jobValue : null;
      commentData = typeof commentValue === 'string' ? commentValue : null;
    } else {
      jobData = formData['job'] ?? null;
      commentData = formData['comment'] ?? null;
    }

    if (jobData) {
      return { type: 'job', data: JSON.parse(jobData) as JobCallback };
    }

    if (commentData) {
      return { type: 'comment', data: JSON.parse(commentData) as CommentCallback };
    }

    return null;
  }

  /**
   * Processes a webhook payload and calls the appropriate callback
   */
  async process(payload: WebhookPayload): Promise<WebhookResult> {
    try {
      if (payload.type === 'job' && this.callbacks.onJobUpdate) {
        await this.callbacks.onJobUpdate(payload.data);
        return { success: true, type: 'job' };
      }

      if (payload.type === 'comment' && this.callbacks.onComment) {
        await this.callbacks.onComment(payload.data);
        return { success: true, type: 'comment' };
      }

      return { success: true, type: payload.type };
    } catch (error) {
      const err = error instanceof Error ? error : new Error(String(error));
      if (this.callbacks.onError) {
        await this.callbacks.onError(err);
      }
      return { success: false, error: err };
    }
  }

  /**
   * Parses and processes a webhook request body
   */
  async handleFormData(
    formData: URLSearchParams | FormData | Record<string, string>
  ): Promise<WebhookResult> {
    const payload = this.parsePayload(formData);

    if (!payload) {
      return {
        success: false,
        error: new Error('Invalid webhook payload: no job or comment data found'),
      };
    }

    return this.process(payload);
  }
}

/**
 * Creates a webhook handler with the specified callbacks
 */
export function createWebhookHandler(
  callbacks: WebhookHandlerCallbacks
): WebhookHandler {
  return new WebhookHandler(callbacks);
}

/**
 * Handles a raw Web Request (for Deno, Bun, Cloudflare Workers)
 */
export async function handleRequest(
  request: Request,
  handler: WebhookHandler
): Promise<Response> {
  if (request.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 });
  }

  const contentType = request.headers.get('content-type') ?? '';

  try {
    let formData: URLSearchParams | FormData;

    if (contentType.includes('application/x-www-form-urlencoded')) {
      const text = await request.text();
      formData = new URLSearchParams(text);
    } else if (contentType.includes('multipart/form-data')) {
      formData = await request.formData();
    } else {
      return new Response('Unsupported content type', { status: 415 });
    }

    const result = await handler.handleFormData(formData);

    if (result.success) {
      return new Response('OK', { status: 200 });
    } else {
      return new Response(result.error?.message ?? 'Processing failed', { status: 500 });
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return new Response(message, { status: 500 });
  }
}

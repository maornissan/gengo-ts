import type { JobStatus, Tier, Currency } from '../types/index.js';

/**
 * Job callback payload sent by Gengo
 */
export interface JobCallback {
  job_id: number;
  order_id: number;
  body_src: string;
  body_tgt: string;
  lc_src: string;
  lc_tgt: string;
  unit_count: number;
  tier: Tier;
  credits: number;
  status: JobStatus;
  eta: number;
  ctime: number;
  callback_url: string;
  auto_approve: boolean;
  custom_data: string;
  slug: string;
  currency: Currency;
  file_url_src?: string;
  file_url_tgt?: string;
}

/**
 * Comment callback payload sent by Gengo
 */
export interface CommentCallback {
  job_id: string;
  body: string;
  ctime: string;
  custom_data?: string;
  file_url_tgt?: string;
}

/**
 * Webhook handler callbacks
 */
export interface WebhookHandlerCallbacks {
  /** Called when a job status update is received */
  onJobUpdate?: (job: JobCallback) => void | Promise<void>;
  /** Called when a translator comment is received */
  onComment?: (comment: CommentCallback) => void | Promise<void>;
  /** Called when an error occurs during processing */
  onError?: (error: Error) => void | Promise<void>;
}

/**
 * Parsed webhook payload
 */
export type WebhookPayload =
  | { type: 'job'; data: JobCallback }
  | { type: 'comment'; data: CommentCallback };

/**
 * Result of webhook processing
 */
export interface WebhookResult {
  success: boolean;
  type?: 'job' | 'comment';
  error?: Error;
}

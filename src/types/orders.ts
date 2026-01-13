import type { Currency } from './common.js';

/**
 * Order details
 */
export interface Order {
  order_id: string;
  total_credits: string;
  total_units: number;
  total_jobs: string;
  currency: Currency;
  jobs_queued: number;
  jobs_available: string[];
  jobs_pending: string[];
  jobs_reviewable: string[];
  jobs_approved: string[];
  jobs_revising: string[];
  jobs_cancelled: string[];
  jobs_held: string[];
}

import type { Tier, Currency, JobType } from './common.js';
import type { JobInput } from './jobs.js';

/**
 * Supported language
 */
export interface Language {
  lc: string;
  language: string;
  localized_name: string;
  unit_type: 'word' | 'character';
}

/**
 * Language pair with pricing
 */
export interface LanguagePair {
  lc_src: string;
  lc_tgt: string;
  tier: Tier;
  unit_price: number;
  currency: Currency;
}

/**
 * Quote for a single job
 */
export interface JobQuote {
  credits: number;
  eta: number;
  unit_count: number;
  lc_src_detected?: string;
  currency: Currency;
  type: JobType;
  custom_data?: string;
  identifier?: string;
}

/**
 * Quote error for a job
 */
export interface JobQuoteError {
  err: {
    code: number;
    key: string;
    filename?: string;
  };
}

/**
 * Response from quote endpoint
 */
export interface QuoteResponse {
  jobs: Record<string, JobQuote | JobQuoteError>;
}

/**
 * File job input for quotes
 */
export interface FileJobInput {
  type: 'file';
  lc_src: string;
  lc_tgt: string;
  tier: Tier;
  file_path: string;
}

/**
 * Unit count request item
 */
export interface UnitCountInput {
  text: string;
  lc: string;
}

/**
 * Unit count response item
 */
export interface UnitCountResult {
  text: string;
  lc: string;
  unit_type: 'word' | 'character';
  unit_count: number;
}

/**
 * Partial job input for quotes (only required fields)
 */
export type QuoteJobInput = Pick<JobInput, 'body_src' | 'lc_src' | 'lc_tgt' | 'tier'> &
  Partial<Pick<JobInput, 'type' | 'custom_data' | 'services' | 'slug' | 'comment' | 'callback_url'>>;

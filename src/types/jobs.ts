import type {
  Tier,
  JobType,
  JobStatus,
  Currency,
  Attachment,
  RejectionReason,
  FollowUp,
  PaginationOptions,
} from './common.js';

/**
 * Job input payload for creating translation jobs
 */
export interface JobInput {
  /** Original body of text to be translated */
  body_src: string;
  /** Source language code (IETF format) */
  lc_src: string;
  /** Target language code (IETF format) */
  lc_tgt: string;
  /** Quality level */
  tier: Tier;
  /** Job title for internal reference */
  slug: string;
  /** Job type: 'text' (default) or 'file' */
  type?: JobType;
  /** File identifier from quote (required if type is 'file') */
  identifier?: string;
  /** Glossary ID to use for translation */
  glossary_id?: number;
  /** Position in job group (starts at 1) */
  position?: number;
  /** Force new translation even if duplicate exists */
  force?: boolean;
  /** Instructions or context for translator */
  comment?: string;
  /** File attachments for context */
  attachments?: Attachment[];
  /** Plus services (e.g., ['translation', 'edit']) */
  services?: ('translation' | 'edit')[];
  /** Purpose of translation */
  purpose?: string;
  /** Desired tone for translation */
  tone?: string;
  /** Use preferred translators */
  use_preferred?: boolean;
  /** Callback URL for job updates */
  callback_url?: string;
  /** Automatically approve on completion */
  auto_approve?: boolean;
  /** Custom client data (max 1KB) */
  custom_data?: string;
  /** Maximum character limit for translation */
  max_chars?: number;
  /** Group jobs from same language pair (default: true) */
  as_group?: boolean;
}

/**
 * Job response from the API
 */
export interface Job {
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
  file_download_ready?: boolean;
}

/**
 * Minimal job info returned in list endpoints
 */
export interface JobSummary {
  job_id: number;
  ctime: number;
}

/**
 * Revision entry for a job
 */
export interface Revision {
  rev_id: number;
  ctime: string;
}

/**
 * Revision details
 */
export interface RevisionDetail {
  body_tgt: string;
  ctime: string;
}

/**
 * Feedback for a job
 */
export interface Feedback {
  for_translator: string;
  rating: number;
}

/**
 * Action to approve a job
 */
export interface ApproveAction {
  action: 'approve';
  /** Rating 1-5 */
  rating?: 1 | 2 | 3 | 4 | 5;
  /** Comment for translator */
  for_translator?: string;
  /** Private comment for Gengo staff */
  for_mygengo?: string;
  /** Allow public sharing */
  public?: boolean;
}

/**
 * Action to request revision
 */
export interface ReviseAction {
  action: 'revise';
  /** Reason for revision request */
  comment: string;
}

/**
 * Action to reject a job
 */
export interface RejectAction {
  action: 'reject';
  reason: RejectionReason;
  comment: string;
  follow_up?: FollowUp;
}

/**
 * Action to archive a job
 */
export interface ArchiveAction {
  action: 'archive';
}

/**
 * Union of all job actions
 */
export type JobAction = ApproveAction | ReviseAction | RejectAction | ArchiveAction;

/**
 * Options for listing jobs
 */
export interface ListJobsOptions extends PaginationOptions {
  status?: JobStatus;
}

/**
 * Response from job creation
 */
export interface CreateJobsResponse {
  order_id: number;
  job_count: number;
  credits_used: number;
  currency: Currency;
  jobs?: Record<string, Job[]>;
}

/**
 * Bulk job action with job IDs
 */
export interface BulkApproveAction {
  action: 'approve';
  job_ids: Array<{
    job_id: number;
    rating?: 1 | 2 | 3 | 4 | 5;
    for_translator?: string;
    for_mygengo?: string;
    public?: boolean;
  }>;
}

/**
 * Bulk revise action
 */
export interface BulkReviseAction {
  action: 'revise';
  job_ids: Array<{
    job_id: number;
    comment: string;
  }>;
}

/**
 * Bulk reject action
 */
export interface BulkRejectAction {
  action: 'reject';
  job_ids: Array<{
    job_id: number;
    reason: RejectionReason;
    comment: string;
    follow_up?: FollowUp;
  }>;
}

/**
 * Bulk archive action
 */
export interface BulkArchiveAction {
  action: 'archive';
  job_ids: number[];
}

/**
 * Union of bulk job actions
 */
export type BulkJobAction =
  | BulkApproveAction
  | BulkReviseAction
  | BulkRejectAction
  | BulkArchiveAction;

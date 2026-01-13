/**
 * Quality tier for translation jobs
 */
export type Tier = 'standard' | 'pro';

/**
 * Job type
 */
export type JobType = 'text' | 'file';

/**
 * Currency code
 */
export type Currency = 'USD' | string;

/**
 * Job status values
 */
export type JobStatus =
  | 'queued'
  | 'available'
  | 'pending'
  | 'reviewable'
  | 'approved'
  | 'revising'
  | 'rejected'
  | 'cancelled'
  | 'hold';

/**
 * Rejection reason
 */
export type RejectionReason = 'quality' | 'incomplete' | 'other';

/**
 * Follow-up action after rejection
 */
export type FollowUp = 'requeue' | 'cancel';

/**
 * Comment author type
 */
export type CommentAuthor = 'customer' | 'translator';

/**
 * File attachment for jobs
 */
export interface Attachment {
  url: string;
  filename: string;
  mime_type: string;
}

/**
 * Comment in a thread
 */
export interface Comment {
  body: string;
  author: CommentAuthor;
  ctime: number;
}

/**
 * Pagination options for list endpoints
 */
export interface PaginationOptions {
  count?: number;
  timestamp_after?: number;
}

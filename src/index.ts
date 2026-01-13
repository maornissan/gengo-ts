// Main client
export { GengoClient, type GengoClientConfig } from './client.js';

// Error classes
export {
  GengoError,
  GengoAuthError,
  GengoValidationError,
  GengoNotFoundError,
  GengoRateLimitError,
  GengoInsufficientCreditsError,
  GengoNetworkError,
  GengoJobStateError,
} from './core/errors.js';

// Types
export type {
  // Common
  Tier,
  JobType,
  Currency,
  JobStatus,
  RejectionReason,
  FollowUp,
  CommentAuthor,
  Attachment,
  Comment,
  PaginationOptions,
  // Jobs
  JobInput,
  Job,
  JobSummary,
  Revision,
  RevisionDetail,
  Feedback,
  ApproveAction,
  ReviseAction,
  RejectAction,
  ArchiveAction,
  JobAction,
  ListJobsOptions,
  CreateJobsResponse,
  BulkApproveAction,
  BulkReviseAction,
  BulkRejectAction,
  BulkArchiveAction,
  BulkJobAction,
  // Account
  AccountStats,
  AccountMe,
  AccountBalance,
  PreferredTranslator,
  PreferredTranslatorGroup,
  // Orders
  Order,
  // Glossary
  Glossary,
  TargetLanguage,
  // Service
  Language,
  LanguagePair,
  JobQuote,
  JobQuoteError,
  QuoteResponse,
  FileJobInput,
  UnitCountInput,
  UnitCountResult,
  QuoteJobInput,
} from './types/index.js';

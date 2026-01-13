/**
 * Base error class for all Gengo API errors
 */
export class GengoError extends Error {
  readonly code: number;

  constructor(message: string, code: number = 0) {
    super(message);
    this.name = 'GengoError';
    this.code = code;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

/**
 * Authentication failed (invalid API keys, missing signature, etc.)
 * Error codes: 1000, 1100, 1150
 */
export class GengoAuthError extends GengoError {
  constructor(message: string, code: number = 1000) {
    super(message, code);
    this.name = 'GengoAuthError';
  }
}

/**
 * Validation errors for request parameters
 * Error codes: 1200-1951
 */
export class GengoValidationError extends GengoError {
  constructor(message: string, code: number = 0) {
    super(message, code);
    this.name = 'GengoValidationError';
  }
}

/**
 * Resource not found or unauthorized access
 * Error codes: 2100, 2200, 2600, 2750
 */
export class GengoNotFoundError extends GengoError {
  constructor(message: string, code: number = 0) {
    super(message, code);
    this.name = 'GengoNotFoundError';
  }
}

/**
 * Rate limit exceeded
 * HTTP status: 429
 */
export class GengoRateLimitError extends GengoError {
  constructor(message: string = 'Rate limit exceeded') {
    super(message, 429);
    this.name = 'GengoRateLimitError';
  }
}

/**
 * Insufficient credits in account
 * Error code: 2700
 */
export class GengoInsufficientCreditsError extends GengoError {
  constructor(message: string = 'Not enough credits - please top up') {
    super(message, 2700);
    this.name = 'GengoInsufficientCreditsError';
  }
}

/**
 * Network or connection errors
 */
export class GengoNetworkError extends GengoError {
  constructor(message: string, cause?: Error) {
    super(message, 0);
    this.name = 'GengoNetworkError';
    if (cause) {
      this.cause = cause;
    }
  }
}

/**
 * Job is not in the correct state for the requested action
 * Error codes: 2250, 2251, 2252, 2650
 */
export class GengoJobStateError extends GengoError {
  constructor(message: string, code: number = 0) {
    super(message, code);
    this.name = 'GengoJobStateError';
  }
}

// Error code ranges for classification
const AUTH_ERROR_CODES = [1000, 1100, 1150];
const NOT_FOUND_CODES = [2100, 2200, 2600, 2750];
const JOB_STATE_CODES = [2250, 2251, 2252, 2650];
const INSUFFICIENT_CREDITS_CODE = 2700;

/**
 * Creates the appropriate error type based on the API error code
 */
export function createErrorFromCode(code: number, message: string): GengoError {
  if (AUTH_ERROR_CODES.includes(code)) {
    return new GengoAuthError(message, code);
  }

  if (NOT_FOUND_CODES.includes(code)) {
    return new GengoNotFoundError(message, code);
  }

  if (JOB_STATE_CODES.includes(code)) {
    return new GengoJobStateError(message, code);
  }

  if (code === INSUFFICIENT_CREDITS_CODE) {
    return new GengoInsufficientCreditsError(message);
  }

  // Validation errors are in the 1200-1951 range
  if (code >= 1200 && code <= 1951) {
    return new GengoValidationError(message, code);
  }

  // Default to base GengoError
  return new GengoError(message, code);
}

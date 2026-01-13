import type { HttpClient } from '../core/http.js';
import type {
  Job,
  JobInput,
  JobSummary,
  JobAction,
  BulkJobAction,
  ListJobsOptions,
  CreateJobsResponse,
  Revision,
  RevisionDetail,
  Feedback,
  Comment,
} from '../types/index.js';

/**
 * Jobs payload for submission
 */
interface JobsPayload {
  jobs: Record<string, JobInput>;
  comment?: string;
}

/**
 * Jobs resource for managing translation jobs
 */
export class JobsResource {
  constructor(private readonly http: HttpClient) {}

  /**
   * Submits a job or group of jobs for translation
   * @param jobs - Record of job keys to job inputs, or a JobsPayload with optional order comment
   */
  async create(jobs: Record<string, JobInput> | JobsPayload): Promise<CreateJobsResponse> {
    const payload = 'jobs' in jobs && !('body_src' in jobs)
      ? jobs as JobsPayload
      : { jobs: jobs as Record<string, JobInput> };
    return this.http.post<CreateJobsResponse>('/translate/jobs', payload);
  }

  /**
   * Retrieves a list of recent jobs filtered by parameters
   */
  async list(options?: ListJobsOptions): Promise<JobSummary[]> {
    return this.http.get<JobSummary[]>('/translate/jobs', options);
  }

  /**
   * Retrieves a specific job by ID
   */
  async get(id: number | string): Promise<{ job: Job }> {
    return this.http.get<{ job: Job }>(`/translate/job/${id}`);
  }

  /**
   * Retrieves multiple jobs by their IDs
   * @param ids - Array of job IDs or comma-separated string
   */
  async getMany(ids: (number | string)[] | string): Promise<{ jobs: Job[] }> {
    const idString = Array.isArray(ids) ? ids.join(',') : ids;
    return this.http.get<{ jobs: Job[] }>(`/translate/jobs/${idString}`);
  }

  /**
   * Updates a job (approve, revise, reject, or archive)
   */
  async update(id: number | string, action: JobAction): Promise<void> {
    await this.http.put<Record<string, never>>(`/translate/job/${id}`, action);
  }

  /**
   * Updates multiple jobs with the same action
   */
  async updateMany(action: BulkJobAction): Promise<void> {
    await this.http.put<Record<string, never>>('/translate/jobs', action);
  }

  /**
   * Cancels a job (only if not yet started by translator)
   */
  async cancel(id: number | string): Promise<void> {
    await this.http.delete<Record<string, never>>(`/translate/job/${id}`);
  }

  /**
   * Gets list of revisions for a job
   */
  async getRevisions(id: number | string): Promise<{ job_id: number; revisions: Revision[] }> {
    return this.http.get<{ job_id: number; revisions: Revision[] }>(
      `/translate/job/${id}/revisions`
    );
  }

  /**
   * Gets a specific revision for a job
   */
  async getRevision(
    id: number | string,
    revisionId: number | string
  ): Promise<{ revision: RevisionDetail }> {
    return this.http.get<{ revision: RevisionDetail }>(
      `/translate/job/${id}/revision/${revisionId}`
    );
  }

  /**
   * Retrieves feedback submitted for a job
   */
  async getFeedback(id: number | string): Promise<{ feedback: Feedback }> {
    return this.http.get<{ feedback: Feedback }>(`/translate/job/${id}/feedback`);
  }

  /**
   * Retrieves the comment thread for a job
   */
  async getComments(id: number | string): Promise<{ thread: Comment[] }> {
    return this.http.get<{ thread: Comment[] }>(`/translate/job/${id}/comments`);
  }

  /**
   * Submits a new comment to the job's comment thread
   */
  async addComment(id: number | string, body: string): Promise<void> {
    await this.http.post<Record<string, never>>(`/translate/job/${id}/comment`, { body });
  }
}

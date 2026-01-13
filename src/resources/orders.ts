import type { HttpClient } from '../core/http.js';
import type { Order, Comment } from '../types/index.js';

/**
 * Orders resource for managing translation orders
 */
export class OrdersResource {
  constructor(private readonly http: HttpClient) {}

  /**
   * Retrieves an order by ID with job status breakdown
   */
  async get(id: number | string): Promise<{ order: Order }> {
    return this.http.get<{ order: Order }>(`/translate/order/${id}`);
  }

  /**
   * Cancels all available jobs in an order
   * Note: This will not cancel jobs that are already in progress
   */
  async cancel(id: number | string): Promise<{ order: Order }> {
    return this.http.delete<{ order: Order }>(`/translate/order/${id}`);
  }

  /**
   * Retrieves the comment thread for an order
   */
  async getComments(id: number | string): Promise<{ thread: Comment[] }> {
    return this.http.get<{ thread: Comment[] }>(`/translate/order/${id}/comments`);
  }

  /**
   * Submits a new comment to the order's comment thread
   */
  async addComment(id: number | string, body: string): Promise<void> {
    await this.http.post<Record<string, never>>(`/translate/order/${id}/comment`, { body });
  }
}

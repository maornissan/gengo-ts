import type { HttpClient } from '../core/http.js';
import type {
  Language,
  LanguagePair,
  QuoteResponse,
  QuoteJobInput,
} from '../types/index.js';

/**
 * Service resource for language and pricing information
 */
export class ServiceResource {
  constructor(private readonly http: HttpClient) {}

  /**
   * Returns a list of supported languages and their language codes
   */
  async getLanguages(): Promise<Language[]> {
    return this.http.get<Language[]>('/translate/service/languages');
  }

  /**
   * Returns supported translation language pairs with pricing
   * @param lcSrc - Optional source language code to filter pairs
   */
  async getLanguagePairs(lcSrc?: string): Promise<LanguagePair[]> {
    return this.http.get<LanguagePair[]>('/translate/service/language_pairs', {
      lc_src: lcSrc,
    });
  }

  /**
   * Returns credit quote and unit count for text jobs
   */
  async getQuote(jobs: Record<string, QuoteJobInput>): Promise<QuoteResponse> {
    return this.http.post<QuoteResponse>('/translate/service/quote', { jobs });
  }

  /**
   * Uploads files and returns quotes with identifiers for ordering
   * Note: File upload requires multipart/form-data which is not yet implemented.
   * Use the Gengo dashboard for file jobs, or implement custom file upload logic.
   */
  async getFileQuote(
    _jobs: Record<string, { type: 'file'; lc_src: string; lc_tgt: string; tier: string }>
  ): Promise<QuoteResponse> {
    throw new Error(
      'File quote upload is not yet implemented. Use text jobs or the Gengo dashboard.'
    );
  }
}

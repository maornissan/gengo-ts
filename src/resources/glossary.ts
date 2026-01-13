import type { HttpClient } from '../core/http.js';
import type { Glossary } from '../types/index.js';

/**
 * Glossary resource for managing translation glossaries
 */
export class GlossaryResource {
  constructor(private readonly http: HttpClient) {}

  /**
   * Retrieves all glossaries belonging to the authenticated user
   */
  async list(): Promise<Glossary[]> {
    return this.http.get<Glossary[]>('/translate/glossary');
  }

  /**
   * Retrieves a specific glossary by ID
   */
  async get(id: number | string): Promise<Glossary> {
    return this.http.get<Glossary>(`/translate/glossary/${id}`);
  }
}

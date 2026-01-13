import { generateAuthParams } from './auth.js';
import {
  GengoError,
  GengoNetworkError,
  GengoRateLimitError,
  createErrorFromCode,
} from './errors.js';

/**
 * Base URLs for Gengo API
 */
const BASE_URLS = {
  production: 'https://api.gengo.com/v2',
  sandbox: 'https://api.sandbox.gengo.com/v2',
} as const;

/**
 * API response wrapper
 */
interface ApiResponse<T> {
  opstat: 'ok' | 'error';
  response?: T;
  err?: {
    code: number;
    msg: string;
  };
}

/**
 * HTTP client configuration
 */
export interface HttpClientConfig {
  publicKey: string;
  privateKey: string;
  sandbox?: boolean;
  timeout?: number;
}

/**
 * Request options for API calls
 */
interface RequestOptions {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  path: string;
  params?: object;
  data?: object;
}

/**
 * HTTP client for making authenticated requests to the Gengo API
 */
export class HttpClient {
  private readonly publicKey: string;
  private readonly privateKey: string;
  private readonly baseUrl: string;
  private readonly timeout: number;

  constructor(config: HttpClientConfig) {
    this.publicKey = config.publicKey;
    this.privateKey = config.privateKey;
    this.baseUrl = config.sandbox ? BASE_URLS.sandbox : BASE_URLS.production;
    this.timeout = config.timeout ?? 30000;
  }

  /**
   * Makes an authenticated GET request
   */
  async get<T>(path: string, params?: object): Promise<T> {
    return this.request<T>({ method: 'GET', path, params });
  }

  /**
   * Makes an authenticated POST request
   */
  async post<T>(path: string, data?: object): Promise<T> {
    return this.request<T>({ method: 'POST', path, data });
  }

  /**
   * Makes an authenticated PUT request
   */
  async put<T>(path: string, data?: object): Promise<T> {
    return this.request<T>({ method: 'PUT', path, data });
  }

  /**
   * Makes an authenticated DELETE request
   */
  async delete<T>(path: string): Promise<T> {
    return this.request<T>({ method: 'DELETE', path });
  }

  /**
   * Core request method that handles authentication, serialization, and error handling
   */
  private async request<T>(options: RequestOptions): Promise<T> {
    const { method, path, params, data } = options;
    const authParams = await generateAuthParams(this.publicKey, this.privateKey);

    let url = `${this.baseUrl}${path}`;
    let body: string | undefined;
    const headers: Record<string, string> = {
      Accept: 'application/json',
    };

    if (method === 'GET' || method === 'DELETE') {
      // For GET/DELETE, all params go in the query string
      const queryParams = new URLSearchParams();
      queryParams.set('api_key', authParams.api_key);
      queryParams.set('ts', authParams.ts);
      queryParams.set('api_sig', authParams.api_sig);

      if (params) {
        for (const [key, value] of Object.entries(params)) {
          if (value !== undefined) {
            queryParams.set(key, String(value));
          }
        }
      }

      url = `${url}?${queryParams.toString()}`;
    } else {
      // For POST/PUT, send as form data
      headers['Content-Type'] = 'application/x-www-form-urlencoded';

      const formData = new URLSearchParams();
      formData.set('api_key', authParams.api_key);
      formData.set('ts', authParams.ts);
      formData.set('api_sig', authParams.api_sig);

      if (data) {
        // The Gengo API expects a 'data' field with JSON-stringified content
        formData.set('data', JSON.stringify(data));
      }

      body = formData.toString();
    }

    let response: Response;

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), this.timeout);

      response = await fetch(url, {
        method,
        headers,
        body,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);
    } catch (error) {
      if (error instanceof Error) {
        if (error.name === 'AbortError') {
          throw new GengoNetworkError('Request timeout', error);
        }
        throw new GengoNetworkError(`Network error: ${error.message}`, error);
      }
      throw new GengoNetworkError('Unknown network error');
    }

    // Handle rate limiting
    if (response.status === 429) {
      throw new GengoRateLimitError();
    }

    // Parse JSON response
    let json: ApiResponse<T>;

    try {
      json = (await response.json()) as ApiResponse<T>;
    } catch {
      throw new GengoError(
        `Invalid JSON response (HTTP ${response.status})`,
        response.status
      );
    }

    // Check for API errors
    if (json.opstat === 'error' && json.err) {
      throw createErrorFromCode(json.err.code, json.err.msg);
    }

    if (json.opstat !== 'ok') {
      throw new GengoError('Unknown API error', 0);
    }

    return json.response as T;
  }
}

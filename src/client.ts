import { HttpClient } from './core/http.js';
import { AccountResource } from './resources/account.js';
import { JobsResource } from './resources/jobs.js';
import { OrdersResource } from './resources/orders.js';
import { GlossaryResource } from './resources/glossary.js';
import { ServiceResource } from './resources/service.js';

/**
 * Configuration options for the Gengo client
 */
export interface GengoClientConfig {
  /** Your Gengo API public key */
  publicKey: string;
  /** Your Gengo API private key */
  privateKey: string;
  /** Use sandbox environment (default: false) */
  sandbox?: boolean;
  /** Request timeout in milliseconds (default: 30000) */
  timeout?: number;
}

/**
 * Gengo API client for human translation services
 *
 * @example
 * ```typescript
 * import { GengoClient } from 'gengo-ts';
 *
 * const client = new GengoClient({
 *   publicKey: 'your_public_key',
 *   privateKey: 'your_private_key',
 *   sandbox: true,
 * });
 *
 * // Get account balance
 * const balance = await client.account.getBalance();
 *
 * // Submit translation jobs
 * const order = await client.jobs.create({
 *   job_1: {
 *     body_src: 'Hello, world!',
 *     lc_src: 'en',
 *     lc_tgt: 'ja',
 *     tier: 'standard',
 *     slug: 'greeting',
 *   },
 * });
 * ```
 */
export class GengoClient {
  private readonly http: HttpClient;

  /** Account information and statistics */
  readonly account: AccountResource;

  /** Translation jobs management */
  readonly jobs: JobsResource;

  /** Translation orders management */
  readonly orders: OrdersResource;

  /** Glossary management */
  readonly glossary: GlossaryResource;

  /** Language and pricing services */
  readonly service: ServiceResource;

  constructor(config: GengoClientConfig) {
    this.http = new HttpClient({
      publicKey: config.publicKey,
      privateKey: config.privateKey,
      sandbox: config.sandbox ?? false,
      timeout: config.timeout,
    });

    this.account = new AccountResource(this.http);
    this.jobs = new JobsResource(this.http);
    this.orders = new OrdersResource(this.http);
    this.glossary = new GlossaryResource(this.http);
    this.service = new ServiceResource(this.http);
  }
}

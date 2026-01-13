import type { HttpClient } from '../core/http.js';
import type {
  AccountStats,
  AccountMe,
  AccountBalance,
  PreferredTranslatorGroup,
} from '../types/index.js';

/**
 * Account resource for managing account information
 */
export class AccountResource {
  constructor(private readonly http: HttpClient) {}

  /**
   * Retrieves account statistics such as orders made and credits spent
   */
  async getStats(): Promise<AccountStats> {
    return this.http.get<AccountStats>('/account/stats');
  }

  /**
   * Retrieves account information such as email and display name
   */
  async getMe(): Promise<AccountMe> {
    return this.http.get<AccountMe>('/account/me');
  }

  /**
   * Retrieves account balance in credits
   */
  async getBalance(): Promise<AccountBalance> {
    return this.http.get<AccountBalance>('/account/balance');
  }

  /**
   * Retrieves list of preferred translators set by user
   */
  async getPreferredTranslators(): Promise<PreferredTranslatorGroup[]> {
    return this.http.get<PreferredTranslatorGroup[]>('/account/preferred_translators');
  }
}

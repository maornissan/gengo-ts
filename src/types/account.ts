import type { Tier, Currency } from './common.js';

/**
 * Account statistics
 */
export interface AccountStats {
  credits_spent: number;
  user_since: number;
  currency: Currency;
  billing_type: string;
  customer_type: string;
}

/**
 * Account information
 */
export interface AccountMe {
  email: string;
  full_name: string;
  display_name: string;
  language_code: string;
}

/**
 * Account balance
 */
export interface AccountBalance {
  credits: number;
  currency: Currency;
}

/**
 * Preferred translator info
 */
export interface PreferredTranslator {
  id: number;
  last_login: number;
}

/**
 * Preferred translators for a language pair
 */
export interface PreferredTranslatorGroup {
  lc_src: string;
  lc_tgt: string;
  tier: Tier;
  translators: PreferredTranslator[];
}
